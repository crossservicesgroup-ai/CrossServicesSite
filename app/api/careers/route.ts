import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";
import { site } from "@/content/site";
import { careerPositions, RESUME_EXTENSIONS, RESUME_MAX_BYTES } from "@/content/careers";

/* Job application handler for /careers. Uses the same Resend configuration
   as the contact and quote routes: RESEND_API_KEY, QUOTE_FROM_EMAIL,
   QUOTE_TO_EMAIL. The resume is attached to the email sent to the office. */

const applicationSchema = z.object({
  firstName: z.string().trim().min(1).max(100),
  lastName: z.string().trim().min(1).max(100),
  email: z.string().trim().email(),
  phone: z
    .string()
    .trim()
    .refine((v) => v.replace(/\D/g, "").length >= 10),
  position: z.string().refine((p) => careerPositions.includes(p)),
  notes: z.string().trim().max(4000).optional(),
  website: z.string().optional(),
});

type ApplicationInput = z.infer<typeof applicationSchema>;

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

const SEND_FAILED = `We could not send that just now. Email your resume to ${site.email} or call ${site.phone.display}.`;

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "unknown";

  if (rateLimited(ip)) {
    return NextResponse.json(
      { error: `Too many submissions in a short space of time. Call ${site.phone.display}.` },
      { status: 429 },
    );
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ error: "Could not read that application." }, { status: 400 });
  }

  const parsed = applicationSchema.safeParse({
    firstName: form.get("firstName"),
    lastName: form.get("lastName"),
    email: form.get("email"),
    phone: form.get("phone"),
    position: form.get("position"),
    notes: form.get("notes") ?? undefined,
    website: form.get("website") ?? undefined,
  });
  if (!parsed.success) {
    return NextResponse.json({ error: "Some details need fixing." }, { status: 400 });
  }
  const data = parsed.data;
  if (data.website) return NextResponse.json({ ok: true });

  const resume = form.get("resume");
  if (!(resume instanceof File) || resume.size === 0) {
    return NextResponse.json({ error: "Attach your resume." }, { status: 400 });
  }
  const lowerName = resume.name.toLowerCase();
  if (!RESUME_EXTENSIONS.some((ext) => lowerName.endsWith(ext))) {
    return NextResponse.json(
      { error: "Attach a PDF or Word document (.pdf, .doc, .docx)." },
      { status: 400 },
    );
  }
  if (resume.size > RESUME_MAX_BYTES) {
    return NextResponse.json({ error: "That file is over 4 MB." }, { status: 413 });
  }

  const submittedAt = timestamp();
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.QUOTE_FROM_EMAIL;
  const to = process.env.QUOTE_TO_EMAIL;

  if (!apiKey || !from || !to) {
    const missing = [
      apiKey ? null : "RESEND_API_KEY",
      from ? null : "QUOTE_FROM_EMAIL",
      to ? null : "QUOTE_TO_EMAIL",
    ].filter(Boolean);
    console.error(
      `[careers] NOT SENT — missing environment variable(s): ${missing.join(", ")}. ` +
        "The application below never reached the office:\n" +
        applicationEmail(data, resume.name, submittedAt),
    );
    return NextResponse.json({ error: SEND_FAILED }, { status: 500 });
  }

  const recipients = to
    .split(",")
    .map((address) => address.trim())
    .filter(Boolean);

  /* Keep only safe characters in the attachment's file name. */
  const safeFileName =
    resume.name.replace(/[^\w.\- ]+/g, "_").slice(-120) || `resume${RESUME_EXTENSIONS[0]}`;

  let failure: unknown = null;
  try {
    const { error } = await new Resend(apiKey).emails.send({
      from,
      to: recipients,
      replyTo: data.email,
      subject: `Job application: ${data.firstName} ${data.lastName} — ${data.position}`,
      text: applicationEmail(data, safeFileName, submittedAt),
      attachments: [
        {
          filename: safeFileName,
          content: Buffer.from(await resume.arrayBuffer()),
        },
      ],
    });
    if (error) failure = error;
  } catch (error) {
    failure = error;
  }

  if (failure) {
    console.error(
      "[careers] NOT SENT — Resend rejected the application email.\n" +
        `Resend error: ${describeError(failure)}\n` +
        applicationEmail(data, safeFileName, submittedAt),
    );
    return NextResponse.json({ error: SEND_FAILED }, { status: 502 });
  }

  return NextResponse.json({ ok: true, delivered: true });
}

function describeError(error: unknown): string {
  if (error instanceof Error) return `${error.name}: ${error.message}`;
  try {
    return JSON.stringify(error, null, 2);
  } catch {
    return String(error);
  }
}

function timestamp(): string {
  const formatted = new Intl.DateTimeFormat("en-US", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "America/New_York",
  }).format(new Date());
  return `${formatted} ET`;
}

function applicationEmail(data: ApplicationInput, fileName: string, submittedAt: string): string {
  return [
    "JOB APPLICATION FROM THE CAREERS PAGE",
    `Submitted ${submittedAt} via crossservicesgroup.com`,
    "",
    "----------------------------------------------------------------",
    "APPLICANT",
    "----------------------------------------------------------------",
    `First name: ${data.firstName}`,
    `Last name:  ${data.lastName}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone}`,
    "",
    `Position: ${data.position}`,
    "",
    ...(data.notes
      ? [
          "----------------------------------------------------------------",
          "ANYTHING ELSE WE SHOULD KNOW",
          "----------------------------------------------------------------",
          data.notes,
          "",
        ]
      : []),
    `Resume attached: ${fileName}`,
    "",
    "Reply to this email to answer the applicant directly.",
    "",
  ].join("\n");
}

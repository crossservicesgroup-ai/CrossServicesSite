"use client";

import { useRef, useState } from "react";
import { site } from "@/content/site";
import { careerPositions, RESUME_EXTENSIONS, RESUME_MAX_BYTES } from "@/content/careers";
import { trackEvent } from "@/lib/analytics";
import { Button } from "@/components/ui/Button";
import { Field, Select, TextArea, TextInput } from "@/components/ui/Field";

/* --------------------------------------------------------------------------
   Job application form for /careers. Posts multipart form data (so the
   resume travels as a file) to /api/careers, which emails it to the office
   inbox with the resume attached — same Resend setup as the contact form.
   -------------------------------------------------------------------------- */

type Errors = Partial<
  Record<"firstName" | "lastName" | "email" | "phone" | "position" | "resume" | "form", string>
>;

function resumeProblem(file: File | null): string | undefined {
  if (!file) return "Attach your resume.";
  const lower = file.name.toLowerCase();
  if (!RESUME_EXTENSIONS.some((ext) => lower.endsWith(ext)))
    return "Attach a PDF or Word document (.pdf, .doc, .docx).";
  if (file.size > RESUME_MAX_BYTES) return "That file is over 4 MB. Attach a smaller copy.";
  return undefined;
}

export function CareersForm() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [position, setPosition] = useState("");
  const [notes, setNotes] = useState("");
  const [resume, setResume] = useState<File | null>(null);
  const [website, setWebsite] = useState(""); // honeypot
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);


  const submit = async (e: React.FormEvent) => {
    e.preventDefault();

    const next: Errors = {};
    if (firstName.trim().length < 1) next.firstName = "Enter your first name.";
    if (lastName.trim().length < 1) next.lastName = "Enter your last name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      next.email = "Enter an email address we can reply to.";
    if (phone.replace(/\D/g, "").length < 10)
      next.phone = "Enter a 10-digit phone number so we can reach you.";
    if (!position) next.position = "Choose the position you're applying for.";
    const fileError = resumeProblem(resume);
    if (fileError) next.resume = fileError;

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const body = new FormData();
    body.append("firstName", firstName);
    body.append("lastName", lastName);
    body.append("email", email);
    body.append("phone", phone);
    body.append("position", position);
    body.append("notes", notes);
    body.append("resume", resume as File);
    body.append("website", website);

    setSending(true);
    try {
      const response = await fetch("/api/careers", { method: "POST", body });
      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as { error?: string } | null;
        setErrors({
          form:
            data?.error ??
            `That did not send. Email your resume to ${site.email} or call ${site.phone.display}.`,
        });
        return;
      }
      trackEvent("application_submitted");
      setSent(true);
    } catch {
      setErrors({
        form: `We could not reach the server. Try again, or email your resume to ${site.email}.`,
      });
    } finally {
      setSending(false);
    }
  };

  if (sent) {
    return (
      <div
        role="status"
        className="rounded-[3px] border border-cross-blue/25 bg-cross-blue/6 p-6 md:p-8"
      >
        <p className="text-[17px]">
          Thanks {firstName.trim()} —your application is with the office. We will be in
          touch at {email} if there is a fit.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-6">
      <div aria-hidden="true" className="absolute h-0 w-0 overflow-hidden">
        <label htmlFor="careers-website">Leave this field empty</label>
        <input
          id="careers-website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="careers-first-name" label="First name" error={errors.firstName} required>
          <TextInput
            id="careers-first-name"
            name="firstName"
            value={firstName}
            onChange={setFirstName}
            autoComplete="given-name"
            error={errors.firstName}
            required
          />
        </Field>

        <Field id="careers-last-name" label="Last name" error={errors.lastName} required>
          <TextInput
            id="careers-last-name"
            name="lastName"
            value={lastName}
            onChange={setLastName}
            autoComplete="family-name"
            error={errors.lastName}
            required
          />
        </Field>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="careers-email" label="Email" error={errors.email} required>
          <TextInput
            id="careers-email"
            name="email"
            type="email"
            value={email}
            onChange={setEmail}
            inputMode="email"
            autoComplete="email"
            error={errors.email}
            required
          />
        </Field>

        <Field id="careers-phone" label="Phone" error={errors.phone} required>
          <TextInput
            id="careers-phone"
            name="phone"
            type="tel"
            value={phone}
            onChange={setPhone}
            inputMode="tel"
            autoComplete="tel"
            error={errors.phone}
            required
          />
        </Field>
      </div>

      <Field id="careers-position" label="Position" error={errors.position} required>
        <Select
          id="careers-position"
          name="position"
          value={position}
          onChange={setPosition}
          options={careerPositions}
          placeholder="Choose a position"
          error={errors.position}
          required
        />
      </Field>

      <Field id="careers-notes" label="Anything else we should know?">
        <TextArea
          id="careers-notes"
          name="notes"
          value={notes}
          onChange={setNotes}
          rows={4}
        />
      </Field>

      <Field
        id="careers-resume"
        label="Resume"
        hint="PDF or Word document, up to 4 MB."
        error={errors.resume}
        required
      >
        <input
          ref={fileInput}
          id="careers-resume"
          name="resume"
          type="file"
          accept={`${RESUME_EXTENSIONS.join(",")},application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document`}
          onChange={(e) => setResume(e.target.files?.[0] ?? null)}
          aria-invalid={errors.resume ? true : undefined}
          aria-describedby={errors.resume ? "careers-resume-error" : undefined}
          required
          className={[
            "w-full rounded-[2px] border bg-surface px-4 py-3 text-[16px]",
            "file:mr-4 file:cursor-pointer file:rounded-[2px] file:border-0 file:bg-cross-blue file:px-4 file:py-2 file:text-[15px] file:font-medium file:text-white",
            errors.resume ? "border-cross-blue" : "border-line focus:border-cross-blue",
          ].join(" ")}
        />
      </Field>

      {errors.form ? (
        <p role="alert" className="text-[16px] text-cross-blue">
          {errors.form}
        </p>
      ) : null}

      <div>
        <Button type="submit" size="lg" disabled={sending}>
          {sending ? "Sending…" : "Submit application"}
        </Button>
      </div>
    </form>
  );
}

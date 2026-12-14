import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Section, SectionHeader } from "@/components/ui/Section";
import { CareersForm } from "@/components/blocks/CareersForm";

export const metadata: Metadata = pageMetadata({
  title: "Careers",
  description:
    "Work at Cross Services Group in Natick, MA. Crews, technicians and office roles across cleaning, grounds, exteriors, carpentry, technology and detailing.",
  path: "/careers",
});

export default function CareersPage() {
  return (
    <Section tone="paper" labelledBy="apply-heading">
      <div className="max-w-3xl">
        <SectionHeader id="apply-heading" title="Join the Cross Services Group Team" />
        <div className="mt-4 flex max-w-[68ch] flex-col gap-4 text-[17px] text-muted">
          <p>
            We&rsquo;re always looking for motivated, dependable individuals who take pride in
            their work. At Cross Services Group, we offer opportunities across multiple service
            divisions, with room to learn, develop new skills, and grow.
          </p>
          <p>
            Whether you&rsquo;re experienced in the industry or just getting started, we&rsquo;d
            love to hear from you!
          </p>
          <p>
            Complete the application below and upload your resume. Our team will review your
            information and reach out if there&rsquo;s an opportunity that aligns with your
            experience and interests.
          </p>
        </div>
        <div className="mt-10">
          <CareersForm />
        </div>
      </div>
    </Section>
  );
}

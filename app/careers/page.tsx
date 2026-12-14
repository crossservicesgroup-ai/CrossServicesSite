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
        <SectionHeader
          id="apply-heading"
          eyebrow="Apply"
          eyebrowClassName="font-display! text-[15px]! font-semibold! normal-case! tracking-normal!"
          title="Send us your resume"
        />
        <div className="mt-8">
          <CareersForm />
        </div>
      </div>
    </Section>
  );
}

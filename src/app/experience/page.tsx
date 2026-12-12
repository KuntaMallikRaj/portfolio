import type { Metadata } from "next";
import { Page, ExperienceSection } from "@/components/Sections";

export const metadata: Metadata = { title: "Experience, Kunta Mallik Raj" };

export default function Route() {
  return (
    <Page>
      <ExperienceSection level="h1" />
    </Page>
  );
}

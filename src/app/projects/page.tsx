import type { Metadata } from "next";
import { Page, ProjectsSection } from "@/components/Sections";

export const metadata: Metadata = { title: "Projects, Kunta Mallik Raj" };

export default function Route() {
  return (
    <Page>
      <ProjectsSection level="h1" />
    </Page>
  );
}

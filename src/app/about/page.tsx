import type { Metadata } from "next";
import { Page, AboutSection } from "@/components/Sections";

export const metadata: Metadata = { title: "About, Kunta Mallik Raj" };

export default function Route() {
  return (
    <Page>
      <AboutSection level="h1" />
    </Page>
  );
}

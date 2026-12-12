import type { Metadata } from "next";
import { Page, WritingSection } from "@/components/Sections";

export const metadata: Metadata = { title: "Writing, Kunta Mallik Raj" };

export default function Route() {
  return (
    <Page>
      <WritingSection level="h1" />
    </Page>
  );
}

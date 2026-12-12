import type { Metadata } from "next";
import { Page, OpenSourceSection } from "@/components/Sections";

export const metadata: Metadata = { title: "Developer tools and open source, Kunta Mallik Raj" };

export default function Route() {
  return (
    <Page>
      <OpenSourceSection level="h1" />
    </Page>
  );
}

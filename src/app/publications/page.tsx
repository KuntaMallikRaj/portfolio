import type { Metadata } from "next";
import { Page, PublicationsSection } from "@/components/Sections";

export const metadata: Metadata = { title: "Publications, Kunta Mallik Raj" };

export default function Route() {
  return (
    <Page>
      <PublicationsSection level="h1" />
    </Page>
  );
}

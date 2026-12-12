import type { Metadata } from "next";
import { Page, ContactSection } from "@/components/Sections";

export const metadata: Metadata = { title: "Contact, Kunta Mallik Raj" };

export default function Route() {
  return (
    <Page>
      <ContactSection level="h1" />
    </Page>
  );
}

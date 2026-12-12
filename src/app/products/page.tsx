import type { Metadata } from "next";
import { Page, ProductsSection } from "@/components/Sections";

export const metadata: Metadata = { title: "Products, Kunta Mallik Raj" };

export default function Route() {
  return (
    <Page>
      <ProductsSection level="h1" />
    </Page>
  );
}

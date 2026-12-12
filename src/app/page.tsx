import {
  Page,
  Intro,
  ExperienceSection,
  ProductsSection,
  ProjectsSection,
  OpenSourceSection,
  WritingSection,
  PublicationsSection,
  AboutSection,
} from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Intro />
      <Page>
      <ExperienceSection />
      <ProductsSection />
      <ProjectsSection />
      <OpenSourceSection />
      <WritingSection />
      <PublicationsSection />
      <AboutSection />
      </Page>
    </>
  );
}

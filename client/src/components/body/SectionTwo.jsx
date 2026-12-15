import { SectionHeader, SectionContent } from "../util/layout-components";
import { ProjectsShowcase } from "./ProjectsShowcase";

function SectionTwo() {
  return (
    <>
      <SectionHeader
        icon="projects"
        title="Projects"
      />
      <SectionContent>
        <ProjectsShowcase />
      </SectionContent>
    </>
  );
}

export default SectionTwo;

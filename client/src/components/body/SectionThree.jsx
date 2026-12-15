import { SectionHeader, SectionContent } from "../util/layout-components";
import { ProfessionalConnect } from "./ProfessionalConnect";

function SectionThree() {
  return (
    <>
      <SectionHeader
        icon="connect"
        title="Let's Connect"
      >
        {/* <SlideTabsExample /> */}
      </SectionHeader>
      <SectionContent>
        <ProfessionalConnect />
      </SectionContent>
    </>
  );
}

export default SectionThree;

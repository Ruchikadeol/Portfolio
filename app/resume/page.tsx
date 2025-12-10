import Skills from "./Skills";
import Timeline from "./TimeLine";

import { LuUniversity } from "react-icons/lu";
import { MdOutlineBusinessCenter } from "react-icons/md";
import { JOB_EXPERIENCE, SCHOOLING_EXPERIENCE } from "./experienceData";

export default function Resume() {
  return (
    <article className="resume active">
    <header>
      <h2 className="h2 article-title">Resume</h2>
    </header>

      <Timeline
        Icon={MdOutlineBusinessCenter}
        title="Experience"
        items={JOB_EXPERIENCE}
      />

      <Timeline
        Icon={LuUniversity}
        title="Education"
        items={SCHOOLING_EXPERIENCE}
      />

      {/* <SkillList
        skills={[
          { name: "Web design", level: 80 },
          { name: "Graphic design", level: 70 },
          { name: "Branding", level: 90 },
          { name: "WordPress", level: 50 },
        ]}
      /> */}
    </article>
  );
}

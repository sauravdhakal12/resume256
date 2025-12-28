import { TemplateProps } from '../types';
import {
  Header,
  SkillsSection,
  EducationSection,
  SummarySection,
  ExperienceSection,
  ProjectsSection,
} from './compact';

export default function CompactTemplate({ content }: TemplateProps) {
  return (
    <div className="max-w-4xl mx-auto bg-white p-7 shadow-xl text-sm" id="resume-content">
      <Header contact={content.contact} />

      {/* Two-column layout for maximum space efficiency */}
      <div className="grid grid-cols-3 gap-5">
        {/* Left column - Skills & Education */}
        <div className="col-span-1 space-y-5">
          <SkillsSection skills={content.skills} />
          <EducationSection education={content.education} />
        </div>

        {/* Right column - Summary, Experience, Projects */}
        <div className="col-span-2 space-y-5">
          <SummarySection summary={content.summary} />
          <ExperienceSection experience={content.experience} />
          <ProjectsSection projects={content.projects} />
        </div>
      </div>
    </div>
  );
}



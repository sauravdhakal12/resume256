import { TemplateProps } from '../types';
import {
  Header,
  SummarySection,
  ExperienceSection,
  EducationSection,
  SkillsSection,
  ProjectsSection,
} from './minimal';

export default function MinimalTemplate({ content }: TemplateProps) {
  return (
    <div className="max-w-3xl mx-auto bg-white p-14 shadow-xl" id="resume-content">
      <Header contact={content.contact} />

      <SummarySection summary={content.summary} />

      <ExperienceSection experience={content.experience} />

      <EducationSection education={content.education} />

      <SkillsSection skills={content.skills} />

      <ProjectsSection projects={content.projects} />
    </div>
  );
}



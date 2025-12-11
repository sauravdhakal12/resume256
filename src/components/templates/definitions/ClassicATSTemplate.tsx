import { ResumeContent } from '@/lib/types';
import { renderTextWithLinks } from '@/lib/utils/linkify';
import { formatUrlForDisplay, normalizeUrl } from '@/lib/utils/format-url';

interface TemplateProps {
  content: ResumeContent;
}

/**
 * Classic ATS Template
 *
 * Design Characteristics:
 * - Single-column layout for maximum ATS compatibility
 * - Clean, minimal design with clear hierarchy
 * - Centered header with contact info in one line
 * - Section headers with underline rule
 * - Right-aligned dates for easy scanning
 * - Professional, conservative design
 *
 * Best For: Software engineers, technical roles, ATS-heavy application processes
 */
export default function ClassicATSTemplate({ content }: TemplateProps) {
  return (
    <div
      className="max-w-4xl mx-auto bg-white p-12"
      id="resume-content"
    >
      {/* Header - Centered */}
      <header className="text-center mb-8 pb-2">
        <h1 className="text-[2rem] font-bold uppercase tracking-wide mb-1 text-black" style={{ fontVariant: 'small-caps' }}>
          {content.contact.name}
        </h1>
        {content.contact.title && (
          <p className="text-base text-black mb-2">{content.contact.title}</p>
        )}
        <div className="flex flex-wrap justify-center gap-2 text-sm text-black">
          {content.contact.phone && <span>{content.contact.phone}</span>}
          {content.contact.phone && content.contact.email && <span>|</span>}
          {content.contact.email && (
            <a href={`mailto:${content.contact.email}`} className="underline text-black">
              {content.contact.email}
            </a>
          )}
          {content.contact.email && content.contact.linkedin && <span>|</span>}
          {content.contact.linkedin && (
            <a href={normalizeUrl(content.contact.linkedin)} target="_blank" rel="noopener noreferrer" className="underline text-black">
              {formatUrlForDisplay(content.contact.linkedin)}
            </a>
          )}
          {content.contact.linkedin && content.contact.github && <span>|</span>}
          {content.contact.github && (
            <a href={normalizeUrl(content.contact.github)} target="_blank" rel="noopener noreferrer" className="underline text-black">
              {formatUrlForDisplay(content.contact.github)}
            </a>
          )}
        </div>
      </header>

      {/* Education */}
      <section className="mb-6">
        <h2 className="text-base font-bold uppercase tracking-wider mb-2 pb-1 border-b border-black text-black" style={{ fontVariant: 'small-caps' }}>
          Education
        </h2>
        <div className="space-y-3 mt-3">
          {content.education.map((edu) => (
            <div key={edu.id}>
              <div className="flex justify-between items-baseline">
                <div>
                  <span className="font-bold text-black">{edu.institution}</span>
                  <span className="ml-4 text-black">{edu.location}</span>
                </div>
                <div className="text-sm italic text-black">
                  {edu.startDate} -- {edu.endDate || 'Present'}
                </div>
              </div>
              <div className="flex justify-between items-baseline text-sm">
                <span className="italic text-black">{edu.degree} in {edu.field}</span>
                {edu.gpa && <span className="italic text-black">GPA: {edu.gpa}</span>}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="mb-6">
        <h2 className="text-base font-bold uppercase tracking-wider mb-2 pb-1 border-b border-black text-black" style={{ fontVariant: 'small-caps' }}>
          Experience
        </h2>
        <div className="space-y-4 mt-3">
          {content.experience.map((exp) => (
            <div key={exp.id}>
              <div className="flex justify-between items-baseline">
                <span className="font-bold text-black">{exp.position}</span>
                <span className="text-sm italic text-black">
                  {exp.startDate} -- {exp.current ? 'Present' : exp.endDate}
                </span>
              </div>
              <div className="flex justify-between items-baseline text-sm mb-2">
                <span className="italic text-black">{renderTextWithLinks(exp.company, 'italic')}</span>
                <span className="italic text-black">{exp.location}</span>
              </div>
              <ul className="list-none space-y-1 ml-4">
                {exp.description.map((item, idx) => (
                  <li key={idx} className="text-sm text-black relative pl-3">
                    <span className="absolute left-0">•</span>
                    {renderTextWithLinks(item)}
                  </li>
                ))}
              </ul>
              {(exp.teamSize || exp.companyUrl || exp.appSize || exp.projectUrl) && (
                <div className="mt-2 text-sm text-black ml-4 flex flex-wrap gap-x-3 gap-y-1">
                  {exp.teamSize && (
                    <span><span className="font-bold">Team:</span> {exp.teamSize}</span>
                  )}
                  {exp.appSize && (
                    <span><span className="font-bold">Scale:</span> {exp.appSize}</span>
                  )}
                  {exp.companyUrl && (
                    <span>
                      <span className="font-bold">Contract:</span>{' '}
                      <a 
                        href={normalizeUrl(exp.companyUrl)} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="underline"
                      >
                        {exp.companyUrl}
                      </a>
                    </span>
                  )}
                  {exp.projectUrl && (
                    <span>
                      <span className="font-bold">Project:</span>{' '}
                      <a 
                        href={normalizeUrl(exp.projectUrl)} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="underline"
                      >
                        {exp.projectUrl}
                      </a>
                    </span>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      {content.projects && content.projects.length > 0 && (
        <section className="mb-6">
          <h2 className="text-base font-bold uppercase tracking-wider mb-2 pb-1 border-b border-black text-black" style={{ fontVariant: 'small-caps' }}>
            Projects
          </h2>
          <div className="space-y-4 mt-3">
            {content.projects.map((project) => (
              <div key={project.id}>
                <div className="flex justify-between items-baseline">
                  <div>
                    <span className="font-bold text-black">{project.name}</span>
                    {project.technologies && project.technologies.length > 0 && (
                      <span className="ml-2 text-sm italic text-black">
                        | {project.technologies.join(', ')}
                      </span>
                    )}
                  </div>
                  <span className="text-sm italic text-black">
                    {/* Projects typically don't have dates in our schema, but we can add if needed */}
                  </span>
                </div>
                <ul className="list-none space-y-1 ml-4 mt-1">
                  {project.highlights && project.highlights.map((highlight, idx) => (
                    <li key={idx} className="text-sm text-black relative pl-3">
                      <span className="absolute left-0">•</span>
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Technical Skills */}
      <section className="mb-6">
        <h2 className="text-base font-bold uppercase tracking-wider mb-2 pb-1 border-b border-black text-black" style={{ fontVariant: 'small-caps' }}>
          Technical Skills
        </h2>
        <div className="mt-3 space-y-1">
          {content.skills.technical && content.skills.technical.length > 0 && (
            <div className="text-sm text-black">
              <span className="font-bold">Languages: </span>
              <span>{content.skills.technical.join(', ')}</span>
            </div>
          )}
          {content.skills.frameworks && content.skills.frameworks.length > 0 && (
            <div className="text-sm text-black">
              <span className="font-bold">Frameworks: </span>
              <span>{content.skills.frameworks.join(', ')}</span>
            </div>
          )}
          {content.skills.tools && content.skills.tools.length > 0 && (
            <div className="text-sm text-black">
              <span className="font-bold">Developer Tools: </span>
              <span>{content.skills.tools.join(', ')}</span>
            </div>
          )}
          {content.skills.other && content.skills.other.length > 0 && (
            <div className="text-sm text-black">
              <span className="font-bold">Libraries: </span>
              <span>{content.skills.other.join(', ')}</span>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}


import { ResumeContent } from '@/lib/types';
import { renderTextWithLinks } from '@/lib/utils/linkify';
import { formatUrlForDisplay, normalizeUrl } from '@/lib/utils/format-url';

interface TemplateProps {
  content: ResumeContent;
}

/**
 * Simple ATS Resume Template
 * 
 * Ultra-simple format for maximum ATS compatibility
 * Based on ATS parsing research and recommendations
 * 
 * Design Characteristics:
 * - Absolute minimal formatting
 * - Single-column, left-aligned text
 * - No borders, no graphics, no colors
 * - Standard bullet points (disc style)
 * - Plain text emphasis
 * - Maximum parsability by all ATS systems
 * - Highest success rate with automated screening
 * 
 * Best For: Conservative industries, government jobs, maximum ATS compatibility needed
 */
export default function SimpleATSTemplate({ content }: TemplateProps) {
  return (
    <div
      className="max-w-4xl mx-auto bg-white p-12"
      id="resume-content"
    >
      {/* Header - Ultra Simple */}
      <header className="mb-6">
        <h1 className="text-[1.75rem] font-bold text-black mb-1">
          {content.contact.name}
        </h1>
        {content.contact.title && (
          <div className="text-sm text-black mb-2">{content.contact.title}</div>
        )}
        <div className="text-sm text-black space-y-0.5">
          {content.contact.email && <div>{content.contact.email}</div>}
          {content.contact.phone && <div>{content.contact.phone}</div>}
          {content.contact.location && <div>{content.contact.location}</div>}
          {content.contact.linkedin && <div>{formatUrlForDisplay(content.contact.linkedin)}</div>}
          {content.contact.github && <div>{formatUrlForDisplay(content.contact.github)}</div>}
          {content.contact.website && <div>{formatUrlForDisplay(content.contact.website)}</div>}
        </div>
      </header>

      {/* Professional Summary */}
      {content.summary && (
        <section className="mb-6">
          <h2 className="text-sm font-bold text-black mb-2 uppercase">
            PROFESSIONAL SUMMARY
          </h2>
          <p className="text-sm text-black leading-relaxed">
            {content.summary}
          </p>
        </section>
      )}

      {/* Work Experience */}
      <section className="mb-6">
        <h2 className="text-sm font-bold text-black mb-3 uppercase">
          WORK EXPERIENCE
        </h2>
        <div className="space-y-4">
          {content.experience.map((exp) => (
            <div key={exp.id}>
              <div className="font-bold text-black">{exp.position}</div>
              <div className="text-sm text-black">{renderTextWithLinks(exp.company)}</div>
              <div className="text-sm text-black">{exp.location}</div>
              <div className="text-sm text-black mb-2">
                {exp.startDate} to {exp.current ? 'Present' : exp.endDate}
              </div>

              <ul className="ml-6 space-y-1">
                {exp.description.map((item, idx) => (
                  <li key={idx} className="text-sm text-black leading-relaxed flex items-start">
                    <span className="mr-2 flex-shrink-0 leading-relaxed text-slate-500">•</span>
                    <span className="flex-1">{renderTextWithLinks(item)}</span>
                  </li>
                ))}
              </ul>

              {exp.technologies && exp.technologies.length > 0 && (
                <div className="mt-2 text-sm text-black">
                  Technologies: {exp.technologies.join(', ')}
                </div>
              )}
              {(exp.teamSize || exp.companyUrl || exp.appSize || exp.projectUrl) && (
                <div className="mt-2 text-sm text-black flex flex-wrap gap-x-3 gap-y-1">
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

      {/* Education */}
      <section className="mb-6">
        <h2 className="text-sm font-bold text-black mb-3 uppercase">
          EDUCATION
        </h2>
        <div className="space-y-3">
          {content.education.map((edu) => (
            <div key={edu.id}>
              <div className="font-bold text-black">{edu.degree}</div>
              <div className="text-sm text-black">{edu.field}</div>
              <div className="text-sm text-black">{edu.institution}</div>
              <div className="text-sm text-black">{edu.location}</div>
              <div className="text-sm text-black">
                {edu.startDate} to {edu.endDate || 'Present'}
              </div>
              {edu.gpa && (
                <div className="text-sm text-black">GPA: {edu.gpa}</div>
              )}
              {edu.achievements && edu.achievements.length > 0 && (
                <ul className="ml-6 mt-1 space-y-1">
                  {edu.achievements.map((achievement, idx) => (
                    <li key={idx} className="text-sm text-black flex items-start leading-relaxed">
                      <span className="mr-2 flex-shrink-0 leading-relaxed text-slate-500">•</span>
                      <span className="flex-1">{achievement}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="mb-6">
        <h2 className="text-sm font-bold text-black mb-3 uppercase">
          SKILLS
        </h2>
        <div className="space-y-2">
          {content.skills.technical && content.skills.technical.length > 0 && (
            <div className="text-sm text-black">
              <div className="font-bold">Programming Languages</div>
              <div>{content.skills.technical.join(', ')}</div>
            </div>
          )}
          {content.skills.frameworks && content.skills.frameworks.length > 0 && (
            <div className="text-sm text-black">
              <div className="font-bold">Frameworks and Libraries</div>
              <div>{content.skills.frameworks.join(', ')}</div>
            </div>
          )}
          {content.skills.tools && content.skills.tools.length > 0 && (
            <div className="text-sm text-black">
              <div className="font-bold">Tools and Platforms</div>
              <div>{content.skills.tools.join(', ')}</div>
            </div>
          )}
          {content.skills.languages && content.skills.languages.length > 0 && (
            <div className="text-sm text-black">
              <div className="font-bold">Languages</div>
              <div>{content.skills.languages.join(', ')}</div>
            </div>
          )}
          {content.skills.other && content.skills.other.length > 0 && (
            <div className="text-sm text-black">
              <div className="font-bold">Other Skills</div>
              <div>{content.skills.other.join(', ')}</div>
            </div>
          )}
        </div>
      </section>

      {/* Projects */}
      {content.projects && content.projects.length > 0 && (
        <section className="mb-6">
          <h2 className="text-sm font-bold text-black mb-3 uppercase">
            PROJECTS
          </h2>
          <div className="space-y-4">
            {content.projects.map((project) => (
              <div key={project.id}>
                <div className="font-bold text-black">{project.name}</div>
                {project.description && (
                  <p className="text-sm text-black mt-1">{project.description}</p>
                )}
                
                {project.highlights && project.highlights.length > 0 && (
                  <ul className="ml-6 mt-1 space-y-1">
                    {project.highlights.map((highlight, idx) => (
                      <li key={idx} className="text-sm text-black flex items-start leading-relaxed">
                        <span className="mr-2 flex-shrink-0 leading-relaxed text-slate-500">•</span>
                        <span className="flex-1">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {project.technologies && project.technologies.length > 0 && (
                  <div className="mt-1 text-sm text-black">
                    Technologies: {project.technologies.join(', ')}
                  </div>
                )}

                {project.link && (
                  <div className="mt-1 text-sm text-black">
                    Project Link: {project.link}
                  </div>
                )}

                {project.github && (
                  <div className="mt-1 text-sm text-black">
                    GitHub: {project.github}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}


import { ResumeContent } from '@/lib/types';
import { renderTextWithLinks } from '@/lib/utils/linkify';
import { formatUrlForDisplay, normalizeUrl } from '@/lib/utils/format-url';

interface TemplateProps {
  content: ResumeContent;
}

/**
 * ATS-Optimized Resume Template
 * 
 * Based on ATS best practices from multiple sources:
 * - https://www.jobscan.co/blog/resume-tables-columns-ats/
 * - https://www.rezi.ai/posts/ats-optimized-resume
 * - r/resumes ATS recommendations
 * 
 * Design Characteristics:
 * - Single-column format (highest ATS parse rate)
 * - No tables, graphics, or complex formatting
 * - Standard section headers
 * - Simple bullet points
 * - Clean, left-aligned text
 * - Standard fonts and spacing
 * - Maximum compatibility with all ATS systems
 * 
 * Best For: Applications through ATS systems, corporate jobs, maximum compatibility
 */
export default function ATSOptimizedTemplate({ content }: TemplateProps) {
  return (
    <div
      className="max-w-4xl mx-auto bg-white p-12"
      id="resume-content"
    >
      {/* Header - Simple and Clean */}
      <header className="mb-6">
        <h1 className="text-[2rem] font-bold text-black mb-1">
          {content.contact.name}
        </h1>
        {content.contact.title && (
          <div className="text-base text-black mb-2">
            <span className="font-bold">Title: </span>
            <span>{content.contact.title}</span>
          </div>
        )}
        <div className="text-sm text-black space-y-1">
          {content.contact.email && (
            <div>
              <span className="font-bold">Email: </span>
              <a href={`mailto:${content.contact.email}`} className="underline">
                {content.contact.email}
              </a>
            </div>
          )}
          {content.contact.phone && (
            <div>
              <span className="font-bold">Phone: </span>
              <span>{content.contact.phone}</span>
            </div>
          )}
          {content.contact.location && (
            <div>
              <span className="font-bold">Location: </span>
              <span>{content.contact.location}</span>
            </div>
          )}
          {content.contact.linkedin && (
            <div>
              <span className="font-bold">LinkedIn: </span>
              <a href={normalizeUrl(content.contact.linkedin)} target="_blank" rel="noopener noreferrer" className="underline">
                {formatUrlForDisplay(content.contact.linkedin)}
              </a>
            </div>
          )}
          {content.contact.github && (
            <div>
              <span className="font-bold">GitHub: </span>
              <a href={normalizeUrl(content.contact.github)} target="_blank" rel="noopener noreferrer" className="underline">
                {formatUrlForDisplay(content.contact.github)}
              </a>
            </div>
          )}
        </div>
      </header>

      {/* Professional Summary */}
      {content.summary && (
        <section className="mb-6">
          <h2 className="text-base font-bold text-black mb-2 uppercase">
            Professional Summary
          </h2>
          <p className="text-sm text-black leading-relaxed">
            {content.summary}
          </p>
        </section>
      )}

      {/* Professional Experience */}
      <section className="mb-6">
        <h2 className="text-base font-bold text-black mb-3 uppercase">
          Professional Experience
        </h2>
        <div className="space-y-4">
          {content.experience.map((exp) => (
            <div key={exp.id}>
              <div className="mb-1">
                <div className="font-bold text-black">{exp.position}</div>
                <div className="text-sm text-black">{renderTextWithLinks(exp.company)}, {exp.location}</div>
                <div className="text-sm text-black">
                  {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                </div>
              </div>

              <ul className="ml-5 space-y-1">
                {exp.description.map((item, idx) => (
                  <li key={idx} className="text-sm text-black leading-relaxed flex items-start">
                    <span className="mr-2 flex-shrink-0 leading-relaxed text-slate-500">•</span>
                    <span className="flex-1">{renderTextWithLinks(item)}</span>
                  </li>
                ))}
              </ul>

              {exp.technologies && exp.technologies.length > 0 && (
                <div className="mt-2 text-sm text-black">
                  <span className="font-bold">Technologies Used: </span>
                  {exp.technologies.join(', ')}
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
        <h2 className="text-base font-bold text-black mb-3 uppercase">
          Education
        </h2>
        <div className="space-y-3">
          {content.education.map((edu) => (
            <div key={edu.id}>
              <div className="font-bold text-black">{edu.degree} in {edu.field}</div>
              <div className="text-sm text-black">{edu.institution}, {edu.location}</div>
              <div className="text-sm text-black">
                {edu.startDate} - {edu.endDate || 'Present'}
              </div>
              {edu.gpa && (
                <div className="text-sm text-black">GPA: {edu.gpa}</div>
              )}
              {edu.achievements && edu.achievements.length > 0 && (
                <ul className="ml-5 mt-1 space-y-1">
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
        <h2 className="text-base font-bold text-black mb-3 uppercase">
          Technical Skills
        </h2>
        <div className="space-y-2">
          {content.skills.technical && content.skills.technical.length > 0 && (
            <div className="text-sm text-black">
              <span className="font-bold">Programming Languages: </span>
              {content.skills.technical.join(', ')}
            </div>
          )}
          {content.skills.frameworks && content.skills.frameworks.length > 0 && (
            <div className="text-sm text-black">
              <span className="font-bold">Frameworks and Libraries: </span>
              {content.skills.frameworks.join(', ')}
            </div>
          )}
          {content.skills.tools && content.skills.tools.length > 0 && (
            <div className="text-sm text-black">
              <span className="font-bold">Tools and Platforms: </span>
              {content.skills.tools.join(', ')}
            </div>
          )}
          {content.skills.languages && content.skills.languages.length > 0 && (
            <div className="text-sm text-black">
              <span className="font-bold">Languages: </span>
              {content.skills.languages.join(', ')}
            </div>
          )}
          {content.skills.other && content.skills.other.length > 0 && (
            <div className="text-sm text-black">
              <span className="font-bold">Other Skills: </span>
              {content.skills.other.join(', ')}
            </div>
          )}
        </div>
      </section>

      {/* Projects */}
      {content.projects && content.projects.length > 0 && (
        <section className="mb-6">
          <h2 className="text-base font-bold text-black mb-3 uppercase">
            Projects
          </h2>
          <div className="space-y-4">
            {content.projects.map((project) => (
              <div key={project.id}>
                <div className="font-bold text-black">{project.name}</div>
                {project.description && (
                  <p className="text-sm text-black mt-1">{project.description}</p>
                )}
                
                {project.highlights && project.highlights.length > 0 && (
                  <ul className="ml-5 mt-1 space-y-1">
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
                    <span className="font-bold">Technologies: </span>
                    {project.technologies.join(', ')}
                  </div>
                )}

                {(project.link || project.github) && (
                  <div className="mt-1 text-sm text-black">
                    {project.link && (
                      <div>
                        <span className="font-bold">Project Link: </span>
                        <a href={normalizeUrl(project.link)} target="_blank" rel="noopener noreferrer" className="underline">
                          {project.link}
                        </a>
                      </div>
                    )}
                    {project.github && (
                      <div>
                        <span className="font-bold">GitHub: </span>
                        <a href={normalizeUrl(project.github)} target="_blank" rel="noopener noreferrer" className="underline">
                          {project.github}
                        </a>
                      </div>
                    )}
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


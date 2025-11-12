import { ResumeContent } from '@/lib/types';
import { formatUrlForDisplay, normalizeUrl } from '@/lib/utils/format-url';

interface TemplateProps {
  content: ResumeContent;
}

/**
 * FAANG SWE Resume Template
 * 
 * Inspired by Google's software engineering resume best practices
 * Sources:
 * - https://www.techinterviewhandbook.org/resume/
 * - Google recruiter recommendations
 * 
 * Design Characteristics:
 * - Clean, minimalist design with excellent readability
 * - Accomplishment-focused bullet points
 * - Clear technical skills section
 * - ATS-friendly single-column layout
 * - Emphasis on impact and results
 * - Professional sans-serif typography
 * 
 * Best For: Software engineering roles at Google, FAANG companies, tech startups
 */
export default function FAANGSWETemplate({ content }: TemplateProps) {
  return (
    <div
      className="max-w-4xl mx-auto bg-white p-10"
      id="resume-content"
    >
      {/* Header */}
      <header className="mb-6">
        <h1 className="text-[2.5rem] font-semibold text-slate-900 mb-2 tracking-tight">
          {content.contact.name}
        </h1>
        <div className="flex flex-wrap gap-2 text-sm text-slate-600">
          {content.contact.email && (
            <a href={`mailto:${content.contact.email}`} className="hover:text-slate-900">
              {content.contact.email}
            </a>
          )}
          {content.contact.email && content.contact.phone && <span className="text-slate-400">|</span>}
          {content.contact.phone && <span>{content.contact.phone}</span>}
          {content.contact.phone && content.contact.location && <span className="text-slate-400">|</span>}
          {content.contact.location && <span>{content.contact.location}</span>}
          {content.contact.location && content.contact.linkedin && <span className="text-slate-400">|</span>}
          {content.contact.linkedin && (
            <a href={normalizeUrl(content.contact.linkedin)} target="_blank" rel="noopener noreferrer" className="hover:text-slate-900">
              {formatUrlForDisplay(content.contact.linkedin)}
            </a>
          )}
          {content.contact.linkedin && content.contact.github && <span className="text-slate-400">|</span>}
          {content.contact.github && (
            <a href={normalizeUrl(content.contact.github)} target="_blank" rel="noopener noreferrer" className="hover:text-slate-900">
              {formatUrlForDisplay(content.contact.github)}
            </a>
          )}
          {content.contact.github && content.contact.website && <span className="text-slate-400">|</span>}
          {content.contact.website && (
            <a href={normalizeUrl(content.contact.website)} target="_blank" rel="noopener noreferrer" className="hover:text-slate-900">
              {formatUrlForDisplay(content.contact.website)}
            </a>
          )}
        </div>
      </header>

      {/* Education - Placed high for new grads, can be moved down for experienced */}
      <section className="mb-6">
        <h2 className="text-base font-semibold text-slate-900 mb-3 pb-1 border-b border-slate-300">
          EDUCATION
        </h2>
        <div className="space-y-3">
          {content.education.map((edu) => (
            <div key={edu.id}>
              <div className="flex justify-between items-baseline">
                <div>
                  <span className="font-semibold text-slate-900">{edu.institution}</span>
                  <span className="text-sm text-slate-600 ml-2">— {edu.location}</span>
                </div>
                <div className="text-sm text-slate-600">
                  {edu.startDate} – {edu.endDate || 'Present'}
                </div>
              </div>
              <div className="text-sm text-slate-700 mt-1">
                {edu.degree} in {edu.field}
                {edu.gpa && <span className="ml-2">• GPA: {edu.gpa}</span>}
              </div>
              {edu.achievements && edu.achievements.length > 0 && (
                <ul className="list-none mt-2 space-y-1">
                  {edu.achievements.map((achievement, idx) => (
                    <li key={idx} className="text-sm text-slate-700 relative pl-4">
                      <span className="absolute left-0 text-slate-400">•</span>
                      {achievement}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="mb-6">
        <h2 className="text-base font-semibold text-slate-900 mb-3 pb-1 border-b border-slate-300">
          EXPERIENCE
        </h2>
        <div className="space-y-4">
          {content.experience.map((exp) => (
            <div key={exp.id}>
              <div className="flex justify-between items-baseline">
                <div>
                  <span className="font-semibold text-slate-900">{exp.company}</span>
                  <span className="text-sm text-slate-600 ml-2">— {exp.location}</span>
                </div>
                <div className="text-sm text-slate-600">
                  {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                </div>
              </div>
              <div className="text-sm text-slate-700 italic mt-1 mb-2">{exp.position}</div>
              
              <ul className="list-none space-y-1.5">
                {exp.description.map((item, idx) => (
                  <li key={idx} className="text-sm text-slate-700 relative pl-4 leading-relaxed">
                    <span className="absolute left-0 text-slate-400">•</span>
                    {item}
                  </li>
                ))}
              </ul>

              {exp.technologies && exp.technologies.length > 0 && (
                <div className="mt-2 text-xs text-slate-600">
                  <span className="font-semibold">Technologies:</span> {exp.technologies.join(', ')}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      {content.projects && content.projects.length > 0 && (
        <section className="mb-6">
          <h2 className="text-base font-semibold text-slate-900 mb-3 pb-1 border-b border-slate-300">
            PROJECTS
          </h2>
          <div className="space-y-4">
            {content.projects.map((project) => (
              <div key={project.id}>
                <div className="flex justify-between items-baseline">
                  <div>
                    <span className="font-semibold text-slate-900">{project.name}</span>
                    {project.technologies && project.technologies.length > 0 && (
                      <span className="text-sm text-slate-600 ml-2">
                        — {project.technologies.slice(0, 3).join(', ')}
                      </span>
                    )}
                  </div>
                  {(project.link || project.github) && (
                    <div className="text-xs text-slate-600 flex gap-2">
                      {project.link && (
                        <a href={normalizeUrl(project.link)} target="_blank" rel="noopener noreferrer" className="hover:text-slate-900">
                          [Demo]
                        </a>
                      )}
                      {project.github && (
                        <a href={normalizeUrl(project.github)} target="_blank" rel="noopener noreferrer" className="hover:text-slate-900">
                          [Code]
                        </a>
                      )}
                    </div>
                  )}
                </div>
                
                {project.description && (
                  <p className="text-sm text-slate-700 mt-1">{project.description}</p>
                )}

                {project.highlights && project.highlights.length > 0 && (
                  <ul className="list-none mt-2 space-y-1">
                    {project.highlights.map((highlight, idx) => (
                      <li key={idx} className="text-sm text-slate-700 relative pl-4">
                        <span className="absolute left-0 text-slate-400">•</span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Technical Skills */}
      <section className="mb-6">
        <h2 className="text-base font-semibold text-slate-900 mb-3 pb-1 border-b border-slate-300">
          TECHNICAL SKILLS
        </h2>
        <div className="space-y-2">
          {content.skills.technical && content.skills.technical.length > 0 && (
            <div className="text-sm">
              <span className="font-semibold text-slate-900">Languages:</span>
              <span className="text-slate-700 ml-2">{content.skills.technical.join(', ')}</span>
            </div>
          )}
          {content.skills.frameworks && content.skills.frameworks.length > 0 && (
            <div className="text-sm">
              <span className="font-semibold text-slate-900">Frameworks:</span>
              <span className="text-slate-700 ml-2">{content.skills.frameworks.join(', ')}</span>
            </div>
          )}
          {content.skills.tools && content.skills.tools.length > 0 && (
            <div className="text-sm">
              <span className="font-semibold text-slate-900">Tools:</span>
              <span className="text-slate-700 ml-2">{content.skills.tools.join(', ')}</span>
            </div>
          )}
          {content.skills.other && content.skills.other.length > 0 && (
            <div className="text-sm">
              <span className="font-semibold text-slate-900">Other:</span>
              <span className="text-slate-700 ml-2">{content.skills.other.join(', ')}</span>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}


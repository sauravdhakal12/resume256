import { ResumeContent } from '@/lib/types';
import { formatUrlForDisplay, normalizeUrl } from '@/lib/utils/format-url';

interface TemplateProps {
  content: ResumeContent;
}

/**
 * Amazon Leadership Principles Template
 * 
 * Inspired by Amazon's hiring practices and resume recommendations
 * Sources:
 * - https://www.aboutamazon.com/news/workplace/amazon-interview-guide
 * - https://igotanoffer.com/en/advice/amazon-resume-examples-tips
 * 
 * Design Characteristics:
 * - Heavy emphasis on quantifiable metrics and impact
 * - STAR format (Situation, Task, Action, Result) friendly
 * - Leadership principles alignment
 * - Data-driven accomplishments
 * - Clear, professional single-column layout
 * 
 * Best For: Amazon applications, leadership roles, metric-focused positions
 */
export default function LeadershipFocusedTemplate({ content }: TemplateProps) {
  return (
    <div
      className="max-w-4xl mx-auto bg-white p-10"
      id="resume-content"
    >
      {/* Header */}
      <header className="mb-6 pb-4 border-b-2 border-slate-900">
        <h1 className="text-[2.25rem] font-bold text-slate-900 mb-2">
          {content.contact.name}
        </h1>
        <div className="flex flex-wrap gap-3 text-sm text-slate-700">
          {content.contact.email && (
            <a href={`mailto:${content.contact.email}`} className="hover:text-slate-900">
              {content.contact.email}
            </a>
          )}
          {content.contact.phone && <span>•</span>}
          {content.contact.phone && <span>{content.contact.phone}</span>}
          {content.contact.location && <span>•</span>}
          {content.contact.location && <span>{content.contact.location}</span>}
          {content.contact.linkedin && <span>•</span>}
          {content.contact.linkedin && (
            <a href={normalizeUrl(content.contact.linkedin)} target="_blank" rel="noopener noreferrer" className="hover:text-slate-900">
              {formatUrlForDisplay(content.contact.linkedin)}
            </a>
          )}
          {content.contact.github && <span>•</span>}
          {content.contact.github && (
            <a href={normalizeUrl(content.contact.github)} target="_blank" rel="noopener noreferrer" className="hover:text-slate-900">
              {formatUrlForDisplay(content.contact.github)}
            </a>
          )}
        </div>
      </header>

      {/* Professional Summary - Impact Focused */}
      {content.summary && (
        <section className="mb-6">
          <h2 className="text-lg font-bold text-slate-900 mb-3 uppercase tracking-wide">
            Professional Summary
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            {content.summary}
          </p>
        </section>
      )}

      {/* Experience - Metrics and Impact Focused */}
      <section className="mb-6">
        <h2 className="text-lg font-bold text-slate-900 mb-3 uppercase tracking-wide">
          Professional Experience
        </h2>
        <div className="space-y-5">
          {content.experience.map((exp) => (
            <div key={exp.id}>
              <div className="flex justify-between items-baseline mb-1">
                <div>
                  <h3 className="text-base font-bold text-slate-900">{exp.position}</h3>
                  <div className="text-sm text-slate-700">
                    {exp.company} | {exp.location}
                  </div>
                </div>
                <div className="text-sm text-slate-600 font-semibold">
                  {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                </div>
              </div>
              
              {/* Accomplishments with emphasis on metrics */}
              <ul className="list-none space-y-2 mt-3">
                {exp.description.map((item, idx) => (
                  <li key={idx} className="text-sm text-slate-700 relative pl-6 leading-relaxed">
                    <span className="absolute left-0 font-bold text-slate-900">▸</span>
                    <span className="font-semibold">
                      {/* Highlight numbers and percentages */}
                      {item.split(/(\d+[%+]?|\$\d+[KMB]?)/g).map((part, i) => 
                        /\d/.test(part) ? (
                          <span key={i} className="text-slate-900 font-bold">{part}</span>
                        ) : (
                          <span key={i}>{part}</span>
                        )
                      )}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Technologies */}
              {exp.technologies && exp.technologies.length > 0 && (
                <div className="mt-2 text-xs text-slate-600">
                  <span className="font-bold text-slate-700">Technologies:</span> {exp.technologies.join(', ')}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Key Projects - Impact Focused */}
      {content.projects && content.projects.length > 0 && (
        <section className="mb-6">
          <h2 className="text-lg font-bold text-slate-900 mb-3 uppercase tracking-wide">
            Key Projects & Initiatives
          </h2>
          <div className="space-y-4">
            {content.projects.map((project) => (
              <div key={project.id}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="text-base font-bold text-slate-900">{project.name}</h3>
                  {(project.link || project.github) && (
                    <div className="text-xs text-slate-600 flex gap-2">
                      {project.link && (
                        <a href={normalizeUrl(project.link)} target="_blank" rel="noopener noreferrer" className="hover:text-slate-900 font-semibold">
                          [Demo]
                        </a>
                      )}
                      {project.github && (
                        <a href={normalizeUrl(project.github)} target="_blank" rel="noopener noreferrer" className="hover:text-slate-900 font-semibold">
                          [Code]
                        </a>
                      )}
                    </div>
                  )}
                </div>
                <p className="text-sm text-slate-700 mb-2">{project.description}</p>
                
                {project.highlights && project.highlights.length > 0 && (
                  <ul className="list-none space-y-1">
                    {project.highlights.map((highlight, idx) => (
                      <li key={idx} className="text-sm text-slate-700 relative pl-6">
                        <span className="absolute left-0 font-bold text-slate-900">▸</span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                )}

                {project.technologies && project.technologies.length > 0 && (
                  <div className="mt-2 text-xs text-slate-600">
                    <span className="font-bold text-slate-700">Technologies:</span> {project.technologies.join(', ')}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Technical Skills */}
      <section className="mb-6">
        <h2 className="text-lg font-bold text-slate-900 mb-3 uppercase tracking-wide">
          Technical Skills
        </h2>
        <div className="space-y-2">
          {content.skills.technical && content.skills.technical.length > 0 && (
            <div className="text-sm">
              <span className="font-bold text-slate-900">Programming Languages: </span>
              <span className="text-slate-700">{content.skills.technical.join(', ')}</span>
            </div>
          )}
          {content.skills.frameworks && content.skills.frameworks.length > 0 && (
            <div className="text-sm">
              <span className="font-bold text-slate-900">Frameworks & Libraries: </span>
              <span className="text-slate-700">{content.skills.frameworks.join(', ')}</span>
            </div>
          )}
          {content.skills.tools && content.skills.tools.length > 0 && (
            <div className="text-sm">
              <span className="font-bold text-slate-900">Tools & Platforms: </span>
              <span className="text-slate-700">{content.skills.tools.join(', ')}</span>
            </div>
          )}
        </div>
      </section>

      {/* Education */}
      <section className="mb-6">
        <h2 className="text-lg font-bold text-slate-900 mb-3 uppercase tracking-wide">
          Education
        </h2>
        <div className="space-y-3">
          {content.education.map((edu) => (
            <div key={edu.id}>
              <div className="flex justify-between items-baseline">
                <div>
                  <span className="font-bold text-slate-900">{edu.degree} in {edu.field}</span>
                  <span className="text-sm text-slate-700 ml-2">| {edu.institution}</span>
                </div>
                <div className="text-sm text-slate-600 font-semibold">
                  {edu.startDate} - {edu.endDate || 'Present'}
                </div>
              </div>
              {edu.gpa && (
                <div className="text-sm text-slate-700 mt-1">GPA: {edu.gpa}</div>
              )}
              {edu.achievements && edu.achievements.length > 0 && (
                <ul className="list-none mt-1">
                  {edu.achievements.map((achievement, idx) => (
                    <li key={idx} className="text-sm text-slate-700 relative pl-6">
                      <span className="absolute left-0">▸</span>
                      {achievement}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}


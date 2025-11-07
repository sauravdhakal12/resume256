import { ResumeContent } from '@/lib/types';
import { formatUrlForDisplay } from '@/lib/utils/format-url';

interface TemplateProps {
  content: ResumeContent;
}

/**
 * Metrics-Focused Resume Template
 * 
 * Inspired by data-driven resume best practices
 * Sources:
 * - Tech Interview Handbook
 * - FAANG resume guidelines
 * - Recruiter recommendations for quantifiable achievements
 * 
 * Design Characteristics:
 * - Heavy emphasis on numbers, percentages, and metrics
 * - Visual highlighting of quantifiable achievements
 * - Impact-focused bullet points
 * - Clean, professional layout
 * - Numbers and metrics stand out visually
 * 
 * Best For: Senior roles, leadership positions, data-driven companies, performance-focused roles
 */
export default function MetricsTemplate({ content }: TemplateProps) {
  // Helper function to highlight numbers in text
  const highlightMetrics = (text: string) => {
    const parts = text.split(/(\d+[%+]?|\$\d+[KMB]?|\d+x|\d+\.\d+[%+]?)/g);
    return parts.map((part, i) => {
      if (/\d/.test(part)) {
        return (
          <span key={i} className="font-bold text-slate-900 bg-slate-100 px-1 rounded">
            {part}
          </span>
        );
      }
      return <span key={i}>{part}</span>;
    });
  };

  return (
    <div
      className="max-w-4xl mx-auto bg-white p-10"
      id="resume-content"
    >
      {/* Header */}
      <header className="mb-6 pb-4 border-b-2 border-slate-900">
        <h1 className="text-[2.5rem] font-bold text-slate-900 mb-2">
          {content.contact.name}
        </h1>
        <div className="flex flex-wrap gap-2 text-sm text-slate-600">
          {content.contact.email && (
            <a href={`mailto:${content.contact.email}`} className="hover:text-slate-900">
              {content.contact.email}
            </a>
          )}
          {content.contact.email && content.contact.phone && <span>|</span>}
          {content.contact.phone && <span>{content.contact.phone}</span>}
          {content.contact.phone && content.contact.location && <span>|</span>}
          {content.contact.location && <span>{content.contact.location}</span>}
          {content.contact.location && content.contact.linkedin && <span>|</span>}
          {content.contact.linkedin && (
            <a href={content.contact.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-slate-900">
              {formatUrlForDisplay(content.contact.linkedin)}
            </a>
          )}
          {content.contact.linkedin && content.contact.github && <span>|</span>}
          {content.contact.github && (
            <a href={content.contact.github} target="_blank" rel="noopener noreferrer" className="hover:text-slate-900">
              {formatUrlForDisplay(content.contact.github)}
            </a>
          )}
        </div>
      </header>

      {/* Professional Summary with Metrics */}
      {content.summary && (
        <section className="mb-6">
          <h2 className="text-base font-bold text-slate-900 mb-3 uppercase tracking-wide">
            Professional Summary
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            {highlightMetrics(content.summary)}
          </p>
        </section>
      )}

      {/* Experience - Metrics Highlighted */}
      <section className="mb-6">
        <h2 className="text-base font-bold text-slate-900 mb-3 uppercase tracking-wide">
          Professional Experience
        </h2>
        <div className="space-y-5">
          {content.experience.map((exp) => (
            <div key={exp.id}>
              <div className="flex justify-between items-baseline mb-1">
                <div>
                  <h3 className="text-base font-bold text-slate-900">{exp.position}</h3>
                  <div className="text-sm text-slate-700 font-medium">{exp.company} • {exp.location}</div>
                </div>
                <div className="text-sm text-slate-600 font-semibold">
                  {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                </div>
              </div>
              
              {/* Accomplishments with highlighted metrics */}
              <ul className="list-none space-y-2 mt-3">
                {exp.description.map((item, idx) => (
                  <li key={idx} className="text-sm text-slate-700 relative pl-6 leading-relaxed">
                    <span className="absolute left-0 top-1 w-2 h-2 bg-slate-900 rounded-full"></span>
                    {highlightMetrics(item)}
                  </li>
                ))}
              </ul>

              {exp.technologies && exp.technologies.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {exp.technologies.map((tech, idx) => (
                    <span key={idx} className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded border border-slate-200">
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Projects with Metrics */}
      {content.projects && content.projects.length > 0 && (
        <section className="mb-6">
          <h2 className="text-base font-bold text-slate-900 mb-3 uppercase tracking-wide">
            Key Projects & Achievements
          </h2>
          <div className="space-y-4">
            {content.projects.map((project) => (
              <div key={project.id}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="text-base font-bold text-slate-900">{project.name}</h3>
                  {(project.link || project.github) && (
                    <div className="text-xs text-slate-600 flex gap-2">
                      {project.link && (
                        <a href={project.link} target="_blank" rel="noopener noreferrer" className="hover:text-slate-900 font-semibold">
                          [Demo]
                        </a>
                      )}
                      {project.github && (
                        <a href={project.github} target="_blank" rel="noopener noreferrer" className="hover:text-slate-900 font-semibold">
                          [Code]
                        </a>
                      )}
                    </div>
                  )}
                </div>
                
                {project.description && (
                  <p className="text-sm text-slate-700 mb-2">{highlightMetrics(project.description)}</p>
                )}

                {project.highlights && project.highlights.length > 0 && (
                  <ul className="list-none space-y-1.5">
                    {project.highlights.map((highlight, idx) => (
                      <li key={idx} className="text-sm text-slate-700 relative pl-6">
                        <span className="absolute left-0 top-1 w-2 h-2 bg-slate-900 rounded-full"></span>
                        {highlightMetrics(highlight)}
                      </li>
                    ))}
                  </ul>
                )}

                {project.technologies && project.technologies.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech, idx) => (
                      <span key={idx} className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded border border-slate-200">
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Technical Skills */}
      <section className="mb-6">
        <h2 className="text-base font-bold text-slate-900 mb-3 uppercase tracking-wide">
          Technical Skills
        </h2>
        <div className="space-y-3">
          {content.skills.technical && content.skills.technical.length > 0 && (
            <div>
              <div className="text-sm font-bold text-slate-900 mb-1.5">Programming Languages</div>
              <div className="flex flex-wrap gap-1.5">
                {content.skills.technical.map((skill, idx) => (
                  <span key={idx} className="text-xs bg-slate-900 text-white px-2.5 py-1 rounded font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
          {content.skills.frameworks && content.skills.frameworks.length > 0 && (
            <div>
              <div className="text-sm font-bold text-slate-900 mb-1.5">Frameworks & Libraries</div>
              <div className="flex flex-wrap gap-1.5">
                {content.skills.frameworks.map((skill, idx) => (
                  <span key={idx} className="text-xs bg-slate-700 text-white px-2.5 py-1 rounded font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
          {content.skills.tools && content.skills.tools.length > 0 && (
            <div>
              <div className="text-sm font-bold text-slate-900 mb-1.5">Tools & Platforms</div>
              <div className="flex flex-wrap gap-1.5">
                {content.skills.tools.map((skill, idx) => (
                  <span key={idx} className="text-xs bg-slate-500 text-white px-2.5 py-1 rounded font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Education */}
      <section className="mb-6">
        <h2 className="text-base font-bold text-slate-900 mb-3 uppercase tracking-wide">
          Education
        </h2>
        <div className="space-y-3">
          {content.education.map((edu) => (
            <div key={edu.id}>
              <div className="flex justify-between items-baseline">
                <div>
                  <span className="font-bold text-slate-900">{edu.degree} in {edu.field}</span>
                  <span className="text-sm text-slate-700 ml-2">• {edu.institution}</span>
                </div>
                <div className="text-sm text-slate-600 font-semibold">
                  {edu.startDate} – {edu.endDate || 'Present'}
                </div>
              </div>
              {edu.gpa && (
                <div className="text-sm text-slate-700 mt-1">
                  GPA: <span className="font-bold text-slate-900">{edu.gpa}</span>
                </div>
              )}
              {edu.achievements && edu.achievements.length > 0 && (
                <ul className="list-none mt-2 space-y-1">
                  {edu.achievements.map((achievement, idx) => (
                    <li key={idx} className="text-sm text-slate-700 relative pl-6">
                      <span className="absolute left-0 top-1 w-2 h-2 bg-slate-900 rounded-full"></span>
                      {highlightMetrics(achievement)}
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


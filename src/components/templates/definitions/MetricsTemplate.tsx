import { ResumeContent } from '@/lib/types';
import { formatUrlForDisplay, normalizeUrl } from '@/lib/utils/format-url';
import { renderTextWithLinks } from '@/lib/utils/linkify';
import { getColorScheme } from '@/lib/resume-colors';

interface TemplateProps {
  content: ResumeContent;
  colorScheme?: string | null;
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
export default function MetricsTemplate({ content, colorScheme }: TemplateProps) {
  // Get the color scheme (defaults to slate if not specified)
  const colors = getColorScheme('metrics', colorScheme);

  // Helper function to highlight numbers in text and render links
  const highlightMetrics = (text: string) => {
    const parts = text.split(/(\d+[%+]?|\$\d+[KMB]?|\d+x|\d+\.\d+[%+]?)/g);
    return parts.map((part, i) => {
      if (/\d/.test(part)) {
        return (
          <span key={i} className="font-bold px-1 rounded" style={{ color: colors.primaryDark, backgroundColor: colors.badgeBg }}>
            {part}
          </span>
        );
      }
      // Apply link rendering to non-metric text parts
      return <span key={i}>{renderTextWithLinks(part)}</span>;
    });
  };

  return (
    <div
      className="max-w-4xl mx-auto bg-white p-10"
      id="resume-content"
    >
      {/* Header */}
      <header className="mb-6 pb-4 border-b-2" style={{ borderColor: colors.borderColor }}>
        <h1 className="text-[2.5rem] font-bold mb-1" style={{ color: colors.primaryDark }}>
          {content.contact.name}
        </h1>
        {content.contact.title && (
          <p className="text-base text-slate-600 mb-2 font-medium">{content.contact.title}</p>
        )}
        <div className="flex flex-wrap gap-2 text-sm text-slate-600">
          {content.contact.email && (
            <a
              href={`mailto:${content.contact.email}`}
              className="transition-colors"
              style={{ color: 'inherit' }}
              onMouseEnter={(e) => e.currentTarget.style.color = colors.accentTextHover}
              onMouseLeave={(e) => e.currentTarget.style.color = 'inherit'}
            >
              {content.contact.email}
            </a>
          )}
          {content.contact.email && content.contact.phone && <span>|</span>}
          {content.contact.phone && <span>{content.contact.phone}</span>}
          {content.contact.phone && content.contact.location && <span>|</span>}
          {content.contact.location && <span>{content.contact.location}</span>}
          {content.contact.location && content.contact.linkedin && <span>|</span>}
          {content.contact.linkedin && (
            <a
              href={normalizeUrl(content.contact.linkedin)}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors"
              style={{ color: 'inherit' }}
              onMouseEnter={(e) => e.currentTarget.style.color = colors.accentTextHover}
              onMouseLeave={(e) => e.currentTarget.style.color = 'inherit'}
            >
              {formatUrlForDisplay(content.contact.linkedin)}
            </a>
          )}
          {content.contact.linkedin && content.contact.github && <span>|</span>}
          {content.contact.github && (
            <a
              href={normalizeUrl(content.contact.github)}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors"
              style={{ color: 'inherit' }}
              onMouseEnter={(e) => e.currentTarget.style.color = colors.accentTextHover}
              onMouseLeave={(e) => e.currentTarget.style.color = 'inherit'}
            >
              {formatUrlForDisplay(content.contact.github)}
            </a>
          )}
        </div>
      </header>

      {/* Professional Summary with Metrics */}
      {content.summary && (
        <section className="mb-6">
          <h2 className="text-base font-bold mb-3 uppercase tracking-wide" style={{ color: colors.sectionHeaderText }}>
            Professional Summary
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            {highlightMetrics(content.summary)}
          </p>
        </section>
      )}

      {/* Experience - Metrics Highlighted */}
      <section className="mb-6">
        <h2 className="text-base font-bold mb-3 uppercase tracking-wide" style={{ color: colors.sectionHeaderText }}>
          Professional Experience
        </h2>
        <div className="space-y-5">
          {content.experience.map((exp) => (
            <div key={exp.id}>
              <div className="flex justify-between items-baseline mb-1">
                <div>
                  <h3 className="text-base font-bold" style={{ color: colors.primary }}>{exp.position}</h3>
                  <div className="text-sm text-slate-700 font-normal">{renderTextWithLinks(exp.company, 'font-normal')} • {exp.location}</div>
                </div>
                <div className="text-sm text-slate-600 font-bold">
                  {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                </div>
              </div>

              {/* Accomplishments with highlighted metrics */}
              <ul className="list-none space-y-2 mt-3 ml-4">
                {exp.description.map((item, idx) => (
                  <li key={idx} className="text-sm text-slate-700 flex items-start leading-relaxed">
                    <span className="mr-2 flex-shrink-0 leading-relaxed" style={{ color: colors.bulletColor }}>•</span>
                    <span className="flex-1">{highlightMetrics(item)}</span>
                  </li>
                ))}
              </ul>

              {exp.technologies && exp.technologies.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {exp.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-2 py-1 rounded border"
                      style={{
                        backgroundColor: colors.badgeBg,
                        color: colors.badgeText,
                        borderColor: colors.badgeBorder
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
              {(exp.teamSize || exp.companyUrl || exp.appSize || exp.projectUrl) && (
                <div className="mt-3 text-xs text-slate-600 flex flex-wrap gap-x-3 gap-y-1">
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
                        style={{ color: colors.primary }}
                        className="hover:underline"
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
                        style={{ color: colors.primary }}
                        className="hover:underline"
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

      {/* Projects with Metrics */}
      {content.projects && content.projects.length > 0 && (
        <section className="mb-6">
          <h2 className="text-base font-bold mb-3 uppercase tracking-wide" style={{ color: colors.sectionHeaderText }}>
            Key Projects & Achievements
          </h2>
          <div className="space-y-4">
            {content.projects.map((project) => (
              <div key={project.id}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="text-base font-bold" style={{ color: colors.primary }}>{project.name}</h3>
                  {(project.link || project.github) && (
                    <div className="text-xs text-slate-600 flex gap-2">
                      {project.link && (
                        <a
                          href={normalizeUrl(project.link)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-bold transition-colors"
                          style={{ color: 'inherit' }}
                          onMouseEnter={(e) => e.currentTarget.style.color = colors.accentTextHover}
                          onMouseLeave={(e) => e.currentTarget.style.color = 'inherit'}
                        >
                          [Demo]
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={normalizeUrl(project.github)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-bold transition-colors"
                          style={{ color: 'inherit' }}
                          onMouseEnter={(e) => e.currentTarget.style.color = colors.accentTextHover}
                          onMouseLeave={(e) => e.currentTarget.style.color = 'inherit'}
                        >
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
                  <ul className="list-none space-y-1.5 ml-4">
                    {project.highlights.map((highlight, idx) => (
                      <li key={idx} className="text-sm text-slate-700 flex items-start leading-relaxed">
                        <span className="mr-2 flex-shrink-0 leading-relaxed" style={{ color: colors.bulletColor }}>•</span>
                        <span className="flex-1">{highlightMetrics(highlight)}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {project.technologies && project.technologies.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="text-xs px-2 py-1 rounded border"
                        style={{
                          backgroundColor: colors.badgeBg,
                          color: colors.badgeText,
                          borderColor: colors.badgeBorder
                        }}
                      >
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
        <h2 className="text-base font-bold mb-3 uppercase tracking-wide" style={{ color: colors.sectionHeaderText }}>
          Technical Skills
        </h2>
        <div className="space-y-3">
          {content.skills.technical && content.skills.technical.length > 0 && (
            <div>
              <div className="text-sm font-bold mb-1.5" style={{ color: colors.primary }}>Programming Languages</div>
              <div className="flex flex-wrap gap-1.5">
                {content.skills.technical.map((skill, idx) => (
                  <span
                    key={idx}
                    className="text-xs text-white px-2.5 py-1 rounded font-normal"
                    style={{ backgroundColor: colors.primaryDark }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
          {content.skills.frameworks && content.skills.frameworks.length > 0 && (
            <div>
              <div className="text-sm font-bold mb-1.5" style={{ color: colors.primary }}>Frameworks & Libraries</div>
              <div className="flex flex-wrap gap-1.5">
                {content.skills.frameworks.map((skill, idx) => (
                  <span
                    key={idx}
                    className="text-xs text-white px-2.5 py-1 rounded font-normal"
                    style={{ backgroundColor: colors.primary }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
          {content.skills.tools && content.skills.tools.length > 0 && (
            <div>
              <div className="text-sm font-bold mb-1.5" style={{ color: colors.primary }}>Tools & Platforms</div>
              <div className="flex flex-wrap gap-1.5">
                {content.skills.tools.map((skill, idx) => (
                  <span
                    key={idx}
                    className="text-xs text-white px-2.5 py-1 rounded font-normal"
                    style={{ backgroundColor: colors.primaryLight }}
                  >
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
        <h2 className="text-base font-bold mb-3 uppercase tracking-wide" style={{ color: colors.sectionHeaderText }}>
          Education
        </h2>
        <div className="space-y-3">
          {content.education.map((edu) => (
            <div key={edu.id}>
              <div className="flex justify-between items-baseline">
                <div>
                  <span className="font-bold" style={{ color: colors.primary }}>{edu.degree} in {edu.field}</span>
                  <span className="text-sm text-slate-700 ml-2">• {edu.institution}</span>
                </div>
                <div className="text-sm text-slate-600 font-bold">
                  {edu.startDate} – {edu.endDate || 'Present'}
                </div>
              </div>
              {edu.gpa && (
                <div className="text-sm text-slate-700 mt-1">
                  GPA: <span className="font-bold" style={{ color: colors.primary }}>{edu.gpa}</span>
                </div>
              )}
              {edu.achievements && edu.achievements.length > 0 && (
                <ul className="list-none mt-2 space-y-1 ml-4">
                  {edu.achievements.map((achievement, idx) => (
                    <li key={idx} className="text-sm text-slate-700 flex items-start leading-relaxed">
                      <span className="mr-2 flex-shrink-0 leading-relaxed" style={{ color: colors.bulletColor }}>•</span>
                      <span className="flex-1">{highlightMetrics(achievement)}</span>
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


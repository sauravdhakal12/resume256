import { ResumeContent } from '@/lib/types';
import { formatUrlForDisplay, normalizeUrl } from '@/lib/utils/format-url';
import { renderTextWithLinks } from '@/lib/utils/linkify';
import { getColorScheme } from '@/lib/resume-colors';

interface TemplateProps {
  content: ResumeContent;
  colorScheme?: string | null;
}

/**
 * Hybrid ATS Template
 *
 * Balances ATS compatibility with visual appeal
 * Based on best practices from:
 * - ATS optimization guidelines
 * - Modern resume design principles
 * - Recruiter feedback
 *
 * Design Characteristics:
 * - Single-column layout for ATS compatibility
 * - Subtle visual enhancements (borders, spacing, typography)
 * - Professional color accents (navy blue)
 * - Clean hierarchy and readability
 * - Standard section headers for ATS parsing
 * - Visually appealing for human reviewers
 *
 * Best For: Hybrid application processes, modern companies with ATS, balanced approach
 */
export default function HybridATSTemplate({ content, colorScheme }: TemplateProps) {
  const colors = getColorScheme('hybridats', colorScheme);

  return (
    <div
      className="max-w-4xl mx-auto bg-white p-10"
      id="resume-content"
    >
      {/* Header with subtle styling */}
      <header className="mb-6 pb-4 border-b-2" style={{ borderColor: colors.borderColor }}>
        <h1 className="text-[2.25rem] font-bold mb-1 tracking-tight" style={{ color: colors.sectionHeaderText }}>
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
          {content.contact.email && content.contact.phone && <span className="text-slate-400">•</span>}
          {content.contact.phone && <span>{content.contact.phone}</span>}
          {content.contact.phone && content.contact.location && <span className="text-slate-400">•</span>}
          {content.contact.location && <span>{content.contact.location}</span>}
          {content.contact.location && content.contact.linkedin && <span className="text-slate-400">•</span>}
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
          {content.contact.linkedin && content.contact.github && <span className="text-slate-400">•</span>}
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

      {/* Professional Summary */}
      {content.summary && (
        <section className="mb-6">
          <h2 className="text-base font-bold mb-3 uppercase tracking-wide border-l-4 pl-3" style={{ color: colors.sectionHeaderText, borderColor: colors.borderColor }}>
            Professional Summary
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed pl-3">
            {content.summary}
          </p>
        </section>
      )}

      {/* Professional Experience */}
      <section className="mb-6">
        <h2 className="text-base font-bold mb-3 uppercase tracking-wide border-l-4 pl-3" style={{ color: colors.sectionHeaderText, borderColor: colors.borderColor }}>
          Professional Experience
        </h2>
        <div className="space-y-4 pl-3">
          {content.experience.map((exp) => (
            <div key={exp.id}>
              <div className="flex justify-between items-baseline mb-1">
                <div>
                  <h3 className="font-bold" style={{ color: colors.primary }}>{exp.position}</h3>
                  <div className="text-sm text-slate-700">{renderTextWithLinks(exp.company)} | {exp.location}</div>
                </div>
                <div className="text-sm text-slate-600 font-normal">
                  {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                </div>
              </div>

              <ul className="ml-5 space-y-1.5 mt-2">
                {exp.description.map((item, idx) => (
                  <li key={idx} className="text-sm text-slate-700 leading-relaxed flex items-start">
                    <span className="mr-2 flex-shrink-0 leading-relaxed" style={{ color: colors.accentText }}>•</span>
                    <span className="flex-1">{renderTextWithLinks(item)}</span>
                  </li>
                ))}
              </ul>

              {exp.technologies && exp.technologies.length > 0 && (
                <div className="mt-2 text-xs text-slate-600">
                  <span className="font-bold" style={{ color: colors.primary }}>Technologies:</span> {exp.technologies.join(', ')}
                </div>
              )}
              {(exp.teamSize || exp.companyUrl || exp.appSize || exp.projectUrl) && (
                <div className="mt-2 text-xs text-slate-600 flex flex-wrap gap-x-3 gap-y-1">
                  {exp.teamSize && (
                    <span><span className="font-bold" style={{ color: colors.primary }}>Team:</span> {exp.teamSize}</span>
                  )}
                  {exp.appSize && (
                    <span><span className="font-bold" style={{ color: colors.primary }}>Scale:</span> {exp.appSize}</span>
                  )}
                  {exp.companyUrl && (
                    <span>
                      <span className="font-bold" style={{ color: colors.primary }}>Contract:</span>{' '}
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
                      <span className="font-bold" style={{ color: colors.primary }}>Project:</span>{' '}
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

      {/* Education */}
      <section className="mb-6">
        <h2 className="text-base font-bold mb-3 uppercase tracking-wide border-l-4 pl-3" style={{ color: colors.sectionHeaderText, borderColor: colors.borderColor }}>
          Education
        </h2>
        <div className="space-y-3 pl-3">
          {content.education.map((edu) => (
            <div key={edu.id}>
              <div className="flex justify-between items-baseline">
                <div>
                  <h3 className="font-bold" style={{ color: colors.primary }}>{edu.degree} in {edu.field}</h3>
                  <div className="text-sm text-slate-700">{edu.institution} | {edu.location}</div>
                </div>
                <div className="text-sm text-slate-600 font-normal">
                  {edu.startDate} – {edu.endDate || 'Present'}
                </div>
              </div>
              {edu.gpa && (
                <div className="text-sm text-slate-700 mt-1">GPA: {edu.gpa}</div>
              )}
              {edu.achievements && edu.achievements.length > 0 && (
                <ul className="ml-5 mt-1 space-y-1">
                  {edu.achievements.map((achievement, idx) => (
                    <li key={idx} className="text-sm text-slate-700 flex items-start leading-relaxed">
                      <span className="mr-2 flex-shrink-0 leading-relaxed" style={{ color: colors.accentText }}>•</span>
                      <span className="flex-1">{achievement}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Technical Skills */}
      <section className="mb-6">
        <h2 className="text-base font-bold mb-3 uppercase tracking-wide border-l-4 pl-3" style={{ color: colors.sectionHeaderText, borderColor: colors.borderColor }}>
          Technical Skills
        </h2>
        <div className="space-y-2 pl-3">
          {content.skills.technical && content.skills.technical.length > 0 && (
            <div className="text-sm">
              <span className="font-bold" style={{ color: colors.primary }}>Languages: </span>
              <span className="text-slate-700">{content.skills.technical.join(', ')}</span>
            </div>
          )}
          {content.skills.frameworks && content.skills.frameworks.length > 0 && (
            <div className="text-sm">
              <span className="font-bold" style={{ color: colors.primary }}>Frameworks: </span>
              <span className="text-slate-700">{content.skills.frameworks.join(', ')}</span>
            </div>
          )}
          {content.skills.tools && content.skills.tools.length > 0 && (
            <div className="text-sm">
              <span className="font-bold" style={{ color: colors.primary }}>Tools: </span>
              <span className="text-slate-700">{content.skills.tools.join(', ')}</span>
            </div>
          )}
          {content.skills.other && content.skills.other.length > 0 && (
            <div className="text-sm">
              <span className="font-bold" style={{ color: colors.primary }}>Other: </span>
              <span className="text-slate-700">{content.skills.other.join(', ')}</span>
            </div>
          )}
        </div>
      </section>

      {/* Projects */}
      {content.projects && content.projects.length > 0 && (
        <section className="mb-6">
          <h2 className="text-base font-bold mb-3 uppercase tracking-wide border-l-4 pl-3" style={{ color: colors.sectionHeaderText, borderColor: colors.borderColor }}>
            Projects
          </h2>
          <div className="space-y-4 pl-3">
            {content.projects.map((project) => (
              <div key={project.id}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-bold" style={{ color: colors.primary }}>{project.name}</h3>
                  {(project.link || project.github) && (
                    <div className="text-xs text-slate-600 flex gap-2">
                      {project.link && (
                        <a
                          href={normalizeUrl(project.link)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-normal transition-colors"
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
                          className="font-normal transition-colors"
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
                  <p className="text-sm text-slate-700 mb-2">{project.description}</p>
                )}

                {project.highlights && project.highlights.length > 0 && (
                  <ul className="ml-5 space-y-1">
                    {project.highlights.map((highlight, idx) => (
                      <li key={idx} className="text-sm text-slate-700 flex items-start leading-relaxed">
                        <span className="mr-2 flex-shrink-0 leading-relaxed" style={{ color: colors.accentText }}>•</span>
                        <span className="flex-1">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {project.technologies && project.technologies.length > 0 && (
                  <div className="mt-2 text-xs text-slate-600">
                    <span className="font-bold" style={{ color: colors.primary }}>Technologies:</span> {project.technologies.join(', ')}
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


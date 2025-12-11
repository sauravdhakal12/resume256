import { ResumeContent } from '@/lib/types';
import { formatUrlForDisplay, normalizeUrl } from '@/lib/utils/format-url';
import { renderTextWithLinks } from '@/lib/utils/linkify';
import { getColorScheme } from '@/lib/resume-colors';
import ProfilePhotoDisplay from '../ProfilePhotoDisplay';
import { getTemplatePhotoConfig } from '@/lib/template-metadata';

interface TemplateProps {
  content: ResumeContent;
  colorScheme?: string | null;
}

export default function ModernTemplate({ content, colorScheme }: TemplateProps) {
  // Get the color scheme (defaults to ocean if not specified)
  const colors = getColorScheme('modern', colorScheme);
  const photoConfig = getTemplatePhotoConfig('modern');
  
  return (
    <div
      className="max-w-4xl mx-auto bg-white p-10 shadow-xl"
      id="resume-content"
    >
      {/* Header */}
      <header
        className="text-white p-8 rounded-2xl mb-8"
        style={{
          backgroundImage: `linear-gradient(to right, ${colors.sidebarBgFrom}, ${colors.primary}, ${colors.sidebarBgTo})`,
          boxShadow: '0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)',
          filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.08))',
          WebkitPrintColorAdjust: 'exact',
          backgroundClip: 'padding-box'
        }}
      >
        <div className="flex items-center justify-between gap-6">
          <div className="flex-1">
            <h1 className="text-[2.75rem] font-bold mb-1 tracking-tight leading-tight">{content.contact.name}</h1>
            {content.contact.title && (
              <p className="text-lg opacity-90 mb-3 font-medium">{content.contact.title}</p>
            )}
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
              {content.contact.email && (
                <a href={`mailto:${content.contact.email}`} className="hover:opacity-80 transition-opacity font-normal">
                  {content.contact.email}
                </a>
              )}
              {content.contact.phone && <span className="font-normal">{content.contact.phone}</span>}
              {content.contact.location && <span className="font-normal">{content.contact.location}</span>}
              {content.contact.linkedin && (
                <a
                  href={normalizeUrl(content.contact.linkedin)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:opacity-80 transition-opacity font-normal"
                >
                  {formatUrlForDisplay(content.contact.linkedin)}
                </a>
              )}
              {content.contact.github && (
                <a
                  href={normalizeUrl(content.contact.github)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:opacity-80 transition-opacity font-normal"
                >
                  {formatUrlForDisplay(content.contact.github)}
                </a>
              )}
            </div>
          </div>
          {/* Profile Photo */}
          <ProfilePhotoDisplay
            photo={content.contact.profilePhoto}
            name={content.contact.name}
            config={photoConfig}
            showPlaceholder={true}
            placeholderPrimaryColor={colors.sidebarBgFrom}
            placeholderSecondaryColor={colors.sidebarBgTo}
            style={{
              border: '3px solid rgba(255, 255, 255, 0.9)',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
            }}
          />
        </div>
      </header>

      {/* Summary */}
      {content.summary && (
        <section className="bg-white p-7 rounded-xl mb-7 border-l-4"
          style={{
            borderColor: colors.primary,
            boxShadow: '0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)',
            filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.08))',
            WebkitPrintColorAdjust: 'exact',
            backgroundClip: 'padding-box'
          }}>
          <h2 className="text-2xl font-bold text-slate-800 mb-4">
            About Me
          </h2>
          <p className="text-slate-700 leading-relaxed text-[15px]">{content.summary}</p>
        </section>
      )}

      {/* Skills */}
      {(content.skills.technical?.length || content.skills.languages?.length || content.skills.frameworks?.length || content.skills.tools?.length) && (
        <section className="bg-white p-7 rounded-xl mb-7 border-l-4"
          style={{
            borderColor: colors.primaryLight,
            boxShadow: '0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)',
            filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.08))',
            WebkitPrintColorAdjust: 'exact',
            backgroundClip: 'padding-box'
          }}>
          <h2 className="text-2xl font-bold text-slate-800 mb-5">
            Skills & Expertise
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {content.skills.technical && content.skills.technical.length > 0 && (
              <div>
                <h3 className="font-bold text-slate-800 mb-3 text-sm uppercase tracking-wide">Technical Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {content.skills.technical.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3.5 py-1.5 rounded-lg text-sm font-normal border"
                      style={{
                        backgroundColor: colors.badgeBg,
                        color: colors.badgeText,
                        borderColor: colors.badgeBorder
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {content.skills.languages && content.skills.languages.length > 0 && (
              <div>
                <h3 className="font-bold text-slate-800 mb-3 text-sm uppercase tracking-wide">Languages</h3>
                <div className="flex flex-wrap gap-2">
                  {content.skills.languages.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3.5 py-1.5 rounded-lg text-sm font-normal border"
                      style={{
                        backgroundColor: colors.badgeBg,
                        color: colors.badgeText,
                        borderColor: colors.badgeBorder
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {content.skills.frameworks && content.skills.frameworks.length > 0 && (
              <div>
                <h3 className="font-bold text-slate-800 mb-3 text-sm uppercase tracking-wide">Frameworks</h3>
                <div className="flex flex-wrap gap-2">
                  {content.skills.frameworks.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3.5 py-1.5 rounded-lg text-sm font-normal border"
                      style={{
                        backgroundColor: colors.badgeBg,
                        color: colors.badgeText,
                        borderColor: colors.badgeBorder
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {content.skills.tools && content.skills.tools.length > 0 && (
              <div>
                <h3 className="font-bold text-slate-800 mb-3 text-sm uppercase tracking-wide">Tools</h3>
                <div className="flex flex-wrap gap-2">
                  {content.skills.tools.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3.5 py-1.5 rounded-lg text-sm font-normal border"
                      style={{
                        backgroundColor: colors.badgeBg,
                        color: colors.badgeText,
                        borderColor: colors.badgeBorder
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Experience */}
      {content.experience && content.experience.length > 0 && (
        <section className="bg-white p-7 rounded-xl mb-7 border-l-4"
          style={{
            borderColor: colors.borderColor,
            boxShadow: '0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)',
            filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.08))',
            WebkitPrintColorAdjust: 'exact',
            backgroundClip: 'padding-box'
          }}>
          <h2 className="text-2xl font-bold text-slate-800 mb-5">
            Professional Experience
          </h2>
          <div className="space-y-6">
            {content.experience.map((exp) => (
              <div key={exp.id} className="border-l-[3px] pl-5 pb-6 last:pb-0" style={{ borderColor: colors.primaryLighter }}>
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 leading-tight">{exp.position}</h3>
                    <p className="text-lg font-bold mt-1" style={{ color: colors.primaryDark }}>{renderTextWithLinks(exp.company, 'font-bold')}</p>
                  </div>
                  <div className="text-right text-sm text-slate-600 ml-4">
                    <p className="font-bold whitespace-nowrap">
                      {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                    </p>
                    {exp.location && <p className="mt-0.5">{exp.location}</p>}
                  </div>
                </div>
                {exp.description && exp.description.length > 0 && (
                  <ul className="space-y-2 text-slate-700 leading-relaxed mb-3">
                    {exp.description.map((item, idx) => (
                      item && (
                        <li key={idx} className="flex items-start leading-relaxed">
                          <span className="mr-2 flex-shrink-0 leading-relaxed" style={{ color: colors.bulletColor }}>•</span>
                          <span className="flex-1">{renderTextWithLinks(item)}</span>
                        </li>
                      )
                    ))}
                  </ul>
                )}
                {exp.technologies && exp.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {exp.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="bg-slate-100 text-slate-700 px-3 py-1 rounded-md text-xs font-normal border border-slate-200"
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
      )}

      {/* Education */}
      {content.education && content.education.length > 0 && (
        <section className="bg-white p-7 rounded-xl mb-7 border-l-4"
          style={{
            borderColor: colors.primary,
            boxShadow: '0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)',
            filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.08))',
            WebkitPrintColorAdjust: 'exact',
            backgroundClip: 'padding-box'
          }}>
          <h2 className="text-2xl font-bold text-slate-800 mb-5">
            Education
          </h2>
          <div className="space-y-5">
            {content.education.map((edu) => (
              <div key={edu.id} className="border-l-[3px] pl-5" style={{ borderColor: colors.primaryLighter }}>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 leading-tight">
                      {edu.degree}
                      {edu.field && ` in ${edu.field}`}
                    </h3>
                    <p className="font-bold mt-1" style={{ color: colors.primaryDark }}>{edu.institution}</p>
                  </div>
                  <div className="text-right text-sm text-slate-600 ml-4">
                    <p className="font-normal whitespace-nowrap">{edu.startDate} - {edu.endDate}</p>
                    {edu.location && <p className="mt-0.5">{edu.location}</p>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {content.projects && content.projects.length > 0 && (
        <section className="bg-white p-7 rounded-xl mb-7 border-l-4"
          style={{
            borderColor: colors.borderColor,
            boxShadow: '0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)',
            filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.08))',
            WebkitPrintColorAdjust: 'exact',
            backgroundClip: 'padding-box'
          }}>
          <h2 className="text-2xl font-bold text-slate-800 mb-5">
            Featured Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {content.projects.map((project) => (
              <div
                key={project.id}
                className="border-2 rounded-xl p-5 transition-colors bg-gradient-to-br from-white to-slate-50"
                style={{
                  borderColor: '#e2e8f0',
                }}
                onMouseEnter={(e) => e.currentTarget.style.borderColor = colors.primaryLighter}
                onMouseLeave={(e) => e.currentTarget.style.borderColor = '#e2e8f0'}
              >
                <h3 className="text-lg font-bold text-slate-900 mb-2 leading-tight">
                  {project.name}
                </h3>
                <p className="text-slate-700 text-sm mb-3 leading-relaxed">{project.description}</p>
                {project.technologies && project.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {project.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-md text-xs font-normal border"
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
                <div className="flex gap-4 text-sm">
                  {project.link && (
                    <a
                      href={normalizeUrl(project.link)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold transition-colors"
                      style={{ color: colors.accentText }}
                      onMouseEnter={(e) => e.currentTarget.style.color = colors.accentTextHover}
                      onMouseLeave={(e) => e.currentTarget.style.color = colors.accentText}
                    >
                      View Project →
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={normalizeUrl(project.github)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold transition-colors"
                      style={{ color: colors.accentText }}
                      onMouseEnter={(e) => e.currentTarget.style.color = colors.accentTextHover}
                      onMouseLeave={(e) => e.currentTarget.style.color = colors.accentText}
                    >
                      View Code →
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}


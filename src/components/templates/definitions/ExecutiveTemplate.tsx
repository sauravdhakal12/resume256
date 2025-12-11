import { ResumeContent } from '@/lib/types';
import { formatUrlForDisplay, normalizeUrl } from '@/lib/utils/format-url';
import { getColorScheme } from '@/lib/resume-colors';
import { renderTextWithLinks } from '@/lib/utils/linkify';
import ProfilePhotoDisplay from '../ProfilePhotoDisplay';
import { getTemplatePhotoConfig } from '@/lib/template-metadata';

interface TemplateProps {
  content: ResumeContent;
  colorScheme?: string | null;
}

export default function ExecutiveTemplate({ content, colorScheme }: TemplateProps) {
  // Get the color scheme (defaults to amber if not specified)
  const colors = getColorScheme('executive', colorScheme);
  const photoConfig = getTemplatePhotoConfig('executive');
  
  return (
    <div className="max-w-4xl mx-auto bg-white shadow-2xl" id="resume-content">
      {/* Elegant header with sidebar layout */}
      <div className="flex">
        {/* Left sidebar - Contact & Skills */}
        <aside
          className="w-1/3 text-white p-9"
          style={{
            background: `linear-gradient(to bottom, ${colors.sidebarBgFrom}, ${colors.sidebarBgTo})`
          }}
        >
          {/* Profile Photo */}
          <div className="mb-6 flex justify-center">
            <ProfilePhotoDisplay
              photo={content.contact.profilePhoto}
              name={content.contact.name}
              config={photoConfig}
              showPlaceholder={true}
              placeholderPrimaryColor={colors.primary}
              placeholderSecondaryColor={colors.primaryDark}
              style={{
                border: `3px solid ${colors.primary}`,
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.25)',
              }}
            />
          </div>
          
          <div className="mb-10">
            <h1 className="text-[1.75rem] font-bold mb-1 leading-tight tracking-tight">{content.contact.name}</h1>
            {content.contact.title && (
              <p className="text-sm opacity-90 mb-2 font-medium">{content.contact.title}</p>
            )}
            <div
              className="h-1.5 w-20 rounded-full mb-6"
              style={{
                background: `linear-gradient(to right, ${colors.primary}, ${colors.primaryDark})`
              }}
            ></div>
          </div>

          {/* Contact */}
          <section className="mb-10">
            <h2
              className="text-xs font-bold uppercase tracking-[0.15em] mb-4"
              style={{ color: colors.sectionHeaderText }}
            >
              Contact
            </h2>
            <div className="space-y-3 text-sm leading-relaxed">
              {content.contact.email && (
                <div>
                  <a
                    href={`mailto:${content.contact.email}`}
                    className="transition-colors break-words font-normal"
                    style={{ color: 'inherit' }}
                    onMouseEnter={(e) => e.currentTarget.style.color = colors.primaryLighter}
                    onMouseLeave={(e) => e.currentTarget.style.color = 'inherit'}
                  >
                    {content.contact.email}
                  </a>
                </div>
              )}
              {content.contact.phone && <div className="font-normal">{content.contact.phone}</div>}
              {content.contact.location && <div className="font-normal">{content.contact.location}</div>}
              {content.contact.linkedin && (
                <div>
                  <a
                    href={normalizeUrl(content.contact.linkedin)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors font-normal"
                    style={{ color: 'inherit' }}
                    onMouseEnter={(e) => e.currentTarget.style.color = colors.primaryLighter}
                    onMouseLeave={(e) => e.currentTarget.style.color = 'inherit'}
                  >
                    {formatUrlForDisplay(content.contact.linkedin)}
                  </a>
                </div>
              )}
              {content.contact.github && (
                <div>
                  <a
                    href={normalizeUrl(content.contact.github)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors font-normal"
                    style={{ color: 'inherit' }}
                    onMouseEnter={(e) => e.currentTarget.style.color = colors.primaryLighter}
                    onMouseLeave={(e) => e.currentTarget.style.color = 'inherit'}
                  >
                    {formatUrlForDisplay(content.contact.github)}
                  </a>
                </div>
              )}
              {content.contact.website && (
                <div>
                  <a
                    href={normalizeUrl(content.contact.website)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors font-normal"
                    style={{ color: 'inherit' }}
                    onMouseEnter={(e) => e.currentTarget.style.color = colors.primaryLighter}
                    onMouseLeave={(e) => e.currentTarget.style.color = 'inherit'}
                  >
                    {formatUrlForDisplay(content.contact.website)}
                  </a>
                </div>
              )}
            </div>
          </section>

          {/* Skills */}
          {(content.skills.technical?.length || content.skills.languages?.length || content.skills.frameworks?.length || content.skills.tools?.length) && (
            <section className="mb-10">
              <h2
                className="text-xs font-bold uppercase tracking-[0.15em] mb-4"
                style={{ color: colors.sectionHeaderText }}
              >
                Expertise
              </h2>
              <div className="space-y-5 text-sm">
                {content.skills.technical && content.skills.technical.length > 0 && (
                  <div>
                    <h3
                      className="font-bold mb-3 text-xs uppercase tracking-wider"
                      style={{ color: colors.primaryLighter }}
                    >
                      Technical
                    </h3>
                    <div className="space-y-2">
                      {content.skills.technical.map((skill, idx) => (
                        <div key={idx} className="text-slate-200 leading-relaxed flex items-start">
                          <span className="mr-2 leading-relaxed" style={{ color: colors.bulletColor }}>▸</span>
                          <span className="flex-1">{skill}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {content.skills.languages && content.skills.languages.length > 0 && (
                  <div>
                    <h3
                      className="font-bold mb-3 text-xs uppercase tracking-wider"
                      style={{ color: colors.primaryLighter }}
                    >
                      Languages
                    </h3>
                    <div className="space-y-2">
                      {content.skills.languages.map((skill, idx) => (
                        <div key={idx} className="text-slate-200 leading-relaxed flex items-start">
                          <span className="mr-2 leading-relaxed" style={{ color: colors.bulletColor }}>▸</span>
                          <span className="flex-1">{skill}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {content.skills.frameworks && content.skills.frameworks.length > 0 && (
                  <div>
                    <h3
                      className="font-bold mb-3 text-xs uppercase tracking-wider"
                      style={{ color: colors.primaryLighter }}
                    >
                      Frameworks
                    </h3>
                    <div className="space-y-2">
                      {content.skills.frameworks.map((skill, idx) => (
                        <div key={idx} className="text-slate-200 leading-relaxed flex items-start">
                          <span className="mr-2 leading-relaxed" style={{ color: colors.bulletColor }}>▸</span>
                          <span className="flex-1">{skill}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {content.skills.tools && content.skills.tools.length > 0 && (
                  <div>
                    <h3
                      className="font-bold mb-3 text-xs uppercase tracking-wider"
                      style={{ color: colors.primaryLighter }}
                    >
                      Tools
                    </h3>
                    <div className="space-y-2">
                      {content.skills.tools.map((skill, idx) => (
                        <div key={idx} className="text-slate-200 leading-relaxed flex items-start">
                          <span className="mr-2 leading-relaxed" style={{ color: colors.bulletColor }}>▸</span>
                          <span className="flex-1">{skill}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </section>
          )}
        </aside>

        {/* Main content area */}
        <main className="w-2/3 p-10">
          {/* Summary */}
          {content.summary && (
            <section className="mb-9">
              <h2
                className="text-xl font-bold text-slate-900 mb-4 pb-2 border-b-[3px]"
                style={{ borderColor: colors.borderColor }}
              >
                Executive Summary
              </h2>
              <p className="text-slate-700 leading-relaxed text-[15px]">{content.summary}</p>
            </section>
          )}

          {/* Experience */}
          {content.experience && content.experience.length > 0 && (
            <section className="mb-9">
              <h2
                className="text-xl font-bold text-slate-900 mb-5 pb-2 border-b-[3px]"
                style={{ borderColor: colors.borderColor }}
              >
                Professional Experience
              </h2>
              <div className="space-y-7">
                {content.experience.map((exp) => (
                  <div key={exp.id}>
                    <div className="mb-3">
                      <h3 className="text-lg font-bold text-slate-900 leading-tight">{exp.position}</h3>
                      <div className="flex justify-between items-baseline mt-1">
                        <p className="font-bold" style={{ color: colors.accentText }}>{renderTextWithLinks(exp.company, 'font-bold')}</p>
                        <p className="text-sm text-slate-600 font-bold whitespace-nowrap ml-4">
                          {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                        </p>
                      </div>
                      {exp.location && <p className="text-sm text-slate-600 mt-0.5">{exp.location}</p>}
                    </div>
                    {exp.description && exp.description.length > 0 && (
                      <ul className="space-y-2 text-slate-700 leading-relaxed">
                        {exp.description.map((item, i) => (
                          <li key={i} className="flex items-start leading-relaxed">
                            <span className="mr-2 flex-shrink-0 leading-relaxed" style={{ color: colors.primaryDark }}>▸</span>
                            <span className="flex-1">{renderTextWithLinks(item)}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {exp.technologies && exp.technologies.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {exp.technologies.map((tech, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 rounded-md text-xs font-bold border"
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
          )}

          {/* Projects */}
          {content.projects && content.projects.length > 0 && (
            <section className="mb-9">
              <h2
                className="text-xl font-bold text-slate-900 mb-5 pb-2 border-b-[3px]"
                style={{ borderColor: colors.borderColor }}
              >
                Key Projects
              </h2>
              <div className="space-y-6">
                {content.projects.map((project) => (
                  <div key={project.id}>
                    <h3 className="text-lg font-bold text-slate-900 leading-tight">{project.name}</h3>
                    <p className="text-slate-700 text-sm mb-3 mt-1 leading-relaxed">{project.description}</p>
                    {project.highlights && project.highlights.length > 0 && (
                      <ul className="space-y-2 text-sm text-slate-700 mb-3 leading-relaxed">
                        {project.highlights.map((highlight, idx) => (
                          <li key={idx} className="flex items-start leading-relaxed">
                            <span className="mr-2 flex-shrink-0 leading-relaxed" style={{ color: colors.primaryDark }}>▸</span>
                            <span className="flex-1">{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {project.technologies && project.technologies.length > 0 && (
                      <div className="mb-3 flex flex-wrap gap-2">
                        {project.technologies.map((tech, idx) => (
                          <span key={idx} className="bg-slate-100 text-slate-800 px-3 py-1 rounded-md text-xs font-bold border border-slate-200">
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
                          Source Code →
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Education */}
          {content.education && content.education.length > 0 && (
            <section>
              <h2
                className="text-xl font-bold text-slate-900 mb-5 pb-2 border-b-[3px]"
                style={{ borderColor: colors.borderColor }}
              >
                Education
              </h2>
              <div className="space-y-5">
                {content.education.map((edu) => (
                  <div key={edu.id}>
                    <h3 className="text-lg font-bold text-slate-900 leading-tight">
                      {edu.degree}
                      {edu.field && ` in ${edu.field}`}
                    </h3>
                    <div className="flex justify-between items-baseline mt-1">
                      <p className="font-bold" style={{ color: colors.accentText }}>{edu.institution}</p>
                      <p className="text-sm text-slate-600 font-bold whitespace-nowrap ml-4">{edu.startDate} - {edu.endDate}</p>
                    </div>
                    {edu.location && <p className="text-sm text-slate-600 mt-0.5">{edu.location}</p>}
                    {edu.gpa && <p className="text-sm text-slate-700 mt-2 font-normal">GPA: {edu.gpa}</p>}
                    {edu.achievements && edu.achievements.length > 0 && (
                      <ul className="mt-3 space-y-2 text-sm text-slate-700 leading-relaxed">
                        {edu.achievements.map((achievement, idx) => (
                          <li key={idx} className="flex items-start leading-relaxed">
                            <span className="mr-2 flex-shrink-0 leading-relaxed" style={{ color: colors.primaryDark }}>▸</span>
                            <span className="flex-1">{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}


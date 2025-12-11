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

/**
 * Sidebar Pro Template
 *
 * Design Characteristics:
 * - Two-column asymmetric layout
 * - Minimalist design with clean typography
 * - Left sidebar for skills and education
 * - Main column for experience and projects
 * - Modern professional styling
 *
 * Best For: Experienced professionals, creative tech roles, visually appealing resumes
 */
export default function SidebarProTemplate({ content, colorScheme }: TemplateProps) {
  const colors = getColorScheme('sidebarpro', colorScheme);
  const photoConfig = getTemplatePhotoConfig('sidebarpro');

  return (
    <div
      className="max-w-4xl mx-auto bg-white p-0"
      id="resume-content"
    >
      {/* Header */}
      <header className="text-white p-8" style={{ background: `linear-gradient(135deg, ${colors.sidebarBgFrom} 0%, ${colors.sidebarBgTo} 100%)` }}>
        <div className="flex items-center gap-6">
          {/* Profile Photo */}
          <ProfilePhotoDisplay
            photo={content.contact.profilePhoto}
            name={content.contact.name}
            config={photoConfig}
            style={{
              border: '3px solid rgba(255, 255, 255, 0.8)',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
            }}
          />
          <div className="flex-1">
            <h1 className="text-[2.5rem] font-normal tracking-wide mb-1">
              {content.contact.name.split(' ')[0]} <span className="font-bold">{content.contact.name.split(' ').slice(1).join(' ')}</span>
            </h1>
            {content.contact.title && (
              <p className="text-base opacity-90 mb-2 font-medium">{content.contact.title}</p>
            )}
            <div className="flex flex-wrap gap-3 text-sm font-normal">
              {content.contact.email && (
                <a href={`mailto:${content.contact.email}`} className="hover:text-slate-300">
                  {content.contact.email}
                </a>
              )}
              {content.contact.phone && <span>{content.contact.phone}</span>}
              {content.contact.linkedin && (
                <a href={normalizeUrl(content.contact.linkedin)} target="_blank" rel="noopener noreferrer" className="hover:text-slate-300">
                  {formatUrlForDisplay(content.contact.linkedin)}
                </a>
              )}
              {content.contact.github && (
                <a href={normalizeUrl(content.contact.github)} target="_blank" rel="noopener noreferrer" className="hover:text-slate-300">
                  {formatUrlForDisplay(content.contact.github)}
                </a>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Two-column layout */}
      <div className="flex">
        {/* Left Sidebar - 35% */}
        <aside className="w-[35%] p-6 border-r-2" style={{ backgroundColor: colors.badgeBg, borderColor: colors.badgeBorder }}>
          {/* Education */}
          <section className="mb-6">
            <h2 className="text-sm font-bold uppercase tracking-wider mb-3 pb-1 border-b" style={{ color: colors.sectionHeaderText, borderColor: colors.borderColor }}>
              Education
            </h2>
            <div className="space-y-4">
              {content.education.map((edu) => (
                <div key={edu.id} className="text-sm">
                  <div className="font-bold text-slate-900">{edu.institution}</div>
                  <div className="text-slate-700 mt-1">{edu.degree}</div>
                  <div className="text-slate-600 text-xs mt-1">{edu.field}</div>
                  <div className="text-slate-500 text-xs mt-1">
                    {edu.startDate} - {edu.endDate || 'Present'}
                  </div>
                  {edu.gpa && (
                    <div className="text-slate-600 text-xs mt-1">GPA: {edu.gpa}</div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Skills */}
          <section className="mb-6">
            <h2 className="text-sm font-bold uppercase tracking-wider mb-3 pb-1 border-b" style={{ color: colors.sectionHeaderText, borderColor: colors.borderColor }}>
              Skills
            </h2>
            <div className="space-y-3">
              {content.skills.technical && content.skills.technical.length > 0 && (
                <div className="text-sm">
                  <div className="font-bold text-slate-700 mb-1">Languages</div>
                  <div className="text-slate-600 text-xs leading-relaxed">
                    {content.skills.technical.join(' • ')}
                  </div>
                </div>
              )}
              {content.skills.frameworks && content.skills.frameworks.length > 0 && (
                <div className="text-sm">
                  <div className="font-bold text-slate-700 mb-1">Frameworks</div>
                  <div className="text-slate-600 text-xs leading-relaxed">
                    {content.skills.frameworks.join(' • ')}
                  </div>
                </div>
              )}
              {content.skills.tools && content.skills.tools.length > 0 && (
                <div className="text-sm">
                  <div className="font-bold text-slate-700 mb-1">Tools</div>
                  <div className="text-slate-600 text-xs leading-relaxed">
                    {content.skills.tools.join(' • ')}
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Summary */}
          {content.summary && (
            <section className="mb-6">
              <h2 className="text-sm font-bold uppercase tracking-wider mb-3 pb-1 border-b" style={{ color: colors.sectionHeaderText, borderColor: colors.borderColor }}>
                About
              </h2>
              <p className="text-xs text-slate-600 leading-relaxed">
                {content.summary}
              </p>
            </section>
          )}
        </aside>

        {/* Main Content - 65% */}
        <main className="w-[65%] p-6">
          {/* Experience */}
          <section className="mb-6">
            <h2 className="text-sm font-bold uppercase tracking-wider mb-4 pb-1 border-b" style={{ color: colors.sectionHeaderText, borderColor: colors.borderColor }}>
              Experience
            </h2>
            <div className="space-y-5">
              {content.experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-start mb-1">
                    <div>
                      <h3 className="font-bold text-slate-900">{exp.position}</h3>
                      <div className="text-sm text-slate-700 italic">
                        {renderTextWithLinks(exp.company, 'italic')}
                        {exp.location && <> | {exp.location}</>}
                      </div>
                    </div>
                    <div className="text-xs text-slate-500 text-right whitespace-nowrap ml-4">
                      {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                    </div>
                  </div>
                  <ul className="list-none space-y-1 mt-2">
                    {exp.description.map((item, idx) => (
                      <li key={idx} className="text-sm text-slate-700 flex items-start leading-relaxed">
                        <span className="mr-2 flex-shrink-0 leading-relaxed" style={{ color: colors.bulletColor }}>▸</span>
                        <span className="flex-1">{renderTextWithLinks(item)}</span>
                      </li>
                    ))}
                  </ul>
                  {exp.technologies && exp.technologies.length > 0 && (
                    <div className="mt-2 text-xs text-slate-500">
                      <span className="font-bold">Tech:</span> {exp.technologies.join(', ')}
                    </div>
                  )}
                  {(exp.teamSize || exp.companyUrl || exp.appSize || exp.projectUrl) && (
                    <div className="mt-2 text-xs text-slate-600 flex flex-wrap gap-x-3 gap-y-1">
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
                            style={{ color: colors.accentText }}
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
                            style={{ color: colors.accentText }}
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

          {/* Projects */}
          {content.projects && content.projects.length > 0 && (
            <section className="mb-6">
              <h2 className="text-sm font-bold uppercase tracking-wider mb-4 pb-1 border-b" style={{ color: colors.sectionHeaderText, borderColor: colors.borderColor }}>
                Projects
              </h2>
              <div className="space-y-4">
                {content.projects.map((project) => (
                  <div key={project.id}>
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="font-bold text-slate-900">{project.name}</h3>
                      {(project.link || project.github) && (
                        <div className="text-xs flex gap-2">
                          {project.link && (
                            <a href={normalizeUrl(project.link)} target="_blank" rel="noopener noreferrer" style={{ color: colors.accentText }} onMouseEnter={(e) => e.currentTarget.style.color = colors.accentTextHover} onMouseLeave={(e) => e.currentTarget.style.color = colors.accentText}>
                              Demo
                            </a>
                          )}
                          {project.github && (
                            <a href={normalizeUrl(project.github)} target="_blank" rel="noopener noreferrer" style={{ color: colors.accentText }} onMouseEnter={(e) => e.currentTarget.style.color = colors.accentTextHover} onMouseLeave={(e) => e.currentTarget.style.color = colors.accentText}>
                              Code
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                    <p className="text-sm text-slate-700 mb-2">{project.description}</p>
                    {project.highlights && project.highlights.length > 0 && (
                      <ul className="list-none space-y-1">
                        {project.highlights.map((highlight, idx) => (
                          <li key={idx} className="text-sm text-slate-700 flex items-start leading-relaxed">
                            <span className="mr-2 flex-shrink-0 leading-relaxed" style={{ color: colors.bulletColor }}>▸</span>
                            <span className="flex-1">{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {project.technologies && project.technologies.length > 0 && (
                      <div className="mt-2 text-xs text-slate-500">
                        <span className="font-bold">Tech:</span> {project.technologies.join(', ')}
                      </div>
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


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

export default function ProfessionalTemplate({ content, colorScheme }: TemplateProps) {
  // Get the color scheme (defaults to teal if not specified)
  const colors = getColorScheme('professional', colorScheme);
  const photoConfig = getTemplatePhotoConfig('professional');
  
  return (
    <div className="max-w-4xl mx-auto bg-white p-10 shadow-xl" id="resume-content">
      {/* Header */}
      <header className="border-b-[3px] pb-5 mb-8" style={{ borderColor: colors.borderColor }}>
        <div className="flex items-start gap-6">
          {/* Profile Photo */}
          <ProfilePhotoDisplay
            photo={content.contact.profilePhoto}
            name={content.contact.name}
            config={photoConfig}
            style={{
              border: `3px solid ${colors.primary}`,
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
            }}
          />
          <div className="flex-1">
            <h1 className="text-[2.75rem] font-bold text-slate-900 mb-1 tracking-tight leading-tight">
              {content.contact.name}
            </h1>
            {content.contact.title && (
              <p className="text-lg text-slate-600 mb-3 font-medium">{content.contact.title}</p>
            )}
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600">
          {content.contact.email && (
            <a
              href={`mailto:${content.contact.email}`}
              className="transition-colors font-normal"
              style={{ color: 'inherit' }}
              onMouseEnter={(e) => e.currentTarget.style.color = colors.accentTextHover}
              onMouseLeave={(e) => e.currentTarget.style.color = 'inherit'}
            >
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
              className="transition-colors font-normal"
              style={{ color: 'inherit' }}
              onMouseEnter={(e) => e.currentTarget.style.color = colors.accentTextHover}
              onMouseLeave={(e) => e.currentTarget.style.color = 'inherit'}
            >
              {formatUrlForDisplay(content.contact.linkedin)}
            </a>
          )}
          {content.contact.github && (
            <a
              href={normalizeUrl(content.contact.github)}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors font-normal"
              style={{ color: 'inherit' }}
              onMouseEnter={(e) => e.currentTarget.style.color = colors.accentTextHover}
              onMouseLeave={(e) => e.currentTarget.style.color = 'inherit'}
            >
              {formatUrlForDisplay(content.contact.github)}
            </a>
          )}
          {content.contact.website && (
            <a
              href={normalizeUrl(content.contact.website)}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors font-normal"
              style={{ color: 'inherit' }}
              onMouseEnter={(e) => e.currentTarget.style.color = colors.accentTextHover}
              onMouseLeave={(e) => e.currentTarget.style.color = 'inherit'}
            >
              {formatUrlForDisplay(content.contact.website)}
            </a>
          )}
            </div>
          </div>
        </div>
      </header>

      {/* Summary */}
      {content.summary && (
        <section className="mb-8">
          <h2 className="text-xl font-bold text-slate-900 mb-4 uppercase tracking-wider flex items-center">
            <span className="inline-block w-1.5 h-5 mr-3" style={{ backgroundColor: colors.primary }}></span>
            Professional Summary
          </h2>
          <p className="text-slate-700 leading-relaxed text-[15px]">{content.summary}</p>
        </section>
      )}

      {/* Skills */}
      {(content.skills.technical?.length || content.skills.languages?.length || content.skills.frameworks?.length || content.skills.tools?.length) && (
        <section className="mb-8">
          <h2 className="text-xl font-bold text-slate-900 mb-4 uppercase tracking-wider flex items-center">
            <span className="inline-block w-1.5 h-5 mr-3" style={{ backgroundColor: colors.primary }}></span>
            Skills
          </h2>
          <div className="space-y-3">
            {content.skills.technical && content.skills.technical.length > 0 && (
              <div className="flex">
                <span className="font-bold text-slate-800 min-w-[110px]">Technical:</span>
                <span className="text-slate-700 leading-relaxed">{content.skills.technical.join(' • ')}</span>
              </div>
            )}
            {content.skills.languages && content.skills.languages.length > 0 && (
              <div className="flex">
                <span className="font-bold text-slate-800 min-w-[110px]">Languages:</span>
                <span className="text-slate-700 leading-relaxed">{content.skills.languages.join(' • ')}</span>
              </div>
            )}
            {content.skills.frameworks && content.skills.frameworks.length > 0 && (
              <div className="flex">
                <span className="font-bold text-slate-800 min-w-[110px]">Frameworks:</span>
                <span className="text-slate-700 leading-relaxed">{content.skills.frameworks.join(' • ')}</span>
              </div>
            )}
            {content.skills.tools && content.skills.tools.length > 0 && (
              <div className="flex">
                <span className="font-bold text-slate-800 min-w-[110px]">Tools:</span>
                <span className="text-slate-700 leading-relaxed">{content.skills.tools.join(' • ')}</span>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Experience */}
      {content.experience && content.experience.length > 0 && (
        <section className="mb-8">
          <h2 className="text-xl font-bold text-slate-900 mb-4 uppercase tracking-wider flex items-center">
            <span className="inline-block w-1.5 h-5 mr-3" style={{ backgroundColor: colors.primary }}></span>
            Work Experience
          </h2>
          <div className="space-y-6">
            {content.experience.map((exp) => (
              <div key={exp.id} className="relative pl-4 border-l-2 border-slate-200">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 leading-tight">
                      {exp.position}
                    </h3>
                    <p className="font-bold mt-1" style={{ color: colors.accentText }}>{renderTextWithLinks(exp.company, 'font-bold')}</p>
                  </div>
                  <div className="text-right text-sm text-slate-600 ml-4">
                    <p className="font-normal whitespace-nowrap">{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</p>
                    {exp.location && <p className="mt-0.5">{exp.location}</p>}
                  </div>
                </div>
                {exp.description && exp.description.length > 0 && (
                  <ul className="space-y-1.5 text-slate-700 leading-relaxed mt-3">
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
                  <p className="text-sm text-slate-600 mt-3">
                    <span className="font-bold">Technologies:</span> {exp.technologies.join(' • ')}
                  </p>
                )}
                {(exp.teamSize || exp.companyUrl || exp.appSize || exp.projectUrl) && (
                  <div className="mt-2 text-sm text-slate-600 flex flex-wrap gap-x-3 gap-y-1">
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
        <section className="mb-8">
          <h2 className="text-xl font-bold text-slate-900 mb-4 uppercase tracking-wider flex items-center">
            <span className="inline-block w-1.5 h-5 mr-3" style={{ backgroundColor: colors.primary }}></span>
            Education
          </h2>
          <div className="space-y-4">
            {content.education.map((edu) => (
              <div key={edu.id} className="relative pl-4 border-l-2 border-slate-200">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 leading-tight">
                      {edu.degree}
                      {edu.field && ` in ${edu.field}`}
                    </h3>
                    <p className="text-slate-700 font-normal mt-1">{edu.institution}</p>
                  </div>
                  <div className="text-right text-sm text-slate-600 ml-4">
                    <p className="font-normal whitespace-nowrap">{edu.startDate} - {edu.endDate}</p>
                    {edu.location && <p className="mt-0.5">{edu.location}</p>}
                  </div>
                </div>
                {edu.gpa && (
                  <p className="text-sm text-slate-600 mt-2 font-normal">GPA: {edu.gpa}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {content.projects && content.projects.length > 0 && (
        <section className="mb-8">
          <h2 className="text-xl font-bold text-slate-900 mb-4 uppercase tracking-wider flex items-center">
            <span className="inline-block w-1.5 h-5 mr-3" style={{ backgroundColor: colors.primary }}></span>
            Projects
          </h2>
          <div className="space-y-5">
            {content.projects.map((project) => (
              <div key={project.id} className="relative pl-4 border-l-2 border-slate-200">
                <h3 className="text-lg font-bold text-slate-900 leading-tight">
                  {project.name}
                  {project.link && (
                    <a
                      href={normalizeUrl(project.link)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm ml-3 font-normal transition-colors"
                      style={{ color: colors.accentText }}
                      onMouseEnter={(e) => e.currentTarget.style.color = colors.accentTextHover}
                      onMouseLeave={(e) => e.currentTarget.style.color = colors.accentText}
                    >
                      [View]
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={normalizeUrl(project.github)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm ml-2 font-normal transition-colors"
                      style={{ color: colors.accentText }}
                      onMouseEnter={(e) => e.currentTarget.style.color = colors.accentTextHover}
                      onMouseLeave={(e) => e.currentTarget.style.color = colors.accentText}
                    >
                      [Code]
                    </a>
                  )}
                </h3>
                <p className="text-slate-700 leading-relaxed mt-2">{project.description}</p>
                {project.technologies && project.technologies.length > 0 && (
                  <p className="text-sm text-slate-600 mt-2">
                    <span className="font-bold">Technologies:</span> {project.technologies.join(' • ')}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}


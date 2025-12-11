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

export default function ConsultingTemplate({ content, colorScheme }: TemplateProps) {
  // Get the color scheme (defaults to charcoal if not specified)
  const colors = getColorScheme('consulting', colorScheme);
  const photoConfig = getTemplatePhotoConfig('consulting');
  
  return (
    <div className="max-w-4xl mx-auto bg-white p-11 shadow-2xl" id="resume-content">
      {/* Consulting-style Header - Clean and Sophisticated */}
      <header className="mb-8">
        <div className="flex items-start justify-between gap-6">
          <div className="flex-1">
            <h1 className="text-[2.75rem] font-bold mb-1 tracking-tight leading-tight" style={{ color: colors.primary }}>
              {content.contact.name}
            </h1>
            {content.contact.title && (
              <p className="text-lg text-slate-600 mb-2 font-medium">{content.contact.title}</p>
            )}
          </div>
          {/* Profile Photo */}
          <ProfilePhotoDisplay
            photo={content.contact.profilePhoto}
            name={content.contact.name}
            config={photoConfig}
            showPlaceholder={true}
            placeholderPrimaryColor={colors.primary}
            placeholderSecondaryColor={colors.primaryDark || colors.primary}
            style={{
              border: `2px solid ${colors.primary}`,
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
            }}
          />
        </div>

        <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-slate-700 border-t-2 pt-3" style={{ borderColor: colors.primary }}>
          {content.contact.email && (
            <a
              href={`mailto:${content.contact.email}`}
              className="font-normal transition-colors"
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
              className="font-normal transition-colors"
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
              className="font-normal transition-colors"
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
              className="font-normal transition-colors"
              style={{ color: 'inherit' }}
              onMouseEnter={(e) => e.currentTarget.style.color = colors.accentTextHover}
              onMouseLeave={(e) => e.currentTarget.style.color = 'inherit'}
            >
              {formatUrlForDisplay(content.contact.website)}
            </a>
          )}
        </div>
      </header>

      {/* Professional Profile */}
      {content.summary && (
        <section className="mb-8 p-6 border-l-4" style={{ backgroundColor: colors.badgeBg, borderColor: colors.primary }}>
          <h2 className="text-base font-bold mb-3 uppercase tracking-wider" style={{ color: colors.primary }}>
            Professional Profile
          </h2>
          <p className="text-slate-800 leading-relaxed">{content.summary}</p>
        </section>
      )}

      {/* Core Skills */}
      {(content.skills.technical?.length || content.skills.languages?.length || content.skills.frameworks?.length || content.skills.tools?.length) && (
        <section className="mb-8">
          <h2 className="text-base font-bold mb-4 uppercase tracking-wider border-b-2 pb-2" style={{ color: colors.primary, borderColor: colors.primary }}>
            Core Skills
          </h2>
          <div className="grid grid-cols-2 gap-4">
            {content.skills.technical && content.skills.technical.length > 0 && (
              <div>
                <h3 className="font-bold text-sm mb-2" style={{ color: colors.primary }}>Technical</h3>
                <div className="flex flex-wrap gap-2">
                  {content.skills.technical.map((skill, idx) => (
                    <span key={idx} className="px-3 py-1 text-xs font-bold border" style={{ backgroundColor: colors.badgeBg, color: colors.badgeText, borderColor: colors.badgeBorder }}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {content.skills.languages && content.skills.languages.length > 0 && (
              <div>
                <h3 className="font-bold text-sm mb-2" style={{ color: colors.primary }}>Languages</h3>
                <div className="flex flex-wrap gap-2">
                  {content.skills.languages.map((skill, idx) => (
                    <span key={idx} className="px-3 py-1 text-xs font-bold border" style={{ backgroundColor: colors.badgeBg, color: colors.badgeText, borderColor: colors.badgeBorder }}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {content.skills.frameworks && content.skills.frameworks.length > 0 && (
              <div>
                <h3 className="font-bold text-sm mb-2" style={{ color: colors.primary }}>Frameworks</h3>
                <div className="flex flex-wrap gap-2">
                  {content.skills.frameworks.map((skill, idx) => (
                    <span key={idx} className="px-3 py-1 text-xs font-bold border" style={{ backgroundColor: colors.badgeBg, color: colors.badgeText, borderColor: colors.badgeBorder }}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {content.skills.tools && content.skills.tools.length > 0 && (
              <div>
                <h3 className="font-bold text-sm mb-2" style={{ color: colors.primary }}>Tools</h3>
                <div className="flex flex-wrap gap-2">
                  {content.skills.tools.map((skill, idx) => (
                    <span key={idx} className="px-3 py-1 text-xs font-bold border" style={{ backgroundColor: colors.badgeBg, color: colors.badgeText, borderColor: colors.badgeBorder }}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Professional Experience */}
      {content.experience && content.experience.length > 0 && (
        <section className="mb-8">
          <h2 className="text-base font-bold mb-5 uppercase tracking-wider border-b-2 pb-2" style={{ color: colors.primary, borderColor: colors.primary }}>
            Professional Experience
          </h2>
          <div className="space-y-6">
            {content.experience.map((exp) => (
              <div key={exp.id} className="border-l-4 pl-5" style={{ borderColor: colors.primaryLight }}>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-base font-bold" style={{ color: colors.primary }}>{exp.position}</h3>
                    <p className="text-slate-800 font-bold">{renderTextWithLinks(exp.company, 'font-bold')}</p>
                  </div>
                  <div className="text-right text-sm text-slate-700 font-bold ml-4">
                    <p className="whitespace-nowrap">
                      {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                    </p>
                    {exp.location && <p className="mt-0.5 text-xs">{exp.location}</p>}
                  </div>
                </div>
                {exp.description && exp.description.length > 0 && (
                  <ul className="space-y-2 text-sm text-slate-700 leading-relaxed">
                    {exp.description.map((item, i) => (
                      <li key={i} className="flex items-start leading-relaxed">
                        <span className="mr-3 flex-shrink-0 font-bold leading-relaxed" style={{ color: colors.bulletColor }}>▪</span>
                        <span className="flex-1">{renderTextWithLinks(item)}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {exp.technologies && exp.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {exp.technologies.map((tech, i) => (
                      <span key={i} className="px-2 py-1 text-xs font-bold border" style={{ backgroundColor: colors.badgeBg, color: colors.badgeText, borderColor: colors.badgeBorder }}>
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

      {/* Key Projects & Achievements */}
      {content.projects && content.projects.length > 0 && (
        <section className="mb-8">
          <h2 className="text-base font-bold mb-5 uppercase tracking-wider border-b-2 pb-2" style={{ color: colors.primary, borderColor: colors.primary }}>
            Key Projects & Achievements
          </h2>
          <div className="space-y-5">
            {content.projects.map((project) => (
              <div key={project.id} className="p-5 border-l-4" style={{ backgroundColor: colors.badgeBg, borderColor: colors.primary }}>
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-base font-bold" style={{ color: colors.primary }}>{project.name}</h3>
                  <div className="flex gap-3 text-xs font-bold ml-4">
                    {project.link && (
                      <a
                        href={normalizeUrl(project.link)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline transition-colors"
                        style={{ color: colors.accentText }}
                        onMouseEnter={(e) => e.currentTarget.style.color = colors.accentTextHover}
                        onMouseLeave={(e) => e.currentTarget.style.color = colors.accentText}
                      >
                        Demo
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={normalizeUrl(project.github)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline transition-colors"
                        style={{ color: colors.accentText }}
                        onMouseEnter={(e) => e.currentTarget.style.color = colors.accentTextHover}
                        onMouseLeave={(e) => e.currentTarget.style.color = colors.accentText}
                      >
                        Code
                      </a>
                    )}
                  </div>
                </div>
                <p className="text-slate-700 text-sm mb-3 leading-relaxed font-normal">{project.description}</p>
                {project.highlights && project.highlights.length > 0 && (
                  <ul className="space-y-2 text-sm text-slate-700 leading-relaxed">
                    {project.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start leading-relaxed">
                        <span className="mr-3 flex-shrink-0 font-bold leading-relaxed" style={{ color: colors.bulletColor }}>▪</span>
                        <span className="flex-1">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {project.technologies && project.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {project.technologies.map((tech, idx) => (
                      <span key={idx} className="bg-white text-slate-700 px-2 py-1 text-xs font-bold border" style={{ borderColor: colors.badgeBorder }}>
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

      {/* Education & Credentials */}
      {content.education && content.education.length > 0 && (
        <section>
          <h2 className="text-base font-bold mb-5 uppercase tracking-wider border-b-2 pb-2" style={{ color: colors.primary, borderColor: colors.primary }}>
            Education & Credentials
          </h2>
          <div className="space-y-4">
            {content.education.map((edu) => (
              <div key={edu.id} className="border-l-4 pl-5" style={{ borderColor: colors.primaryLight }}>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-base font-bold" style={{ color: colors.primary }}>
                      {edu.degree}{edu.field && ` in ${edu.field}`}
                    </h3>
                    <p className="text-slate-800 font-bold">{edu.institution}</p>
                  </div>
                  <div className="text-right text-sm text-slate-700 font-bold ml-4">
                    <p className="whitespace-nowrap">
                      {edu.startDate} – {edu.endDate}
                    </p>
                    {edu.location && <p className="mt-0.5 text-xs">{edu.location}</p>}
                  </div>
                </div>
                {edu.gpa && <p className="text-slate-700 text-sm mt-1 font-bold">GPA: {edu.gpa}</p>}
                {edu.achievements && edu.achievements.length > 0 && (
                  <ul className="mt-2 space-y-1.5 text-sm text-slate-700 leading-relaxed">
                    {edu.achievements.map((achievement, idx) => (
                      <li key={idx} className="flex items-start leading-relaxed">
                        <span className="mr-3 flex-shrink-0 font-bold leading-relaxed" style={{ color: colors.bulletColor }}>▪</span>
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
    </div>
  );
}


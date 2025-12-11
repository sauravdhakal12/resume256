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

export default function CorporateTemplate({ content, colorScheme }: TemplateProps) {
  // Get the color scheme (defaults to charcoal if not specified)
  const colors = getColorScheme('corporate', colorScheme);
  const photoConfig = getTemplatePhotoConfig('corporate');
  
  return (
    <div className="max-w-4xl mx-auto bg-white p-12 shadow-2xl" id="resume-content">
      {/* Corporate Header - Conservative and Professional */}
      <header className="pb-6 mb-8 border-b-4" style={{ borderColor: colors.primary }}>
        <div className="flex items-start gap-6">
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
          <div className="flex-1">
            <h1 className="text-[2.5rem] font-bold mb-1 tracking-tight leading-tight" style={{ fontFamily: 'serif', color: colors.sectionHeaderText }}>
              {content.contact.name}
            </h1>
            {content.contact.title && (
              <p className="text-lg text-slate-600 mb-3 font-medium" style={{ fontFamily: 'serif' }}>{content.contact.title}</p>
            )}

            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-700">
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
          </div>
        </div>
      </header>

      {/* Professional Summary */}
      {content.summary && (
        <section className="mb-8">
          <h2 className="text-lg font-bold mb-4 uppercase tracking-wider border-b-2 pb-2" style={{ fontFamily: 'serif', color: colors.sectionHeaderText, borderColor: colors.borderColor }}>
            Executive Summary
          </h2>
          <p className="text-slate-800 leading-relaxed">{content.summary}</p>
        </section>
      )}

      {/* Core Competencies */}
      {(content.skills.technical?.length || content.skills.languages?.length || content.skills.frameworks?.length || content.skills.tools?.length) && (
        <section className="mb-8">
          <h2 className="text-lg font-bold mb-4 uppercase tracking-wider border-b-2 pb-2" style={{ fontFamily: 'serif', color: colors.sectionHeaderText, borderColor: colors.borderColor }}>
            Core Competencies
          </h2>
          <div className="space-y-4">
            {content.skills.technical && content.skills.technical.length > 0 && (
              <div>
                <h3 className="font-bold text-sm mb-2" style={{ color: colors.accentText }}>Technical Expertise</h3>
                <p className="text-slate-700 leading-relaxed">{content.skills.technical.join(' • ')}</p>
              </div>
            )}
            {content.skills.languages && content.skills.languages.length > 0 && (
              <div>
                <h3 className="font-bold text-sm mb-2" style={{ color: colors.accentText }}>Programming Languages</h3>
                <p className="text-slate-700 leading-relaxed">{content.skills.languages.join(' • ')}</p>
              </div>
            )}
            {content.skills.frameworks && content.skills.frameworks.length > 0 && (
              <div>
                <h3 className="font-bold text-sm mb-2" style={{ color: colors.accentText }}>Frameworks & Technologies</h3>
                <p className="text-slate-700 leading-relaxed">{content.skills.frameworks.join(' • ')}</p>
              </div>
            )}
            {content.skills.tools && content.skills.tools.length > 0 && (
              <div>
                <h3 className="font-bold text-sm mb-2" style={{ color: colors.accentText }}>Tools & Platforms</h3>
                <p className="text-slate-700 leading-relaxed">{content.skills.tools.join(' • ')}</p>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Professional Experience */}
      {content.experience && content.experience.length > 0 && (
        <section className="mb-8">
          <h2 className="text-lg font-bold mb-5 uppercase tracking-wider border-b-2 pb-2" style={{ fontFamily: 'serif', color: colors.sectionHeaderText, borderColor: colors.borderColor }}>
            Professional Experience
          </h2>
          <div className="space-y-6">
            {content.experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-base font-bold" style={{ fontFamily: 'serif', color: colors.accentText }}>{exp.position}</h3>
                    <p className="text-slate-800 font-bold">{renderTextWithLinks(exp.company, 'font-bold')}</p>
                  </div>
                  <div className="text-right text-sm text-slate-700 font-normal ml-4">
                    <p className="whitespace-nowrap">
                      {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                    </p>
                    {exp.location && <p className="mt-0.5">{exp.location}</p>}
                  </div>
                </div>
                {exp.description && exp.description.length > 0 && (
                  <ul className="space-y-1.5 text-sm text-slate-700 leading-relaxed ml-4">
                    {exp.description.map((item, i) => (
                      <li key={i} className="flex items-start leading-relaxed">
                        <span className="mr-3 leading-relaxed" style={{ color: colors.bulletColor }}>•</span>
                        <span className="flex-1">{renderTextWithLinks(item)}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {exp.technologies && exp.technologies.length > 0 && (
                  <p className="text-xs text-slate-600 mt-2 ml-4">
                    <span className="font-bold">Technologies:</span> {exp.technologies.join(', ')}
                  </p>
                )}
                {(exp.teamSize || exp.companyUrl || exp.appSize || exp.projectUrl) && (
                  <div className="mt-2 text-xs text-slate-600 ml-4 flex flex-wrap gap-x-3 gap-y-1">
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
      )}

      {/* Key Projects */}
      {content.projects && content.projects.length > 0 && (
        <section className="mb-8">
          <h2 className="text-lg font-bold mb-5 uppercase tracking-wider border-b-2 pb-2" style={{ fontFamily: 'serif', color: colors.sectionHeaderText, borderColor: colors.borderColor }}>
            Key Projects
          </h2>
          <div className="space-y-5">
            {content.projects.map((project) => (
              <div key={project.id}>
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-base font-bold" style={{ fontFamily: 'serif', color: colors.accentText }}>{project.name}</h3>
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
                        View Demo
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
                        View Code
                      </a>
                    )}
                  </div>
                </div>
                <p className="text-slate-700 text-sm mb-2 leading-relaxed">{project.description}</p>
                {project.highlights && project.highlights.length > 0 && (
                  <ul className="space-y-1.5 text-sm text-slate-700 leading-relaxed ml-4">
                    {project.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start leading-relaxed">
                        <span className="mr-3 leading-relaxed" style={{ color: colors.bulletColor }}>•</span>
                        <span className="flex-1">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {project.technologies && project.technologies.length > 0 && (
                  <p className="text-xs text-slate-600 mt-2 ml-4">
                    <span className="font-bold">Technologies:</span> {project.technologies.join(', ')}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {content.education && content.education.length > 0 && (
        <section>
          <h2 className="text-lg font-bold mb-5 uppercase tracking-wider border-b-2 pb-2" style={{ fontFamily: 'serif', color: colors.sectionHeaderText, borderColor: colors.borderColor }}>
            Education
          </h2>
          <div className="space-y-4">
            {content.education.map((edu) => (
              <div key={edu.id}>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-base font-bold" style={{ fontFamily: 'serif', color: colors.accentText }}>
                      {edu.degree}{edu.field && ` in ${edu.field}`}
                    </h3>
                    <p className="text-slate-800 font-bold">{edu.institution}</p>
                  </div>
                  <div className="text-right text-sm text-slate-700 font-normal ml-4">
                    <p className="whitespace-nowrap">
                      {edu.startDate} – {edu.endDate}
                    </p>
                    {edu.location && <p className="mt-0.5">{edu.location}</p>}
                  </div>
                </div>
                {edu.gpa && <p className="text-slate-700 text-sm mt-1">GPA: {edu.gpa}</p>}
                {edu.achievements && edu.achievements.length > 0 && (
                  <ul className="mt-2 space-y-1 text-sm text-slate-700 leading-relaxed ml-4">
                    {edu.achievements.map((achievement, idx) => (
                      <li key={idx} className="flex items-start leading-relaxed">
                        <span className="mr-3 leading-relaxed" style={{ color: colors.bulletColor }}>•</span>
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


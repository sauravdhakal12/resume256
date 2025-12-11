import { ResumeContent } from '@/lib/types';
import { renderTextWithLinks } from '@/lib/utils/linkify';
import { formatUrlForDisplay, normalizeUrl } from '@/lib/utils/format-url';
import { getColorScheme } from '@/lib/resume-colors';

interface TemplateProps {
  content: ResumeContent;
  colorScheme?: string | null;
}

export default function AcademicTemplate({ content, colorScheme }: TemplateProps) {
  // Get the color scheme (defaults to navy if not specified)
  const colors = getColorScheme('academic', colorScheme);

  return (
    <div className="max-w-4xl mx-auto bg-white p-12 shadow-2xl" id="resume-content">
      {/* Academic Header - Traditional and Formal */}
      <header className="text-center pb-6 mb-8 border-b-2" style={{ borderColor: colors.borderColor }}>
        <h1 className="text-[2.5rem] font-bold text-slate-900 mb-1 tracking-tight leading-tight" style={{ fontFamily: 'serif' }}>
          {content.contact.name}
        </h1>
        {content.contact.title && (
          <p className="text-lg text-slate-600 mb-2 font-medium" style={{ fontFamily: 'serif' }}>{content.contact.title}</p>
        )}
        
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-sm text-slate-700" style={{ fontFamily: 'serif' }}>
          {content.contact.email && (
            <a
              href={`mailto:${content.contact.email}`}
              className="transition-colors"
              style={{ color: colors.accentText }}
              onMouseEnter={(e) => e.currentTarget.style.color = colors.accentTextHover}
              onMouseLeave={(e) => e.currentTarget.style.color = colors.accentText}
            >
              {content.contact.email}
            </a>
          )}
          {content.contact.phone && <span>•</span>}
          {content.contact.phone && <span>{content.contact.phone}</span>}
          {content.contact.location && <span>•</span>}
          {content.contact.location && <span>{content.contact.location}</span>}
        </div>

        <div className="flex justify-center gap-x-4 gap-y-2 mt-1 text-sm" style={{ fontFamily: 'serif' }}>
          {content.contact.linkedin && (
            <a
              href={normalizeUrl(content.contact.linkedin)}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors"
              style={{ color: colors.accentText }}
              onMouseEnter={(e) => e.currentTarget.style.color = colors.accentTextHover}
              onMouseLeave={(e) => e.currentTarget.style.color = colors.accentText}
            >
              {formatUrlForDisplay(content.contact.linkedin)}
            </a>
          )}
          {content.contact.github && (
            <a
              href={normalizeUrl(content.contact.github)}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors"
              style={{ color: colors.accentText }}
              onMouseEnter={(e) => e.currentTarget.style.color = colors.accentTextHover}
              onMouseLeave={(e) => e.currentTarget.style.color = colors.accentText}
            >
              {formatUrlForDisplay(content.contact.github)}
            </a>
          )}
          {content.contact.website && (
            <a
              href={normalizeUrl(content.contact.website)}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors"
              style={{ color: colors.accentText }}
              onMouseEnter={(e) => e.currentTarget.style.color = colors.accentTextHover}
              onMouseLeave={(e) => e.currentTarget.style.color = colors.accentText}
            >
              {formatUrlForDisplay(content.contact.website)}
            </a>
          )}
        </div>
      </header>

      {/* Research Interests / Summary */}
      {content.summary && (
        <section className="mb-8">
          <h2 className="text-lg font-bold text-slate-900 mb-3 text-center uppercase tracking-wider" style={{ fontFamily: 'serif' }}>
            Research Interests
          </h2>
          <p className="text-slate-800 leading-relaxed text-justify" style={{ fontFamily: 'serif' }}>{content.summary}</p>
        </section>
      )}

      {/* Education - Primary section for academic CVs */}
      {content.education && content.education.length > 0 && (
        <section className="mb-8">
          <h2 className="text-lg font-bold text-slate-900 mb-5 text-center uppercase tracking-wider pb-2 border-b" style={{ fontFamily: 'serif', borderColor: colors.primary }}>
            Education
          </h2>
          <div className="space-y-5">
            {content.education.map((edu) => (
              <div key={edu.id}>
                <div className="flex justify-between items-start mb-1">
                  <div>
                    <h3 className="text-base font-bold text-slate-900" style={{ fontFamily: 'serif' }}>
                      {edu.degree}{edu.field && ` in ${edu.field}`}
                    </h3>
                    <p className="text-slate-800 italic" style={{ fontFamily: 'serif' }}>{edu.institution}</p>
                  </div>
                  <div className="text-right text-sm text-slate-700 ml-4" style={{ fontFamily: 'serif' }}>
                    <p className="whitespace-nowrap">
                      {edu.startDate} – {edu.endDate}
                    </p>
                    {edu.location && <p className="mt-0.5 italic">{edu.location}</p>}
                  </div>
                </div>
                {edu.gpa && <p className="text-slate-700 text-sm" style={{ fontFamily: 'serif' }}>GPA: {edu.gpa}</p>}
                {edu.achievements && edu.achievements.length > 0 && (
                  <ul className="mt-2 space-y-1 text-sm text-slate-700 leading-relaxed ml-6" style={{ fontFamily: 'serif' }}>
                    {edu.achievements.map((achievement, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="mr-2 flex-shrink-0 leading-relaxed text-slate-500">•</span>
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

      {/* Professional Experience / Academic Positions */}
      {content.experience && content.experience.length > 0 && (
        <section className="mb-8">
          <h2 className="text-lg font-bold text-slate-900 mb-5 text-center uppercase tracking-wider pb-2 border-b" style={{ fontFamily: 'serif', borderColor: colors.primary }}>
            Academic & Professional Experience
          </h2>
          <div className="space-y-5">
            {content.experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-base font-bold text-slate-900" style={{ fontFamily: 'serif' }}>{exp.position}</h3>
                    <p className="text-slate-800 italic" style={{ fontFamily: 'serif' }}>{renderTextWithLinks(exp.company, 'italic')}</p>
                  </div>
                  <div className="text-right text-sm text-slate-700 ml-4" style={{ fontFamily: 'serif' }}>
                    <p className="whitespace-nowrap">
                      {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                    </p>
                    {exp.location && <p className="mt-0.5 italic">{exp.location}</p>}
                  </div>
                </div>
                {exp.description && exp.description.length > 0 && (
                  <ul className="space-y-1.5 text-sm text-slate-700 leading-relaxed ml-6" style={{ fontFamily: 'serif' }}>
                    {exp.description.map((item, i) => (
                      <li key={i} className="flex items-start">
                        <span className="mr-2 flex-shrink-0 leading-relaxed text-slate-500">•</span>
                        <span className="flex-1">{renderTextWithLinks(item)}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {exp.technologies && exp.technologies.length > 0 && (
                  <p className="text-xs text-slate-600 mt-2 italic" style={{ fontFamily: 'serif' }}>
                    <span className="font-bold">Technologies:</span> {exp.technologies.join(', ')}
                  </p>
                )}
                {(exp.teamSize || exp.companyUrl || exp.appSize || exp.projectUrl) && (
                  <div className="mt-2 text-xs text-slate-600 flex flex-wrap gap-x-3 gap-y-1" style={{ fontFamily: 'serif' }}>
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

      {/* Research Projects / Publications */}
      {content.projects && content.projects.length > 0 && (
        <section className="mb-8">
          <h2 className="text-lg font-bold text-slate-900 mb-5 text-center uppercase tracking-wider pb-2 border-b" style={{ fontFamily: 'serif', borderColor: colors.primary }}>
            Research Projects
          </h2>
          <div className="space-y-5">
            {content.projects.map((project) => (
              <div key={project.id}>
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-base font-bold text-slate-900" style={{ fontFamily: 'serif' }}>{project.name}</h3>
                  <div className="flex gap-3 text-xs ml-4" style={{ fontFamily: 'serif' }}>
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
                        View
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
                        Repository
                      </a>
                    )}
                  </div>
                </div>
                <p className="text-slate-700 text-sm mb-2 leading-relaxed text-justify" style={{ fontFamily: 'serif' }}>{project.description}</p>
                {project.highlights && project.highlights.length > 0 && (
                  <ul className="space-y-1.5 text-sm text-slate-700 leading-relaxed ml-6" style={{ fontFamily: 'serif' }}>
                    {project.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="mr-2 flex-shrink-0 leading-relaxed text-slate-500">•</span>
                        <span className="flex-1">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {project.technologies && project.technologies.length > 0 && (
                  <p className="text-xs text-slate-600 mt-2 italic" style={{ fontFamily: 'serif' }}>
                    <span className="font-bold">Methods & Tools:</span> {project.technologies.join(', ')}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Technical Skills */}
      {(content.skills.technical?.length || content.skills.languages?.length || content.skills.frameworks?.length || content.skills.tools?.length) && (
        <section>
          <h2 className="text-lg font-bold text-slate-900 mb-5 text-center uppercase tracking-wider pb-2 border-b" style={{ fontFamily: 'serif', borderColor: colors.primary }}>
            Technical Skills
          </h2>
          <div className="space-y-3" style={{ fontFamily: 'serif' }}>
            {content.skills.technical && content.skills.technical.length > 0 && (
              <div>
                <span className="font-bold text-slate-900 text-sm">Technical Expertise: </span>
                <span className="text-slate-700 text-sm">{content.skills.technical.join(', ')}</span>
              </div>
            )}
            {content.skills.languages && content.skills.languages.length > 0 && (
              <div>
                <span className="font-bold text-slate-900 text-sm">Programming Languages: </span>
                <span className="text-slate-700 text-sm">{content.skills.languages.join(', ')}</span>
              </div>
            )}
            {content.skills.frameworks && content.skills.frameworks.length > 0 && (
              <div>
                <span className="font-bold text-slate-900 text-sm">Frameworks & Libraries: </span>
                <span className="text-slate-700 text-sm">{content.skills.frameworks.join(', ')}</span>
              </div>
            )}
            {content.skills.tools && content.skills.tools.length > 0 && (
              <div>
                <span className="font-bold text-slate-900 text-sm">Tools & Platforms: </span>
                <span className="text-slate-700 text-sm">{content.skills.tools.join(', ')}</span>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}


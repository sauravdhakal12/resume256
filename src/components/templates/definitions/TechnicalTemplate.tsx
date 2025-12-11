import { ResumeContent } from '@/lib/types';
import { formatUrlForDisplay, normalizeUrl } from '@/lib/utils/format-url';
import { renderTextWithLinks } from '@/lib/utils/linkify';
import { getColorScheme } from '@/lib/resume-colors';

interface TemplateProps {
  content: ResumeContent;
  colorScheme?: string | null;
}

export default function TechnicalTemplate({ content, colorScheme }: TemplateProps) {
  // Get the color scheme (defaults to matrix if not specified)
  const colors = getColorScheme('technical', colorScheme);

  return (
    <div className="max-w-4xl mx-auto bg-slate-950 text-slate-100 p-10 shadow-2xl font-mono" id="resume-content">
      {/* Terminal-style header */}
      <header className="bg-slate-900 border-2 rounded-xl p-7 mb-8"
        style={{
          borderColor: colors.headerGradientStart || colors.primary,
          boxShadow: '0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)',
          filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.08))',
          WebkitPrintColorAdjust: 'exact',
          backgroundClip: 'padding-box'
        }}>
        <div className="flex items-center gap-2.5 mb-5">
          <div className="w-3.5 h-3.5 rounded-full bg-red-500"></div>
          <div className="w-3.5 h-3.5 rounded-full bg-yellow-500"></div>
          <div className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: colors.headerGradientStart || colors.primary }}></div>
          <span className="ml-2 text-xs text-slate-500 font-bold">~/resume.sh</span>
        </div>
        <div className="space-y-3">
          <div className="font-bold" style={{ color: colors.primaryLight }}>
            <span className="text-slate-500">$</span> whoami
          </div>
          <h1 className="text-[2rem] font-bold text-white ml-4 tracking-tight">{content.contact.name}</h1>
          {content.contact.title && (
            <div className="text-sm ml-4" style={{ color: colors.accent1 }}>
              <span className="font-bold" style={{ color: colors.primaryLight }}>title:</span> {content.contact.title}
            </div>
          )}
          <div className="text-sm text-slate-300 ml-4 space-y-2 leading-relaxed">
            {content.contact.email && (
              <div>
                <span className="font-bold" style={{ color: colors.primaryLight }}>email:</span>{' '}
                <a href={`mailto:${content.contact.email}`} className="hover:opacity-80 transition-colors" style={{ color: colors.accent1 }}>
                  {content.contact.email}
                </a>
              </div>
            )}
            {content.contact.phone && (
              <div>
                <span className="font-bold" style={{ color: colors.primaryLight }}>phone:</span> {content.contact.phone}
              </div>
            )}
            {content.contact.location && (
              <div>
                <span className="font-bold" style={{ color: colors.primaryLight }}>location:</span> {content.contact.location}
              </div>
            )}
            {content.contact.github && (
              <div>
                <span className="font-bold" style={{ color: colors.primaryLight }}>github:</span>{' '}
                <a href={normalizeUrl(content.contact.github)} target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-colors" style={{ color: colors.accent1 }}>
                  {formatUrlForDisplay(content.contact.github)}
                </a>
              </div>
            )}
            {content.contact.linkedin && (
              <div>
                <span className="font-bold" style={{ color: colors.primaryLight }}>linkedin:</span>{' '}
                <a href={normalizeUrl(content.contact.linkedin)} target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-colors" style={{ color: colors.accent1 }}>
                  {formatUrlForDisplay(content.contact.linkedin)}
                </a>
              </div>
            )}
            {content.contact.website && (
              <div>
                <span className="font-bold" style={{ color: colors.primaryLight }}>website:</span>{' '}
                <a href={normalizeUrl(content.contact.website)} target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-colors" style={{ color: colors.accent1 }}>
                  {formatUrlForDisplay(content.contact.website)}
                </a>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Summary */}
      {content.summary && (
        <section className="bg-slate-900 border-2 rounded-xl p-7 mb-8 shadow-lg" style={{ borderColor: colors.accent1 }}>
          <div className="mb-3 font-bold" style={{ color: colors.accent1Dark || colors.accent1 }}>
            <span className="text-slate-500">$</span> cat about.txt
          </div>
          <p className="text-slate-200 leading-relaxed ml-4">{content.summary}</p>
        </section>
      )}

      {/* Skills - Tech focused */}
      {(content.skills.technical?.length || content.skills.languages?.length || content.skills.frameworks?.length || content.skills.tools?.length) && (
        <section className="bg-slate-900 border-2 rounded-xl p-7 mb-8 shadow-lg" style={{ borderColor: colors.accent2 }}>
          <div className="mb-5 font-bold" style={{ color: colors.accent2Dark || colors.accent2 }}>
            <span className="text-slate-500">$</span> ls -la ./skills/
          </div>
          <div className="ml-4 space-y-4 text-sm">
            {content.skills.technical && content.skills.technical.length > 0 && (
              <div>
                <div className="mb-2 font-bold" style={{ color: colors.primaryLighter }}>drwxr-xr-x technical/</div>
                <div className="ml-4 flex flex-wrap gap-2.5">
                  {content.skills.technical.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3.5 py-1.5 rounded-lg border-2 font-normal shadow-sm"
                      style={{
                        backgroundColor: colors.skillBadge1Bg,
                        color: colors.skillBadge1Text,
                        borderColor: colors.skillBadge1Border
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
                <div className="mb-2 font-bold" style={{ color: colors.primaryLighter }}>drwxr-xr-x languages/</div>
                <div className="ml-4 flex flex-wrap gap-2.5">
                  {content.skills.languages.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3.5 py-1.5 rounded-lg border-2 font-normal shadow-sm"
                      style={{
                        backgroundColor: colors.skillBadge2Bg,
                        color: colors.skillBadge2Text,
                        borderColor: colors.skillBadge2Border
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
                <div className="mb-2 font-bold" style={{ color: colors.primaryLighter }}>drwxr-xr-x frameworks/</div>
                <div className="ml-4 flex flex-wrap gap-2.5">
                  {content.skills.frameworks.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3.5 py-1.5 rounded-lg border-2 font-normal shadow-sm"
                      style={{
                        backgroundColor: colors.skillBadge3Bg,
                        color: colors.skillBadge3Text,
                        borderColor: colors.skillBadge3Border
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
                <div className="mb-2 font-bold" style={{ color: colors.primaryLighter }}>drwxr-xr-x tools/</div>
                <div className="ml-4 flex flex-wrap gap-2.5">
                  {content.skills.tools.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3.5 py-1.5 rounded-lg border-2 font-normal shadow-sm"
                      style={{
                        backgroundColor: colors.skillBadge4Bg,
                        color: colors.skillBadge4Text,
                        borderColor: colors.skillBadge4Border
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
        <section className="bg-slate-900 border-2 rounded-xl p-7 mb-8 shadow-lg" style={{ borderColor: colors.accent3 }}>
          <div className="mb-5 font-bold" style={{ color: colors.accent3Dark || colors.accent3 }}>
            <span className="text-slate-500">$</span> git log --experience
          </div>
          <div className="ml-4 space-y-7">
            {content.experience.map((exp) => (
              <div key={exp.id} className="border-l-[3px] pl-5" style={{ borderColor: colors.accent3 }}>
                <div className="text-sm mb-2 font-bold" style={{ color: colors.primaryLighter }}>
                  commit {exp.id.substring(0, 8)}
                </div>
                <div className="mb-3">
                  <h3 className="text-lg font-bold text-white leading-tight">{exp.position}</h3>
                  <p className="font-bold mt-1" style={{ color: colors.accent3Dark || colors.accent3 }}>{renderTextWithLinks(exp.company, 'font-bold')}</p>
                  <div className="text-xs text-slate-400 mt-1.5 font-normal">
                    {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                    {exp.location && ` • ${exp.location}`}
                  </div>
                </div>
                {exp.description && exp.description.length > 0 && (
                  <ul className="space-y-2 text-sm text-slate-200 mb-3 leading-relaxed">
                    {exp.description.map((item, i) => (
                      <li key={i} className="flex items-start leading-relaxed">
                        <span className="mr-2 flex-shrink-0 leading-relaxed" style={{ color: colors.primaryLight }}>+</span>
                        <span className="flex-1">{renderTextWithLinks(item)}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {exp.technologies && exp.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {exp.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 rounded-lg text-xs border-2 font-normal shadow-sm"
                        style={{
                          backgroundColor: colors.skillBadge4Bg,
                          color: colors.skillBadge4Text,
                          borderColor: colors.skillBadge4Border
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
                {(exp.teamSize || exp.companyUrl || exp.appSize || exp.projectUrl) && (
                  <div className="mt-3 text-xs flex flex-wrap gap-x-3 gap-y-1 text-gray-600">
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
                          style={{ color: colors.accent1 }}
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
                          style={{ color: colors.accent1 }}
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
        <section className="bg-slate-900 border-2 rounded-xl p-7 mb-8 shadow-lg" style={{ borderColor: colors.accent4 }}>
          <div className="mb-5 font-bold" style={{ color: colors.accent4Dark || colors.accent4 }}>
            <span className="text-slate-500">$</span> npm run projects
          </div>
          <div className="ml-4 space-y-5">
            {content.projects.map((project) => (
              <div key={project.id} className="border-2 border-slate-700 rounded-lg p-5 bg-slate-900/50">
                <h3 className="text-lg font-bold text-white mb-3 leading-tight">📦 {project.name}</h3>
                <p className="text-slate-200 text-sm mb-4 leading-relaxed">{project.description}</p>
                {project.highlights && project.highlights.length > 0 && (
                  <ul className="space-y-2 text-sm text-slate-300 mb-4 leading-relaxed">
                    {project.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start leading-relaxed">
                        <span className="mr-2 flex-shrink-0 leading-relaxed" style={{ color: colors.primaryLight }}>✓</span>
                        <span className="flex-1">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {project.technologies && project.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 rounded-lg text-xs border-2 font-normal shadow-sm"
                        style={{
                          backgroundColor: colors.skillBadge1Bg,
                          color: colors.accent4Dark || colors.accent4,
                          borderColor: colors.accent4
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
                <div className="flex gap-4 text-xs">
                  {project.link && (
                    <a href={normalizeUrl(project.link)} target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-colors font-bold" style={{ color: colors.accent1 }}>
                      🔗 Demo
                    </a>
                  )}
                  {project.github && (
                    <a href={normalizeUrl(project.github)} target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-colors font-bold" style={{ color: colors.accent1 }}>
                      💻 Repository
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
        <section className="bg-slate-900 border-2 rounded-xl p-7 shadow-lg" style={{ borderColor: colors.borderColor }}>
          <div className="mb-5 font-bold" style={{ color: colors.accentText }}>
            <span className="text-slate-500">$</span> cat education.json
          </div>
          <div className="ml-4 space-y-5">
            {content.education.map((edu, idx) => (
              <div key={edu.id} className="text-sm leading-relaxed">
                <div className="text-slate-500 font-bold">{'{'}</div>
                <div className="ml-4">
                  <div>
                    <span className="font-bold" style={{ color: colors.accent1 }}>{"\"degree\""}</span>: <span style={{ color: colors.primaryLight }}>{"\""}{edu.degree}{edu.field && ` in ${edu.field}`}{"\""}</span>,
                  </div>
                  <div>
                    <span className="font-bold" style={{ color: colors.accent1 }}>{"\"institution\""}</span>: <span style={{ color: colors.primaryLight }}>{"\""}{edu.institution}{"\""}</span>,
                  </div>
                  <div>
                    <span className="font-bold" style={{ color: colors.accent1 }}>{"\"period\""}</span>: <span style={{ color: colors.primaryLight }}>{"\""}{edu.startDate} - {edu.endDate}{"\""}</span>
                    {(edu.location || edu.gpa) && ','}
                  </div>
                  {edu.location && (
                    <div>
                      <span className="font-bold" style={{ color: colors.accent1 }}>{"\"location\""}</span>: <span style={{ color: colors.primaryLight }}>{"\""}{edu.location}{"\""}</span>
                      {edu.gpa && ','}
                    </div>
                  )}
                  {edu.gpa && (
                    <div>
                      <span className="font-bold" style={{ color: colors.accent1 }}>{"\"gpa\""}</span>: <span style={{ color: colors.primaryLight }}>{"\""}{edu.gpa}{"\""}</span>
                    </div>
                  )}
                  {edu.achievements && edu.achievements.length > 0 && (
                    <div>
                      <span className="font-bold" style={{ color: colors.accent1 }}>{"\"achievements\""}</span>: [
                      <div className="ml-4">
                        {edu.achievements.map((achievement, i) => (
                          <div key={i}>
                            <span style={{ color: colors.primaryLight }}>{"\""}{achievement}{"\""}</span>
                            {i < edu.achievements!.length - 1 && ','}
                          </div>
                        ))}
                      </div>
                      ]
                    </div>
                  )}
                </div>
                <div className="text-slate-500 font-bold">{'}'}{idx < content.education.length - 1 && ','}</div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}


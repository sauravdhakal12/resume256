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

export default function CyberpunkTemplate({ content, colorScheme }: TemplateProps) {
  // Get the color scheme (defaults to neon-pink if not specified)
  const colors = getColorScheme('cyberpunk', colorScheme);
  const photoConfig = getTemplatePhotoConfig('cyberpunk');

  return (
    <div className="max-w-4xl mx-auto bg-slate-950 text-cyan-100 p-10 shadow-2xl border-2" id="resume-content"
      style={{
        isolation: 'isolate',
        borderColor: `${colors.primary}4D` // 30% opacity
      }}>
      {/* Cyberpunk Header with Neon Glow */}
      <header className="relative bg-gradient-to-r from-slate-900 via-purple-900/50 to-slate-900 border-2 p-8 mb-8 overflow-hidden"
        style={{ borderColor: colors.primary }}>
        {/* Glitch effect background lines */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-px" style={{ backgroundColor: colors.primary }}></div>
          <div className="absolute top-1/4 left-0 w-full h-px" style={{ backgroundColor: colors.accent2 }}></div>
          <div className="absolute top-1/2 left-0 w-full h-px" style={{ backgroundColor: colors.primary }}></div>
          <div className="absolute top-3/4 left-0 w-full h-px" style={{ backgroundColor: colors.accent2 }}></div>
        </div>

        <div className="relative z-10 flex items-center gap-6">
          {/* Profile Photo with neon glow */}
          <ProfilePhotoDisplay
            photo={content.contact.profilePhoto}
            name={content.contact.name}
            config={photoConfig}
            style={{
              border: `3px solid ${colors.primary}`,
              boxShadow: `0 0 20px ${colors.primary}80, 0 0 40px ${colors.primary}40`,
            }}
          />
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: colors.primary }}></div>
              <h1 className="text-[3rem] font-bold text-transparent bg-clip-text tracking-tight leading-tight uppercase"
                style={{
                  backgroundImage: `linear-gradient(to right, ${colors.primaryLight}, ${colors.accent2Dark}, ${colors.primaryLight})`,
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text'
                }}>
                {content.contact.name}
              </h1>
              <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: colors.accent2 }}></div>
            </div>
            {content.contact.title && (
              <p className="text-sm font-mono mb-3 ml-5" style={{ color: colors.accent2Dark }}>&gt;&gt; {content.contact.title}</p>
            )}

            <div className="flex flex-wrap gap-4 text-sm font-mono">
            {content.contact.email && (
              <a href={`mailto:${content.contact.email}`} className="transition-colors border-b"
                style={{
                  color: colors.primaryLight,
                  borderColor: `${colors.primary}80`
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = colors.primaryLighter || ''}
                onMouseLeave={(e) => e.currentTarget.style.color = colors.primaryLight || ''}>
                &gt; {content.contact.email}
              </a>
            )}
            {content.contact.phone && <span style={{ color: colors.accent2Dark }}>[{content.contact.phone}]</span>}
            {content.contact.location && <span style={{ color: colors.primaryLight }}>📍 {content.contact.location}</span>}
            {content.contact.linkedin && (
              <a href={normalizeUrl(content.contact.linkedin)} target="_blank" rel="noopener noreferrer" className="transition-colors"
                style={{ color: colors.primaryLight }}
                onMouseEnter={(e) => e.currentTarget.style.color = colors.primaryLighter || ''}
                onMouseLeave={(e) => e.currentTarget.style.color = colors.primaryLight || ''}>
                {formatUrlForDisplay(content.contact.linkedin)}
              </a>
            )}
            {content.contact.github && (
              <a href={normalizeUrl(content.contact.github)} target="_blank" rel="noopener noreferrer" className="transition-colors"
                style={{ color: colors.accent2Dark }}
                onMouseEnter={(e) => e.currentTarget.style.color = colors.accent2 || ''}
                onMouseLeave={(e) => e.currentTarget.style.color = colors.accent2Dark || ''}>
                {formatUrlForDisplay(content.contact.github)}
              </a>
            )}
            {content.contact.website && (
              <a href={normalizeUrl(content.contact.website)} target="_blank" rel="noopener noreferrer" className="transition-colors"
                style={{ color: colors.primaryLight }}
                onMouseEnter={(e) => e.currentTarget.style.color = colors.primaryLighter || ''}
                onMouseLeave={(e) => e.currentTarget.style.color = colors.primaryLight || ''}>
                {formatUrlForDisplay(content.contact.website)}
              </a>
            )}
            </div>
          </div>
        </div>
      </header>

      {/* Summary */}
      {content.summary && (
        <section className="bg-slate-900 border-l-4 p-7 mb-8"
          style={{
            borderColor: colors.accent1,
            boxShadow: `0 10px 15px ${colors.primary}1A, 0 4px 6px ${colors.primary}0D`,
            filter: `drop-shadow(0 4px 8px ${colors.primary}14)`,
            WebkitPrintColorAdjust: 'exact',
            backgroundClip: 'padding-box',
            isolation: 'isolate'
          }}>
          <h2 className="text-xl font-bold mb-4 uppercase tracking-wider font-mono flex items-center"
            style={{ color: colors.accent1Dark }}>
            <span className="mr-3" style={{ color: colors.accent2 }}>{'//'}</span> SYSTEM.PROFILE
          </h2>
          <p className="text-slate-200 leading-relaxed">{content.summary}</p>
        </section>
      )}

      {/* Skills */}
      {(content.skills.technical?.length || content.skills.languages?.length || content.skills.frameworks?.length || content.skills.tools?.length) && (
        <section className="bg-slate-900 border-l-4 p-7 mb-8"
          style={{
            borderColor: colors.accent2,
            boxShadow: `0 10px 15px ${colors.accent2}1A, 0 4px 6px ${colors.accent2}0D`,
            filter: `drop-shadow(0 4px 8px ${colors.accent2}14)`,
            WebkitPrintColorAdjust: 'exact',
            backgroundClip: 'padding-box',
            isolation: 'isolate'
          }}>
          <h2 className="text-xl font-bold mb-5 uppercase tracking-wider font-mono flex items-center"
            style={{ color: colors.accent2Dark }}>
            <span className="mr-3" style={{ color: colors.primary }}>{'//'}</span> TECH.STACK
          </h2>
          <div className="space-y-5">
            {content.skills.technical && content.skills.technical.length > 0 && (
              <div>
                <h3 className="font-bold mb-3 font-mono text-sm" style={{ color: colors.skillBadge1Text }}>&gt; CORE_TECH:</h3>
                <div className="flex flex-wrap gap-2">
                  {content.skills.technical.map((skill, idx) => (
                    <span key={idx} className="px-4 py-2 border-2 font-mono text-sm font-bold"
                      style={{
                        backgroundColor: colors.skillBadge1Bg,
                        color: colors.skillBadge1Text,
                        borderColor: colors.skillBadge1Border,
                        boxShadow: `0 1px 2px ${colors.skillBadge1Border}10`,
                        filter: `drop-shadow(0 1px 1px ${colors.skillBadge1Border}10)`
                      }}>
                      [{skill}]
                    </span>
                  ))}
                </div>
              </div>
            )}
            {content.skills.languages && content.skills.languages.length > 0 && (
              <div>
                <h3 className="font-bold mb-3 font-mono text-sm" style={{ color: colors.skillBadge2Text }}>&gt; LANGUAGES:</h3>
                <div className="flex flex-wrap gap-2">
                  {content.skills.languages.map((skill, idx) => (
                    <span key={idx} className="px-4 py-2 border-2 font-mono text-sm font-bold"
                      style={{
                        backgroundColor: colors.skillBadge2Bg,
                        color: colors.skillBadge2Text,
                        borderColor: colors.skillBadge2Border,
                        boxShadow: `0 1px 2px ${colors.skillBadge2Border}10`,
                        filter: `drop-shadow(0 1px 1px ${colors.skillBadge2Border}10)`
                      }}>
                      [{skill}]
                    </span>
                  ))}
                </div>
              </div>
            )}
            {content.skills.frameworks && content.skills.frameworks.length > 0 && (
              <div>
                <h3 className="font-bold mb-3 font-mono text-sm" style={{ color: colors.skillBadge3Text }}>&gt; FRAMEWORKS:</h3>
                <div className="flex flex-wrap gap-2">
                  {content.skills.frameworks.map((skill, idx) => (
                    <span key={idx} className="px-4 py-2 border-2 font-mono text-sm font-bold"
                      style={{
                        backgroundColor: colors.skillBadge3Bg,
                        color: colors.skillBadge3Text,
                        borderColor: colors.skillBadge3Border,
                        boxShadow: `0 1px 2px ${colors.skillBadge3Border}10`,
                        filter: `drop-shadow(0 1px 1px ${colors.skillBadge3Border}10)`
                      }}>
                      [{skill}]
                    </span>
                  ))}
                </div>
              </div>
            )}
            {content.skills.tools && content.skills.tools.length > 0 && (
              <div>
                <h3 className="font-bold mb-3 font-mono text-sm" style={{ color: colors.skillBadge4Text }}>&gt; TOOLS:</h3>
                <div className="flex flex-wrap gap-2">
                  {content.skills.tools.map((skill, idx) => (
                    <span key={idx} className="px-4 py-2 border-2 font-mono text-sm font-bold"
                      style={{
                        backgroundColor: colors.skillBadge4Bg,
                        color: colors.skillBadge4Text,
                        borderColor: colors.skillBadge4Border,
                        boxShadow: `0 1px 2px ${colors.skillBadge4Border}10`,
                        filter: `drop-shadow(0 1px 1px ${colors.skillBadge4Border}10)`
                      }}>
                      [{skill}]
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
        <section className="bg-slate-900 border-l-4 p-7 mb-8"
          style={{
            borderColor: colors.accent1,
            boxShadow: `0 10px 15px ${colors.accent1}1A, 0 4px 6px ${colors.accent1}0D`,
            filter: `drop-shadow(0 4px 8px ${colors.accent1}14)`,
            WebkitPrintColorAdjust: 'exact',
            backgroundClip: 'padding-box',
            isolation: 'isolate'
          }}>
          <h2 className="text-xl font-bold mb-6 uppercase tracking-wider font-mono flex items-center"
            style={{ color: colors.accent1Dark }}>
            <span className="mr-3" style={{ color: colors.accent2 }}>{'//'}</span> WORK.HISTORY
          </h2>
          <div className="space-y-7">
            {content.experience.map((exp) => (
              <div key={exp.id} className="border-l-2 pl-6" style={{ borderColor: `${colors.accent2}80` }}>
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-lg font-bold leading-tight font-mono" style={{ color: colors.primaryLighter }}>&gt; {exp.position}</h3>
                    <p className="font-bold mt-1 font-mono" style={{ color: colors.accent2Dark }}>[{renderTextWithLinks(exp.company, 'font-bold font-mono')}]</p>
                  </div>
                  <div className="text-right text-sm text-slate-400 font-mono ml-4">
                    <p className="whitespace-nowrap">
                      {exp.startDate} → {exp.current ? 'ACTIVE' : exp.endDate}
                    </p>
                    {exp.location && <p className="text-xs mt-1">{exp.location}</p>}
                  </div>
                </div>
                {exp.description && exp.description.length > 0 && (
                  <ul className="space-y-2 text-sm text-slate-200 mb-3 leading-relaxed">
                    {exp.description.map((item, i) => (
                      <li key={i} className="flex items-start leading-relaxed">
                        <span className="mr-3 flex-shrink-0 font-mono leading-relaxed" style={{ color: colors.primary }}>&gt;&gt;</span>
                        <span className="flex-1">{renderTextWithLinks(item)}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {exp.technologies && exp.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {exp.technologies.map((tech, i) => (
                      <span key={i} className="px-3 py-1 border text-xs font-mono font-bold"
                        style={{
                          backgroundColor: colors.skillBadge1Bg,
                          color: colors.skillBadge1Text,
                          borderColor: `${colors.primary}66`
                        }}>
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
                {(exp.teamSize || exp.companyUrl || exp.appSize || exp.projectUrl) && (
                  <div className="mt-3 text-xs font-mono flex flex-wrap gap-x-3 gap-y-1 text-slate-400">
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
        <section className="bg-slate-900 border-l-4 p-7 mb-8"
          style={{
            borderColor: colors.accent2,
            boxShadow: `0 10px 15px ${colors.accent2}1A, 0 4px 6px ${colors.accent2}0D`,
            filter: `drop-shadow(0 4px 8px ${colors.accent2}14)`,
            WebkitPrintColorAdjust: 'exact',
            backgroundClip: 'padding-box',
            isolation: 'isolate'
          }}>
          <h2 className="text-xl font-bold mb-6 uppercase tracking-wider font-mono flex items-center"
            style={{ color: colors.accent2Dark }}>
            <span className="mr-3" style={{ color: colors.primary }}>{'//'}</span> PROJECTS.DEPLOYED
          </h2>
          <div className="space-y-6">
            {content.projects.map((project) => (
              <div key={project.id} className="border-2 border-slate-800 bg-slate-950/50 p-5">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-lg font-bold font-mono" style={{ color: colors.primaryLighter }}>&gt; {project.name}</h3>
                  <div className="flex gap-3 text-xs font-mono ml-4">
                    {project.link && (
                      <a href={normalizeUrl(project.link)} target="_blank" rel="noopener noreferrer" className="transition-colors border px-2 py-1"
                        style={{
                          color: colors.primaryLight,
                          borderColor: `${colors.primary}80`
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.color = colors.primaryLighter || ''}
                        onMouseLeave={(e) => e.currentTarget.style.color = colors.primaryLight || ''}>
                        [DEMO]
                      </a>
                    )}
                    {project.github && (
                      <a href={normalizeUrl(project.github)} target="_blank" rel="noopener noreferrer" className="transition-colors border px-2 py-1"
                        style={{
                          color: colors.accent2Dark,
                          borderColor: `${colors.accent2}80`
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.color = colors.accent2 || ''}
                        onMouseLeave={(e) => e.currentTarget.style.color = colors.accent2Dark || ''}>
                        [CODE]
                      </a>
                    )}
                  </div>
                </div>
                <p className="text-slate-200 text-sm mb-4 leading-relaxed">{project.description}</p>
                {project.highlights && project.highlights.length > 0 && (
                  <ul className="space-y-2 text-sm text-slate-300 mb-4 leading-relaxed">
                    {project.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start leading-relaxed">
                        <span className="mr-3 flex-shrink-0 font-mono leading-relaxed" style={{ color: colors.accent2 }}>+</span>
                        <span className="flex-1">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {project.technologies && project.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, idx) => (
                      <span key={idx} className="px-3 py-1 border text-xs font-mono font-bold"
                        style={{
                          backgroundColor: colors.skillBadge2Bg,
                          color: colors.skillBadge2Text,
                          borderColor: `${colors.accent2}66`
                        }}>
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

      {/* Education */}
      {content.education && content.education.length > 0 && (
        <section className="bg-slate-900 border-l-4 p-7"
          style={{
            borderColor: colors.accent1,
            boxShadow: `0 10px 15px ${colors.accent1}1A, 0 4px 6px ${colors.accent1}0D`,
            filter: `drop-shadow(0 4px 8px ${colors.accent1}14)`,
            WebkitPrintColorAdjust: 'exact',
            backgroundClip: 'padding-box',
            isolation: 'isolate'
          }}>
          <h2 className="text-xl font-bold mb-6 uppercase tracking-wider font-mono flex items-center"
            style={{ color: colors.accent1Dark }}>
            <span className="mr-3" style={{ color: colors.accent2 }}>{'//'}</span> EDUCATION.LOG
          </h2>
          <div className="space-y-5">
            {content.education.map((edu) => (
              <div key={edu.id} className="border-l-2 pl-6" style={{ borderColor: `${colors.accent2}80` }}>
                <h3 className="text-base font-bold leading-tight font-mono" style={{ color: colors.primaryLighter }}>
                  &gt; {edu.degree}{edu.field && ` in ${edu.field}`}
                </h3>
                <p className="font-bold mt-1 font-mono text-sm" style={{ color: colors.accent2Dark }}>[{edu.institution}]</p>
                <div className="text-sm text-slate-400 mt-1 font-mono">
                  {edu.startDate} → {edu.endDate}
                  {edu.location && ` | ${edu.location}`}
                </div>
                {edu.gpa && <p className="text-sm mt-1 font-mono" style={{ color: colors.primaryLight }}>GPA: {edu.gpa}</p>}
                {edu.achievements && edu.achievements.length > 0 && (
                  <ul className="mt-3 space-y-1 text-sm text-slate-300 leading-relaxed">
                    {edu.achievements.map((achievement, idx) => (
                      <li key={idx} className="flex items-start leading-relaxed">
                        <span className="mr-2 font-mono leading-relaxed" style={{ color: colors.primary }}>+</span>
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


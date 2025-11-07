import { ResumeContent } from '@/lib/types';
import { formatUrlForDisplay } from '@/lib/utils/format-url';

interface TemplateProps {
  content: ResumeContent;
}

export default function CyberpunkTemplate({ content }: TemplateProps) {
  return (
    <div className="max-w-4xl mx-auto bg-slate-950 text-cyan-100 p-10 shadow-2xl border-2 border-cyan-500/30" id="resume-content" style={{ isolation: 'isolate' }}>
      {/* Cyberpunk Header with Neon Glow */}
      <header className="relative bg-gradient-to-r from-slate-900 via-purple-900/50 to-slate-900 border-2 border-cyan-500 p-8 mb-8 overflow-hidden">
        {/* Glitch effect background lines */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-px bg-cyan-500"></div>
          <div className="absolute top-1/4 left-0 w-full h-px bg-magenta-500"></div>
          <div className="absolute top-1/2 left-0 w-full h-px bg-cyan-500"></div>
          <div className="absolute top-3/4 left-0 w-full h-px bg-magenta-500"></div>
        </div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse"></div>
            <h1 className="text-[3rem] font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-cyan-400 tracking-tight leading-tight uppercase">
              {content.contact.name}
            </h1>
            <div className="w-2 h-2 bg-fuchsia-500 rounded-full animate-pulse"></div>
          </div>
          
          <div className="flex flex-wrap gap-4 text-sm font-mono">
            {content.contact.email && (
              <a href={`mailto:${content.contact.email}`} className="text-cyan-400 hover:text-cyan-300 transition-colors border-b border-cyan-500/50 hover:border-cyan-300">
                &gt; {content.contact.email}
              </a>
            )}
            {content.contact.phone && <span className="text-fuchsia-400">[{content.contact.phone}]</span>}
            {content.contact.location && <span className="text-cyan-400">📍 {content.contact.location}</span>}
            {content.contact.linkedin && (
              <a href={content.contact.linkedin} target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 transition-colors">
                {formatUrlForDisplay(content.contact.linkedin)}
              </a>
            )}
            {content.contact.github && (
              <a href={content.contact.github} target="_blank" rel="noopener noreferrer" className="text-fuchsia-400 hover:text-fuchsia-300 transition-colors">
                {formatUrlForDisplay(content.contact.github)}
              </a>
            )}
            {content.contact.website && (
              <a href={content.contact.website} target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 transition-colors">
                {formatUrlForDisplay(content.contact.website)}
              </a>
            )}
          </div>
        </div>
      </header>

      {/* Summary */}
      {content.summary && (
        <section className="bg-slate-900 border-l-4 border-cyan-500 p-7 mb-8"
          style={{ boxShadow: '0 10px 15px rgba(6,182,212,0.1), 0 4px 6px rgba(6,182,212,0.05)', filter: 'drop-shadow(0 4px 8px rgba(6,182,212,0.08))', WebkitPrintColorAdjust: 'exact', backgroundClip: 'padding-box', isolation: 'isolate' }}>
          <h2 className="text-xl font-bold text-cyan-400 mb-4 uppercase tracking-wider font-mono flex items-center">
            <span className="text-fuchsia-500 mr-3">//</span> SYSTEM.PROFILE
          </h2>
          <p className="text-slate-200 leading-relaxed">{content.summary}</p>
        </section>
      )}

      {/* Skills */}
      {(content.skills.technical?.length || content.skills.languages?.length || content.skills.frameworks?.length || content.skills.tools?.length) && (
        <section className="bg-slate-900 border-l-4 border-fuchsia-500 p-7 mb-8"
          style={{ boxShadow: '0 10px 15px rgba(217,70,239,0.1), 0 4px 6px rgba(217,70,239,0.05)', filter: 'drop-shadow(0 4px 8px rgba(217,70,239,0.08))', WebkitPrintColorAdjust: 'exact', backgroundClip: 'padding-box', isolation: 'isolate' }}>
          <h2 className="text-xl font-bold text-fuchsia-400 mb-5 uppercase tracking-wider font-mono flex items-center">
            <span className="text-cyan-500 mr-3">//</span> TECH.STACK
          </h2>
          <div className="space-y-5">
            {content.skills.technical && content.skills.technical.length > 0 && (
              <div>
                <h3 className="text-cyan-400 font-bold mb-3 font-mono text-sm">&gt; CORE_TECH:</h3>
                <div className="flex flex-wrap gap-2">
                  {content.skills.technical.map((skill, idx) => (
                    <span key={idx} className="bg-slate-950 text-cyan-400 px-4 py-2 border-2 border-cyan-500/50 font-mono text-sm font-semibold"
                      style={{ boxShadow: '0 1px 2px rgba(6,182,212,0.06)', filter: 'drop-shadow(0 1px 1px rgba(6,182,212,0.06))' }}>
                      [{skill}]
                    </span>
                  ))}
                </div>
              </div>
            )}
            {content.skills.languages && content.skills.languages.length > 0 && (
              <div>
                <h3 className="text-fuchsia-400 font-bold mb-3 font-mono text-sm">&gt; LANGUAGES:</h3>
                <div className="flex flex-wrap gap-2">
                  {content.skills.languages.map((skill, idx) => (
                    <span key={idx} className="bg-slate-950 text-fuchsia-400 px-4 py-2 border-2 border-fuchsia-500/50 font-mono text-sm font-semibold"
                      style={{ boxShadow: '0 1px 2px rgba(217,70,239,0.06)', filter: 'drop-shadow(0 1px 1px rgba(217,70,239,0.06))' }}>
                      [{skill}]
                    </span>
                  ))}
                </div>
              </div>
            )}
            {content.skills.frameworks && content.skills.frameworks.length > 0 && (
              <div>
                <h3 className="text-cyan-400 font-bold mb-3 font-mono text-sm">&gt; FRAMEWORKS:</h3>
                <div className="flex flex-wrap gap-2">
                  {content.skills.frameworks.map((skill, idx) => (
                    <span key={idx} className="bg-slate-950 text-cyan-400 px-4 py-2 border-2 border-cyan-500/50 font-mono text-sm font-semibold"
                      style={{ boxShadow: '0 1px 2px rgba(6,182,212,0.06)', filter: 'drop-shadow(0 1px 1px rgba(6,182,212,0.06))' }}>
                      [{skill}]
                    </span>
                  ))}
                </div>
              </div>
            )}
            {content.skills.tools && content.skills.tools.length > 0 && (
              <div>
                <h3 className="text-fuchsia-400 font-bold mb-3 font-mono text-sm">&gt; TOOLS:</h3>
                <div className="flex flex-wrap gap-2">
                  {content.skills.tools.map((skill, idx) => (
                    <span key={idx} className="bg-slate-950 text-fuchsia-400 px-4 py-2 border-2 border-fuchsia-500/50 font-mono text-sm font-semibold"
                      style={{ boxShadow: '0 1px 2px rgba(217,70,239,0.06)', filter: 'drop-shadow(0 1px 1px rgba(217,70,239,0.06))' }}>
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
        <section className="bg-slate-900 border-l-4 border-cyan-500 p-7 mb-8" style={{ boxShadow: '0 10px 15px rgba(6,182,212,0.1), 0 4px 6px rgba(6,182,212,0.05)', filter: 'drop-shadow(0 4px 8px rgba(6,182,212,0.08))', WebkitPrintColorAdjust: 'exact', backgroundClip: 'padding-box', isolation: 'isolate' }}>
          <h2 className="text-xl font-bold text-cyan-400 mb-6 uppercase tracking-wider font-mono flex items-center">
            <span className="text-fuchsia-500 mr-3">//</span> WORK.HISTORY
          </h2>
          <div className="space-y-7">
            {content.experience.map((exp) => (
              <div key={exp.id} className="border-l-2 border-fuchsia-500/50 pl-6">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-lg font-bold text-cyan-300 leading-tight font-mono">&gt; {exp.position}</h3>
                    <p className="text-fuchsia-400 font-semibold mt-1 font-mono">[{exp.company}]</p>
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
                      <li key={i} className="flex">
                        <span className="text-cyan-500 mr-3 mt-0.5 flex-shrink-0 font-mono">&gt;&gt;</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {exp.technologies && exp.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {exp.technologies.map((tech, i) => (
                      <span key={i} className="bg-slate-950 text-cyan-400 px-3 py-1 border border-cyan-500/40 text-xs font-mono font-semibold">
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

      {/* Projects */}
      {content.projects && content.projects.length > 0 && (
        <section className="bg-slate-900 border-l-4 border-fuchsia-500 p-7 mb-8" style={{ boxShadow: '0 10px 15px rgba(217,70,239,0.1), 0 4px 6px rgba(217,70,239,0.05)', filter: 'drop-shadow(0 4px 8px rgba(217,70,239,0.08))', WebkitPrintColorAdjust: 'exact', backgroundClip: 'padding-box', isolation: 'isolate' }}>
          <h2 className="text-xl font-bold text-fuchsia-400 mb-6 uppercase tracking-wider font-mono flex items-center">
            <span className="text-cyan-500 mr-3">//</span> PROJECTS.DEPLOYED
          </h2>
          <div className="space-y-6">
            {content.projects.map((project) => (
              <div key={project.id} className="border-2 border-slate-800 bg-slate-950/50 p-5">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-lg font-bold text-cyan-300 font-mono">&gt; {project.name}</h3>
                  <div className="flex gap-3 text-xs font-mono ml-4">
                    {project.link && (
                      <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 transition-colors border border-cyan-500/50 px-2 py-1">
                        [DEMO]
                      </a>
                    )}
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-fuchsia-400 hover:text-fuchsia-300 transition-colors border border-fuchsia-500/50 px-2 py-1">
                        [CODE]
                      </a>
                    )}
                  </div>
                </div>
                <p className="text-slate-200 text-sm mb-4 leading-relaxed">{project.description}</p>
                {project.highlights && project.highlights.length > 0 && (
                  <ul className="space-y-2 text-sm text-slate-300 mb-4 leading-relaxed">
                    {project.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex">
                        <span className="text-fuchsia-500 mr-3 mt-0.5 flex-shrink-0 font-mono">+</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {project.technologies && project.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, idx) => (
                      <span key={idx} className="bg-slate-900 text-fuchsia-400 px-3 py-1 border border-fuchsia-500/40 text-xs font-mono font-semibold">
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
        <section className="bg-slate-900 border-l-4 border-cyan-500 p-7" style={{ boxShadow: '0 10px 15px rgba(6,182,212,0.1), 0 4px 6px rgba(6,182,212,0.05)', filter: 'drop-shadow(0 4px 8px rgba(6,182,212,0.08))', WebkitPrintColorAdjust: 'exact', backgroundClip: 'padding-box', isolation: 'isolate' }}>
          <h2 className="text-xl font-bold text-cyan-400 mb-6 uppercase tracking-wider font-mono flex items-center">
            <span className="text-fuchsia-500 mr-3">//</span> EDUCATION.LOG
          </h2>
          <div className="space-y-5">
            {content.education.map((edu) => (
              <div key={edu.id} className="border-l-2 border-fuchsia-500/50 pl-6">
                <h3 className="text-base font-bold text-cyan-300 leading-tight font-mono">
                  &gt; {edu.degree}{edu.field && ` in ${edu.field}`}
                </h3>
                <p className="text-fuchsia-400 font-semibold mt-1 font-mono text-sm">[{edu.institution}]</p>
                <div className="text-sm text-slate-400 mt-1 font-mono">
                  {edu.startDate} → {edu.endDate}
                  {edu.location && ` | ${edu.location}`}
                </div>
                {edu.gpa && <p className="text-cyan-400 text-sm mt-1 font-mono">GPA: {edu.gpa}</p>}
                {edu.achievements && edu.achievements.length > 0 && (
                  <ul className="mt-3 space-y-1 text-sm text-slate-300 leading-relaxed">
                    {edu.achievements.map((achievement, idx) => (
                      <li key={idx} className="flex">
                        <span className="text-cyan-500 mr-2 font-mono">+</span>
                        <span>{achievement}</span>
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


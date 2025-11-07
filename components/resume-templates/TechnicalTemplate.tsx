import { ResumeContent } from '@/lib/types';
import { formatUrlForDisplay } from '@/lib/utils/format-url';

interface TemplateProps {
  content: ResumeContent;
}

export default function TechnicalTemplate({ content }: TemplateProps) {
  return (
    <div className="max-w-4xl mx-auto bg-slate-950 text-slate-100 p-10 shadow-2xl font-mono" id="resume-content">
      {/* Terminal-style header */}
      <header className="bg-slate-900 border-2 border-emerald-500 rounded-xl p-7 mb-8"
        style={{ boxShadow: '0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)', filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.08))', WebkitPrintColorAdjust: 'exact', backgroundClip: 'padding-box' }}>
        <div className="flex items-center gap-2.5 mb-5">
          <div className="w-3.5 h-3.5 rounded-full bg-red-500"></div>
          <div className="w-3.5 h-3.5 rounded-full bg-yellow-500"></div>
          <div className="w-3.5 h-3.5 rounded-full bg-emerald-500"></div>
          <span className="ml-2 text-xs text-slate-500 font-semibold">~/resume.sh</span>
        </div>
        <div className="space-y-3">
          <div className="text-emerald-400 font-semibold">
            <span className="text-slate-500">$</span> whoami
          </div>
          <h1 className="text-[2rem] font-bold text-white ml-4 tracking-tight">{content.contact.name}</h1>
          <div className="text-sm text-slate-300 ml-4 space-y-2 leading-relaxed">
            {content.contact.email && (
              <div>
                <span className="text-emerald-400 font-semibold">email:</span>{' '}
                <a href={`mailto:${content.contact.email}`} className="text-cyan-400 hover:text-cyan-300 transition-colors">
                  {content.contact.email}
                </a>
              </div>
            )}
            {content.contact.phone && (
              <div>
                <span className="text-emerald-400 font-semibold">phone:</span> {content.contact.phone}
              </div>
            )}
            {content.contact.location && (
              <div>
                <span className="text-emerald-400 font-semibold">location:</span> {content.contact.location}
              </div>
            )}
            {content.contact.github && (
              <div>
                <span className="text-emerald-400 font-semibold">github:</span>{' '}
                <a href={content.contact.github} target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 transition-colors">
                  {formatUrlForDisplay(content.contact.github)}
                </a>
              </div>
            )}
            {content.contact.linkedin && (
              <div>
                <span className="text-emerald-400 font-semibold">linkedin:</span>{' '}
                <a href={content.contact.linkedin} target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 transition-colors">
                  {formatUrlForDisplay(content.contact.linkedin)}
                </a>
              </div>
            )}
            {content.contact.website && (
              <div>
                <span className="text-emerald-400 font-semibold">website:</span>{' '}
                <a href={content.contact.website} target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 transition-colors">
                  {formatUrlForDisplay(content.contact.website)}
                </a>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Summary */}
      {content.summary && (
        <section className="bg-slate-900 border-2 border-cyan-500 rounded-xl p-7 mb-8 shadow-lg">
          <div className="text-cyan-400 mb-3 font-semibold">
            <span className="text-slate-500">$</span> cat about.txt
          </div>
          <p className="text-slate-200 leading-relaxed ml-4">{content.summary}</p>
        </section>
      )}

      {/* Skills - Tech focused */}
      {(content.skills.technical?.length || content.skills.languages?.length || content.skills.frameworks?.length || content.skills.tools?.length) && (
        <section className="bg-slate-900 border-2 border-violet-500 rounded-xl p-7 mb-8 shadow-lg">
          <div className="text-violet-400 mb-5 font-semibold">
            <span className="text-slate-500">$</span> ls -la ./skills/
          </div>
          <div className="ml-4 space-y-4 text-sm">
            {content.skills.technical && content.skills.technical.length > 0 && (
              <div>
                <div className="text-amber-400 mb-2 font-semibold">drwxr-xr-x technical/</div>
                <div className="ml-4 flex flex-wrap gap-2.5">
                  {content.skills.technical.map((skill, idx) => (
                    <span key={idx} className="bg-slate-800 text-emerald-400 px-3.5 py-1.5 rounded-lg border-2 border-emerald-500/40 font-medium shadow-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {content.skills.languages && content.skills.languages.length > 0 && (
              <div>
                <div className="text-amber-400 mb-2 font-semibold">drwxr-xr-x languages/</div>
                <div className="ml-4 flex flex-wrap gap-2.5">
                  {content.skills.languages.map((skill, idx) => (
                    <span key={idx} className="bg-slate-800 text-sky-400 px-3.5 py-1.5 rounded-lg border-2 border-sky-500/40 font-medium shadow-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {content.skills.frameworks && content.skills.frameworks.length > 0 && (
              <div>
                <div className="text-amber-400 mb-2 font-semibold">drwxr-xr-x frameworks/</div>
                <div className="ml-4 flex flex-wrap gap-2.5">
                  {content.skills.frameworks.map((skill, idx) => (
                    <span key={idx} className="bg-slate-800 text-violet-400 px-3.5 py-1.5 rounded-lg border-2 border-violet-500/40 font-medium shadow-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {content.skills.tools && content.skills.tools.length > 0 && (
              <div>
                <div className="text-amber-400 mb-2 font-semibold">drwxr-xr-x tools/</div>
                <div className="ml-4 flex flex-wrap gap-2.5">
                  {content.skills.tools.map((skill, idx) => (
                    <span key={idx} className="bg-slate-800 text-cyan-400 px-3.5 py-1.5 rounded-lg border-2 border-cyan-500/40 font-medium shadow-sm">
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
        <section className="bg-slate-900 border-2 border-orange-500 rounded-xl p-7 mb-8 shadow-lg">
          <div className="text-orange-400 mb-5 font-semibold">
            <span className="text-slate-500">$</span> git log --experience
          </div>
          <div className="ml-4 space-y-7">
            {content.experience.map((exp) => (
              <div key={exp.id} className="border-l-[3px] border-orange-500 pl-5">
                <div className="text-amber-400 text-sm mb-2 font-semibold">
                  commit {exp.id.substring(0, 8)}
                </div>
                <div className="mb-3">
                  <h3 className="text-lg font-bold text-white leading-tight">{exp.position}</h3>
                  <p className="text-orange-400 font-semibold mt-1">{exp.company}</p>
                  <div className="text-xs text-slate-400 mt-1.5 font-medium">
                    {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                    {exp.location && ` • ${exp.location}`}
                  </div>
                </div>
                {exp.description && exp.description.length > 0 && (
                  <ul className="space-y-2 text-sm text-slate-200 mb-3 leading-relaxed">
                    {exp.description.map((item, i) => (
                      <li key={i} className="flex">
                        <span className="text-emerald-400 mr-2 mt-0.5 flex-shrink-0">+</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {exp.technologies && exp.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {exp.technologies.map((tech, i) => (
                      <span key={i} className="bg-slate-800 text-cyan-400 px-3 py-1 rounded-lg text-xs border-2 border-cyan-500/40 font-medium shadow-sm">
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
        <section className="bg-slate-900 border-2 border-fuchsia-500 rounded-xl p-7 mb-8 shadow-lg">
          <div className="text-fuchsia-400 mb-5 font-semibold">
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
                      <li key={idx} className="flex">
                        <span className="text-emerald-400 mr-2 mt-0.5 flex-shrink-0">✓</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {project.technologies && project.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, idx) => (
                      <span key={idx} className="bg-slate-800 text-fuchsia-400 px-3 py-1 rounded-lg text-xs border-2 border-fuchsia-500/40 font-medium shadow-sm">
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
                <div className="flex gap-4 text-xs">
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 transition-colors font-semibold">
                      🔗 Demo
                    </a>
                  )}
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 transition-colors font-semibold">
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
        <section className="bg-slate-900 border-2 border-indigo-500 rounded-xl p-7 shadow-lg">
          <div className="text-indigo-400 mb-5 font-semibold">
            <span className="text-slate-500">$</span> cat education.json
          </div>
          <div className="ml-4 space-y-5">
            {content.education.map((edu, idx) => (
              <div key={edu.id} className="text-sm leading-relaxed">
                <div className="text-slate-500 font-semibold">{'{'}</div>
                <div className="ml-4">
                  <div>
                    <span className="text-cyan-400 font-semibold">"degree"</span>: <span className="text-emerald-400">"{edu.degree}{edu.field && ` in ${edu.field}`}"</span>,
                  </div>
                  <div>
                    <span className="text-cyan-400 font-semibold">"institution"</span>: <span className="text-emerald-400">"{edu.institution}"</span>,
                  </div>
                  <div>
                    <span className="text-cyan-400 font-semibold">"period"</span>: <span className="text-emerald-400">"{edu.startDate} - {edu.endDate}"</span>
                    {(edu.location || edu.gpa) && ','}
                  </div>
                  {edu.location && (
                    <div>
                      <span className="text-cyan-400 font-semibold">"location"</span>: <span className="text-emerald-400">"{edu.location}"</span>
                      {edu.gpa && ','}
                    </div>
                  )}
                  {edu.gpa && (
                    <div>
                      <span className="text-cyan-400 font-semibold">"gpa"</span>: <span className="text-emerald-400">"{edu.gpa}"</span>
                    </div>
                  )}
                  {edu.achievements && edu.achievements.length > 0 && (
                    <div>
                      <span className="text-cyan-400 font-semibold">"achievements"</span>: [
                      <div className="ml-4">
                        {edu.achievements.map((achievement, i) => (
                          <div key={i}>
                            <span className="text-emerald-400">"{achievement}"</span>
                            {i < edu.achievements!.length - 1 && ','}
                          </div>
                        ))}
                      </div>
                      ]
                    </div>
                  )}
                </div>
                <div className="text-slate-500 font-semibold">{'}'}{idx < content.education.length - 1 && ','}</div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}


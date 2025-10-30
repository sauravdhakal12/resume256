import { ResumeContent } from '@/lib/types';

interface TemplateProps {
  content: ResumeContent;
}

export default function TechnicalTemplate({ content }: TemplateProps) {
  return (
    <div className="max-w-4xl mx-auto bg-slate-900 text-gray-100 p-8 shadow-2xl font-mono" id="resume-content">
      {/* Terminal-style header */}
      <header className="bg-slate-800 border border-green-500 rounded-lg p-6 mb-6">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
          <span className="ml-2 text-xs text-gray-400">~/resume</span>
        </div>
        <div className="space-y-2">
          <div className="text-green-400">
            <span className="text-gray-500">$</span> whoami
          </div>
          <h1 className="text-3xl font-bold text-white ml-4">{content.contact.name}</h1>
          <div className="text-sm text-gray-400 ml-4 space-y-1">
            {content.contact.email && (
              <div>
                <span className="text-green-400">email:</span>{' '}
                <a href={`mailto:${content.contact.email}`} className="text-blue-400 hover:underline">
                  {content.contact.email}
                </a>
              </div>
            )}
            {content.contact.phone && (
              <div>
                <span className="text-green-400">phone:</span> {content.contact.phone}
              </div>
            )}
            {content.contact.location && (
              <div>
                <span className="text-green-400">location:</span> {content.contact.location}
              </div>
            )}
            {content.contact.github && (
              <div>
                <span className="text-green-400">github:</span>{' '}
                <a href={content.contact.github} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">
                  {content.contact.github}
                </a>
              </div>
            )}
            {content.contact.linkedin && (
              <div>
                <span className="text-green-400">linkedin:</span>{' '}
                <a href={content.contact.linkedin} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">
                  {content.contact.linkedin}
                </a>
              </div>
            )}
            {content.contact.website && (
              <div>
                <span className="text-green-400">website:</span>{' '}
                <a href={content.contact.website} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">
                  {content.contact.website}
                </a>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Summary */}
      {content.summary && (
        <section className="bg-slate-800 border border-cyan-500 rounded-lg p-6 mb-6">
          <div className="text-cyan-400 mb-2">
            <span className="text-gray-500">$</span> cat about.txt
          </div>
          <p className="text-gray-300 leading-relaxed ml-4">{content.summary}</p>
        </section>
      )}

      {/* Skills - Tech focused */}
      {(content.skills.technical?.length || content.skills.languages?.length || content.skills.frameworks?.length || content.skills.tools?.length) && (
        <section className="bg-slate-800 border border-purple-500 rounded-lg p-6 mb-6">
          <div className="text-purple-400 mb-4">
            <span className="text-gray-500">$</span> ls -la ./skills/
          </div>
          <div className="ml-4 space-y-3 text-sm">
            {content.skills.technical && content.skills.technical.length > 0 && (
              <div>
                <div className="text-yellow-400 mb-1">drwxr-xr-x technical/</div>
                <div className="ml-4 flex flex-wrap gap-2">
                  {content.skills.technical.map((skill, idx) => (
                    <span key={idx} className="bg-slate-700 text-green-400 px-3 py-1 rounded border border-green-500/30">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {content.skills.languages && content.skills.languages.length > 0 && (
              <div>
                <div className="text-yellow-400 mb-1">drwxr-xr-x languages/</div>
                <div className="ml-4 flex flex-wrap gap-2">
                  {content.skills.languages.map((skill, idx) => (
                    <span key={idx} className="bg-slate-700 text-blue-400 px-3 py-1 rounded border border-blue-500/30">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {content.skills.frameworks && content.skills.frameworks.length > 0 && (
              <div>
                <div className="text-yellow-400 mb-1">drwxr-xr-x frameworks/</div>
                <div className="ml-4 flex flex-wrap gap-2">
                  {content.skills.frameworks.map((skill, idx) => (
                    <span key={idx} className="bg-slate-700 text-purple-400 px-3 py-1 rounded border border-purple-500/30">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {content.skills.tools && content.skills.tools.length > 0 && (
              <div>
                <div className="text-yellow-400 mb-1">drwxr-xr-x tools/</div>
                <div className="ml-4 flex flex-wrap gap-2">
                  {content.skills.tools.map((skill, idx) => (
                    <span key={idx} className="bg-slate-700 text-cyan-400 px-3 py-1 rounded border border-cyan-500/30">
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
        <section className="bg-slate-800 border border-orange-500 rounded-lg p-6 mb-6">
          <div className="text-orange-400 mb-4">
            <span className="text-gray-500">$</span> git log --experience
          </div>
          <div className="ml-4 space-y-6">
            {content.experience.map((exp) => (
              <div key={exp.id} className="border-l-2 border-orange-500 pl-4">
                <div className="text-yellow-400 text-sm mb-1">
                  commit {exp.id.substring(0, 8)}
                </div>
                <div className="mb-2">
                  <h3 className="text-lg font-bold text-white">{exp.position}</h3>
                  <p className="text-orange-400">{exp.company}</p>
                  <div className="text-xs text-gray-400 mt-1">
                    {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                    {exp.location && ` • ${exp.location}`}
                  </div>
                </div>
                {exp.description && exp.description.length > 0 && (
                  <ul className="space-y-1 text-sm text-gray-300 mb-2">
                    {exp.description.map((item, i) => (
                      <li key={i} className="flex">
                        <span className="text-green-500 mr-2">+</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {exp.technologies && exp.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-2">
                    {exp.technologies.map((tech, i) => (
                      <span key={i} className="bg-slate-700 text-cyan-400 px-2 py-1 rounded text-xs border border-cyan-500/30">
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
        <section className="bg-slate-800 border border-pink-500 rounded-lg p-6 mb-6">
          <div className="text-pink-400 mb-4">
            <span className="text-gray-500">$</span> npm run projects
          </div>
          <div className="ml-4 space-y-4">
            {content.projects.map((project) => (
              <div key={project.id} className="border border-slate-700 rounded p-4">
                <h3 className="text-lg font-bold text-white mb-2">📦 {project.name}</h3>
                <p className="text-gray-300 text-sm mb-3">{project.description}</p>
                {project.highlights && project.highlights.length > 0 && (
                  <ul className="space-y-1 text-sm text-gray-400 mb-3">
                    {project.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex">
                        <span className="text-green-500 mr-2">✓</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {project.technologies && project.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-3">
                    {project.technologies.map((tech, idx) => (
                      <span key={idx} className="bg-slate-900 text-pink-400 px-2 py-1 rounded text-xs border border-pink-500/30">
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
                <div className="flex gap-3 text-xs">
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">
                      🔗 Demo
                    </a>
                  )}
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">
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
        <section className="bg-slate-800 border border-indigo-500 rounded-lg p-6">
          <div className="text-indigo-400 mb-4">
            <span className="text-gray-500">$</span> cat education.json
          </div>
          <div className="ml-4 space-y-4">
            {content.education.map((edu, idx) => (
              <div key={edu.id} className="text-sm">
                <div className="text-gray-500">{'{'}</div>
                <div className="ml-4">
                  <div>
                    <span className="text-cyan-400">"degree"</span>: <span className="text-green-400">"{edu.degree}{edu.field && ` in ${edu.field}`}"</span>,
                  </div>
                  <div>
                    <span className="text-cyan-400">"institution"</span>: <span className="text-green-400">"{edu.institution}"</span>,
                  </div>
                  <div>
                    <span className="text-cyan-400">"period"</span>: <span className="text-green-400">"{edu.startDate} - {edu.endDate}"</span>
                    {(edu.location || edu.gpa) && ','}
                  </div>
                  {edu.location && (
                    <div>
                      <span className="text-cyan-400">"location"</span>: <span className="text-green-400">"{edu.location}"</span>
                      {edu.gpa && ','}
                    </div>
                  )}
                  {edu.gpa && (
                    <div>
                      <span className="text-cyan-400">"gpa"</span>: <span className="text-green-400">"{edu.gpa}"</span>
                    </div>
                  )}
                  {edu.achievements && edu.achievements.length > 0 && (
                    <div>
                      <span className="text-cyan-400">"achievements"</span>: [
                      <div className="ml-4">
                        {edu.achievements.map((achievement, i) => (
                          <div key={i}>
                            <span className="text-green-400">"{achievement}"</span>
                            {i < edu.achievements!.length - 1 && ','}
                          </div>
                        ))}
                      </div>
                      ]
                    </div>
                  )}
                </div>
                <div className="text-gray-500">{'}'}{idx < content.education.length - 1 && ','}</div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}


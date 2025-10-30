import { ResumeContent } from '@/lib/types';

interface TemplateProps {
  content: ResumeContent;
}

export default function ExecutiveTemplate({ content }: TemplateProps) {
  return (
    <div className="max-w-4xl mx-auto bg-white shadow-2xl" id="resume-content">
      {/* Elegant header with sidebar layout */}
      <div className="flex">
        {/* Left sidebar - Contact & Skills */}
        <aside className="w-1/3 bg-slate-800 text-white p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2 leading-tight">{content.contact.name}</h1>
            <div className="h-1 w-16 bg-amber-500 mb-6"></div>
          </div>

          {/* Contact */}
          <section className="mb-8">
            <h2 className="text-sm font-bold uppercase tracking-wider text-amber-400 mb-3">Contact</h2>
            <div className="space-y-2 text-sm">
              {content.contact.email && (
                <div>
                  <a href={`mailto:${content.contact.email}`} className="hover:text-amber-400 break-words">
                    {content.contact.email}
                  </a>
                </div>
              )}
              {content.contact.phone && <div>{content.contact.phone}</div>}
              {content.contact.location && <div>{content.contact.location}</div>}
              {content.contact.linkedin && (
                <div>
                  <a href={content.contact.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-amber-400">
                    LinkedIn Profile
                  </a>
                </div>
              )}
              {content.contact.github && (
                <div>
                  <a href={content.contact.github} target="_blank" rel="noopener noreferrer" className="hover:text-amber-400">
                    GitHub
                  </a>
                </div>
              )}
              {content.contact.website && (
                <div>
                  <a href={content.contact.website} target="_blank" rel="noopener noreferrer" className="hover:text-amber-400">
                    Website
                  </a>
                </div>
              )}
            </div>
          </section>

          {/* Skills */}
          {(content.skills.technical?.length || content.skills.languages?.length || content.skills.frameworks?.length || content.skills.tools?.length) && (
            <section className="mb-8">
              <h2 className="text-sm font-bold uppercase tracking-wider text-amber-400 mb-3">Expertise</h2>
              <div className="space-y-4 text-sm">
                {content.skills.technical && content.skills.technical.length > 0 && (
                  <div>
                    <h3 className="font-semibold mb-2 text-amber-300">Technical</h3>
                    <div className="space-y-1">
                      {content.skills.technical.map((skill, idx) => (
                        <div key={idx} className="text-gray-300">• {skill}</div>
                      ))}
                    </div>
                  </div>
                )}
                {content.skills.languages && content.skills.languages.length > 0 && (
                  <div>
                    <h3 className="font-semibold mb-2 text-amber-300">Languages</h3>
                    <div className="space-y-1">
                      {content.skills.languages.map((skill, idx) => (
                        <div key={idx} className="text-gray-300">• {skill}</div>
                      ))}
                    </div>
                  </div>
                )}
                {content.skills.frameworks && content.skills.frameworks.length > 0 && (
                  <div>
                    <h3 className="font-semibold mb-2 text-amber-300">Frameworks</h3>
                    <div className="space-y-1">
                      {content.skills.frameworks.map((skill, idx) => (
                        <div key={idx} className="text-gray-300">• {skill}</div>
                      ))}
                    </div>
                  </div>
                )}
                {content.skills.tools && content.skills.tools.length > 0 && (
                  <div>
                    <h3 className="font-semibold mb-2 text-amber-300">Tools</h3>
                    <div className="space-y-1">
                      {content.skills.tools.map((skill, idx) => (
                        <div key={idx} className="text-gray-300">• {skill}</div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </section>
          )}
        </aside>

        {/* Main content area */}
        <main className="w-2/3 p-8">
          {/* Summary */}
          {content.summary && (
            <section className="mb-8">
              <h2 className="text-xl font-bold text-slate-800 mb-3 pb-2 border-b-2 border-amber-500">
                Executive Summary
              </h2>
              <p className="text-gray-700 leading-relaxed">{content.summary}</p>
            </section>
          )}

          {/* Experience */}
          {content.experience && content.experience.length > 0 && (
            <section className="mb-8">
              <h2 className="text-xl font-bold text-slate-800 mb-4 pb-2 border-b-2 border-amber-500">
                Professional Experience
              </h2>
              <div className="space-y-6">
                {content.experience.map((exp) => (
                  <div key={exp.id}>
                    <div className="mb-2">
                      <h3 className="text-lg font-bold text-slate-900">{exp.position}</h3>
                      <div className="flex justify-between items-baseline">
                        <p className="text-amber-700 font-semibold">{exp.company}</p>
                        <p className="text-sm text-gray-600">
                          {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                        </p>
                      </div>
                      {exp.location && <p className="text-sm text-gray-600">{exp.location}</p>}
                    </div>
                    {exp.description && exp.description.length > 0 && (
                      <ul className="space-y-1 text-gray-700 text-sm">
                        {exp.description.map((item, i) => (
                          <li key={i} className="flex">
                            <span className="text-amber-600 mr-2">▸</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {exp.technologies && exp.technologies.length > 0 && (
                      <div className="mt-2">
                        <span className="text-xs font-semibold text-gray-600">Technologies: </span>
                        <span className="text-xs text-gray-600">{exp.technologies.join(', ')}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Projects */}
          {content.projects && content.projects.length > 0 && (
            <section className="mb-8">
              <h2 className="text-xl font-bold text-slate-800 mb-4 pb-2 border-b-2 border-amber-500">
                Key Projects
              </h2>
              <div className="space-y-4">
                {content.projects.map((project) => (
                  <div key={project.id}>
                    <h3 className="text-lg font-bold text-slate-900">{project.name}</h3>
                    <p className="text-gray-700 text-sm mb-2">{project.description}</p>
                    {project.highlights && project.highlights.length > 0 && (
                      <ul className="space-y-1 text-sm text-gray-700 mb-2">
                        {project.highlights.map((highlight, idx) => (
                          <li key={idx} className="flex">
                            <span className="text-amber-600 mr-2">▸</span>
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {project.technologies && project.technologies.length > 0 && (
                      <div className="mb-2">
                        <span className="text-xs font-semibold text-gray-600">Tech Stack: </span>
                        <span className="text-xs text-gray-600">{project.technologies.join(', ')}</span>
                      </div>
                    )}
                    <div className="flex gap-3 text-xs">
                      {project.link && (
                        <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-amber-700 hover:underline font-medium">
                          View Project →
                        </a>
                      )}
                      {project.github && (
                        <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-amber-700 hover:underline font-medium">
                          Source Code →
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
            <section>
              <h2 className="text-xl font-bold text-slate-800 mb-4 pb-2 border-b-2 border-amber-500">
                Education
              </h2>
              <div className="space-y-4">
                {content.education.map((edu) => (
                  <div key={edu.id}>
                    <h3 className="text-lg font-bold text-slate-900">
                      {edu.degree}
                      {edu.field && ` in ${edu.field}`}
                    </h3>
                    <div className="flex justify-between items-baseline">
                      <p className="text-amber-700 font-semibold">{edu.institution}</p>
                      <p className="text-sm text-gray-600">{edu.startDate} - {edu.endDate}</p>
                    </div>
                    {edu.location && <p className="text-sm text-gray-600">{edu.location}</p>}
                    {edu.gpa && <p className="text-sm text-gray-700 mt-1">GPA: {edu.gpa}</p>}
                    {edu.achievements && edu.achievements.length > 0 && (
                      <ul className="mt-2 space-y-1 text-sm text-gray-700">
                        {edu.achievements.map((achievement, idx) => (
                          <li key={idx} className="flex">
                            <span className="text-amber-600 mr-2">▸</span>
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
        </main>
      </div>
    </div>
  );
}


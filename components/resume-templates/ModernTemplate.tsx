import { ResumeContent } from '@/lib/types';
import { formatUrlForDisplay } from '@/lib/utils/format-url';

interface TemplateProps {
  content: ResumeContent;
}

export default function ModernTemplate({ content }: TemplateProps) {
  return (
    <div
      className="max-w-4xl mx-auto bg-gradient-to-br from-slate-50 via-sky-50 to-cyan-50 p-10 shadow-xl"
      id="resume-content"
      style={{ backgroundImage: 'linear-gradient(135deg, #f8fafc 0%, #f0f9ff 50%, #ecfeff 100%)' }}
    >
      {/* Header */}
      <header
        className="bg-gradient-to-r from-sky-600 via-cyan-600 to-teal-600 text-white p-8 rounded-2xl mb-8"
        style={{ backgroundImage: 'linear-gradient(to right, #0284c7, #0891b2, #0d9488)', boxShadow: '0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)', filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.08))', WebkitPrintColorAdjust: 'exact', backgroundClip: 'padding-box' }}
      >
        <h1 className="text-[2.75rem] font-bold mb-4 tracking-tight leading-tight">{content.contact.name}</h1>
        <div className="flex flex-wrap gap-4 text-sm">
          {content.contact.email && (
            <a href={`mailto:${content.contact.email}`} className="hover:text-cyan-100 transition-colors font-medium">
              {content.contact.email}
            </a>
          )}
          {content.contact.phone && <span className="font-medium">{content.contact.phone}</span>}
          {content.contact.location && <span className="font-medium">{content.contact.location}</span>}
          {content.contact.linkedin && (
            <a
              href={content.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-100 transition-colors font-medium"
            >
              {formatUrlForDisplay(content.contact.linkedin)}
            </a>
          )}
          {content.contact.github && (
            <a
              href={content.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-100 transition-colors font-medium"
            >
              {formatUrlForDisplay(content.contact.github)}
            </a>
          )}
        </div>
      </header>

      {/* Summary */}
      {content.summary && (
        <section className="bg-white p-7 rounded-xl mb-7 border-l-4 border-sky-500"
          style={{ boxShadow: '0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)', filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.08))', WebkitPrintColorAdjust: 'exact', backgroundClip: 'padding-box' }}>
          <h2 className="text-2xl font-bold text-slate-800 mb-4">
            About Me
          </h2>
          <p className="text-slate-700 leading-relaxed text-[15px]">{content.summary}</p>
        </section>
      )}

      {/* Skills */}
      {(content.skills.technical?.length || content.skills.languages?.length || content.skills.frameworks?.length || content.skills.tools?.length) && (
        <section className="bg-white p-7 rounded-xl mb-7 border-l-4 border-cyan-500"
          style={{ boxShadow: '0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)', filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.08))', WebkitPrintColorAdjust: 'exact', backgroundClip: 'padding-box' }}>
          <h2 className="text-2xl font-bold text-slate-800 mb-5">
            Skills & Expertise
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {content.skills.technical && content.skills.technical.length > 0 && (
              <div>
                <h3 className="font-bold text-slate-800 mb-3 text-sm uppercase tracking-wide">Technical Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {content.skills.technical.map((skill, idx) => (
                    <span
                      key={idx}
                      className="bg-sky-100 text-sky-800 px-3.5 py-1.5 rounded-lg text-sm font-medium border border-sky-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {content.skills.languages && content.skills.languages.length > 0 && (
              <div>
                <h3 className="font-bold text-slate-800 mb-3 text-sm uppercase tracking-wide">Languages</h3>
                <div className="flex flex-wrap gap-2">
                  {content.skills.languages.map((skill, idx) => (
                    <span
                      key={idx}
                      className="bg-cyan-100 text-cyan-800 px-3.5 py-1.5 rounded-lg text-sm font-medium border border-cyan-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {content.skills.frameworks && content.skills.frameworks.length > 0 && (
              <div>
                <h3 className="font-bold text-slate-800 mb-3 text-sm uppercase tracking-wide">Frameworks</h3>
                <div className="flex flex-wrap gap-2">
                  {content.skills.frameworks.map((skill, idx) => (
                    <span
                      key={idx}
                      className="bg-teal-100 text-teal-800 px-3.5 py-1.5 rounded-lg text-sm font-medium border border-teal-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {content.skills.tools && content.skills.tools.length > 0 && (
              <div>
                <h3 className="font-bold text-slate-800 mb-3 text-sm uppercase tracking-wide">Tools</h3>
                <div className="flex flex-wrap gap-2">
                  {content.skills.tools.map((skill, idx) => (
                    <span
                      key={idx}
                      className="bg-emerald-100 text-emerald-800 px-3.5 py-1.5 rounded-lg text-sm font-medium border border-emerald-200"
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
        <section className="bg-white p-7 rounded-xl mb-7 border-l-4 border-teal-500"
          style={{ boxShadow: '0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)', filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.08))', WebkitPrintColorAdjust: 'exact', backgroundClip: 'padding-box' }}>
          <h2 className="text-2xl font-bold text-slate-800 mb-5">
            Professional Experience
          </h2>
          <div className="space-y-6">
            {content.experience.map((exp) => (
              <div key={exp.id} className="border-l-[3px] border-sky-400 pl-5 pb-6 last:pb-0">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 leading-tight">{exp.position}</h3>
                    <p className="text-lg text-sky-700 font-semibold mt-1">{exp.company}</p>
                  </div>
                  <div className="text-right text-sm text-slate-600 ml-4">
                    <p className="font-semibold whitespace-nowrap">
                      {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                    </p>
                    {exp.location && <p className="mt-0.5">{exp.location}</p>}
                  </div>
                </div>
                {exp.description && exp.description.length > 0 && (
                  <ul className="space-y-2 text-slate-700 leading-relaxed mb-3">
                    {exp.description.map((item, idx) => (
                      item && (
                        <li key={idx} className="flex">
                          <span className="text-sky-600 mr-2 mt-1.5 flex-shrink-0">•</span>
                          <span>{item}</span>
                        </li>
                      )
                    ))}
                  </ul>
                )}
                {exp.technologies && exp.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {exp.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="bg-slate-100 text-slate-700 px-3 py-1 rounded-md text-xs font-medium border border-slate-200"
                      >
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
        <section className="bg-white p-7 rounded-xl mb-7 border-l-4 border-sky-500"
          style={{ boxShadow: '0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)', filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.08))', WebkitPrintColorAdjust: 'exact', backgroundClip: 'padding-box' }}>
          <h2 className="text-2xl font-bold text-slate-800 mb-5">
            Education
          </h2>
          <div className="space-y-5">
            {content.education.map((edu) => (
              <div key={edu.id} className="border-l-[3px] border-cyan-400 pl-5">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 leading-tight">
                      {edu.degree}
                      {edu.field && ` in ${edu.field}`}
                    </h3>
                    <p className="text-cyan-700 font-semibold mt-1">{edu.institution}</p>
                  </div>
                  <div className="text-right text-sm text-slate-600 ml-4">
                    <p className="font-medium whitespace-nowrap">{edu.startDate} - {edu.endDate}</p>
                    {edu.location && <p className="mt-0.5">{edu.location}</p>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {content.projects && content.projects.length > 0 && (
        <section className="bg-white p-7 rounded-xl mb-7 border-l-4 border-teal-500"
          style={{ boxShadow: '0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)', filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.08))', WebkitPrintColorAdjust: 'exact', backgroundClip: 'padding-box' }}>
          <h2 className="text-2xl font-bold text-slate-800 mb-5">
            Featured Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {content.projects.map((project) => (
              <div key={project.id} className="border-2 border-slate-200 rounded-xl p-5 hover:border-sky-300 transition-colors bg-gradient-to-br from-white to-slate-50">
                <h3 className="text-lg font-bold text-slate-900 mb-2 leading-tight">
                  {project.name}
                </h3>
                <p className="text-slate-700 text-sm mb-3 leading-relaxed">{project.description}</p>
                {project.technologies && project.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {project.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="bg-sky-100 text-sky-800 px-2.5 py-1 rounded-md text-xs font-medium border border-sky-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
                <div className="flex gap-4 text-sm">
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sky-700 hover:text-sky-800 font-semibold transition-colors"
                    >
                      View Project →
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-teal-700 hover:text-teal-800 font-semibold transition-colors"
                    >
                      View Code →
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}


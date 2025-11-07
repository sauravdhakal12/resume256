import { ResumeContent } from '@/lib/types';
import { formatUrlForDisplay } from '@/lib/utils/format-url';

interface TemplateProps {
  content: ResumeContent;
}

export default function NeonTemplate({ content }: TemplateProps) {
  return (
    <div className="max-w-4xl mx-auto bg-black text-white p-10 shadow-2xl" id="resume-content"
      style={{ boxShadow: '0 0 60px rgba(236, 72, 153, 0.3)', filter: 'drop-shadow(0 0 40px rgba(236, 72, 153, 0.2))', WebkitPrintColorAdjust: 'exact', backgroundClip: 'padding-box' }}>
      {/* Neon Header */}
      <header className="relative bg-slate-950 border-4 border-pink-500 p-9 mb-8"
        style={{ boxShadow: '0 0 30px rgba(236, 72, 153, 0.6), inset 0 0 30px rgba(236, 72, 153, 0.1)', filter: 'drop-shadow(0 0 20px rgba(236, 72, 153, 0.4))', WebkitPrintColorAdjust: 'exact', backgroundClip: 'padding-box' }}>
        <div className="text-center">
          <h1 className="text-[4rem] font-black mb-5 tracking-tight leading-none uppercase text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500" style={{ textShadow: '0 0 40px rgba(236, 72, 153, 0.8)' }}>
            {content.contact.name}
          </h1>
          
          <div className="flex flex-wrap justify-center gap-5 text-sm font-bold">
            {content.contact.email && (
              <a href={`mailto:${content.contact.email}`} className="text-pink-400 hover:text-pink-300 transition-colors" style={{ textShadow: '0 0 10px rgba(236, 72, 153, 0.8)' }}>
                {content.contact.email}
              </a>
            )}
            {content.contact.phone && (
              <span className="text-cyan-400" style={{ textShadow: '0 0 10px rgba(34, 211, 238, 0.8)' }}>
                {content.contact.phone}
              </span>
            )}
            {content.contact.location && (
              <span className="text-purple-400" style={{ textShadow: '0 0 10px rgba(168, 85, 247, 0.8)' }}>
                {content.contact.location}
              </span>
            )}
          </div>
          
          <div className="flex justify-center gap-4 mt-5">
            {content.contact.linkedin && (
              <a href={content.contact.linkedin} target="_blank" rel="noopener noreferrer" className="bg-pink-500 text-black px-6 py-3 font-black text-sm hover:bg-pink-400 transition-colors"
                style={{ boxShadow: '0 0 20px rgba(236, 72, 153, 0.8)', filter: 'drop-shadow(0 0 15px rgba(236, 72, 153, 0.6))', WebkitPrintColorAdjust: 'exact' }}>
                {formatUrlForDisplay(content.contact.linkedin).toUpperCase()}
              </a>
            )}
            {content.contact.github && (
              <a href={content.contact.github} target="_blank" rel="noopener noreferrer" className="bg-cyan-500 text-black px-6 py-3 font-black text-sm hover:bg-cyan-400 transition-colors"
                style={{ boxShadow: '0 0 20px rgba(34, 211, 238, 0.8)', filter: 'drop-shadow(0 0 15px rgba(34, 211, 238, 0.6))', WebkitPrintColorAdjust: 'exact' }}>
                {formatUrlForDisplay(content.contact.github).toUpperCase()}
              </a>
            )}
            {content.contact.website && (
              <a href={content.contact.website} target="_blank" rel="noopener noreferrer" className="bg-purple-500 text-black px-6 py-3 font-black text-sm hover:bg-purple-400 transition-colors"
                style={{ boxShadow: '0 0 20px rgba(168, 85, 247, 0.8)', filter: 'drop-shadow(0 0 15px rgba(168, 85, 247, 0.6))', WebkitPrintColorAdjust: 'exact' }}>
                {formatUrlForDisplay(content.contact.website).toUpperCase()}
              </a>
            )}
          </div>
        </div>
      </header>

      {/* Summary */}
      {content.summary && (
        <section className="bg-slate-950 border-l-8 border-pink-500 p-8 mb-8"
          style={{ boxShadow: '0 0 20px rgba(236, 72, 153, 0.3)', filter: 'drop-shadow(0 0 15px rgba(236, 72, 153, 0.2))', WebkitPrintColorAdjust: 'exact', backgroundClip: 'padding-box' }}>
          <h2 className="text-3xl font-black text-pink-500 mb-5 uppercase tracking-wider" style={{ textShadow: '0 0 20px rgba(236, 72, 153, 0.8)' }}>
            PROFILE
          </h2>
          <p className="text-slate-200 leading-relaxed text-base">{content.summary}</p>
        </section>
      )}

      {/* Skills */}
      {(content.skills.technical?.length || content.skills.languages?.length || content.skills.frameworks?.length || content.skills.tools?.length) && (
        <section className="bg-slate-950 border-l-8 border-cyan-500 p-8 mb-8"
          style={{ boxShadow: '0 0 20px rgba(34, 211, 238, 0.3)', filter: 'drop-shadow(0 0 15px rgba(34, 211, 238, 0.2))', WebkitPrintColorAdjust: 'exact', backgroundClip: 'padding-box' }}>
          <h2 className="text-3xl font-black text-cyan-500 mb-6 uppercase tracking-wider" style={{ textShadow: '0 0 20px rgba(34, 211, 238, 0.8)' }}>
            SKILLS
          </h2>
          <div className="space-y-6">
            {content.skills.technical && content.skills.technical.length > 0 && (
              <div>
                <h3 className="text-pink-400 font-black mb-4 text-base uppercase tracking-wider" style={{ textShadow: '0 0 10px rgba(236, 72, 153, 0.6)' }}>
                  TECHNICAL
                </h3>
                <div className="flex flex-wrap gap-3">
                  {content.skills.technical.map((skill, idx) => (
                    <span key={idx} className="bg-black text-pink-400 px-5 py-2 border-2 border-pink-500 text-sm font-black uppercase"
                      style={{ boxShadow: '0 0 15px rgba(236, 72, 153, 0.6)', filter: 'drop-shadow(0 0 10px rgba(236, 72, 153, 0.4))', WebkitPrintColorAdjust: 'exact' }}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {content.skills.languages && content.skills.languages.length > 0 && (
              <div>
                <h3 className="text-cyan-400 font-black mb-4 text-base uppercase tracking-wider" style={{ textShadow: '0 0 10px rgba(34, 211, 238, 0.6)' }}>
                  LANGUAGES
                </h3>
                <div className="flex flex-wrap gap-3">
                  {content.skills.languages.map((skill, idx) => (
                    <span key={idx} className="bg-black text-cyan-400 px-5 py-2 border-2 border-cyan-500 text-sm font-black uppercase"
                      style={{ boxShadow: '0 0 15px rgba(34, 211, 238, 0.6)', filter: 'drop-shadow(0 0 10px rgba(34, 211, 238, 0.4))', WebkitPrintColorAdjust: 'exact' }}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {content.skills.frameworks && content.skills.frameworks.length > 0 && (
              <div>
                <h3 className="text-purple-400 font-black mb-4 text-base uppercase tracking-wider" style={{ textShadow: '0 0 10px rgba(168, 85, 247, 0.6)' }}>
                  FRAMEWORKS
                </h3>
                <div className="flex flex-wrap gap-3">
                  {content.skills.frameworks.map((skill, idx) => (
                    <span key={idx} className="bg-black text-purple-400 px-5 py-2 border-2 border-purple-500 text-sm font-black uppercase"
                      style={{ boxShadow: '0 0 15px rgba(168, 85, 247, 0.6)', filter: 'drop-shadow(0 0 10px rgba(168, 85, 247, 0.4))', WebkitPrintColorAdjust: 'exact' }}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {content.skills.tools && content.skills.tools.length > 0 && (
              <div>
                <h3 className="text-pink-400 font-black mb-4 text-base uppercase tracking-wider" style={{ textShadow: '0 0 10px rgba(236, 72, 153, 0.6)' }}>
                  TOOLS
                </h3>
                <div className="flex flex-wrap gap-3">
                  {content.skills.tools.map((skill, idx) => (
                    <span key={idx} className="bg-black text-pink-400 px-5 py-2 border-2 border-pink-500 text-sm font-black uppercase"
                      style={{ boxShadow: '0 0 15px rgba(236, 72, 153, 0.6)', filter: 'drop-shadow(0 0 10px rgba(236, 72, 153, 0.4))', WebkitPrintColorAdjust: 'exact' }}>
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
        <section className="bg-slate-950 border-l-8 border-purple-500 p-8 mb-8"
          style={{ boxShadow: '0 0 20px rgba(168, 85, 247, 0.3)', filter: 'drop-shadow(0 0 15px rgba(168, 85, 247, 0.2))', WebkitPrintColorAdjust: 'exact', backgroundClip: 'padding-box' }}>
          <h2 className="text-3xl font-black text-purple-500 mb-7 uppercase tracking-wider" style={{ textShadow: '0 0 20px rgba(168, 85, 247, 0.8)' }}>
            EXPERIENCE
          </h2>
          <div className="space-y-8">
            {content.experience.map((exp) => (
              <div key={exp.id} className="border-4 border-pink-500/30 bg-black p-7"
                style={{ boxShadow: '0 0 15px rgba(236, 72, 153, 0.2)', filter: 'drop-shadow(0 0 10px rgba(236, 72, 153, 0.15))', WebkitPrintColorAdjust: 'exact', backgroundClip: 'padding-box' }}>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-black text-pink-400 leading-tight uppercase" style={{ textShadow: '0 0 15px rgba(236, 72, 153, 0.6)' }}>
                      {exp.position}
                    </h3>
                    <p className="text-cyan-400 font-black mt-2 text-lg" style={{ textShadow: '0 0 10px rgba(34, 211, 238, 0.6)' }}>
                      {exp.company}
                    </p>
                  </div>
                  <div className="text-right text-sm text-purple-400 font-bold ml-4" style={{ textShadow: '0 0 10px rgba(168, 85, 247, 0.6)' }}>
                    <p className="whitespace-nowrap">
                      {exp.startDate} - {exp.current ? 'PRESENT' : exp.endDate}
                    </p>
                    {exp.location && <p className="mt-1">{exp.location}</p>}
                  </div>
                </div>
                {exp.description && exp.description.length > 0 && (
                  <ul className="space-y-2 text-sm text-slate-300 mb-4 leading-relaxed">
                    {exp.description.map((item, i) => (
                      <li key={i} className="flex">
                        <span className="text-pink-500 mr-3 mt-0.5 flex-shrink-0 font-black">▸</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {exp.technologies && exp.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-4">
                    {exp.technologies.map((tech, i) => (
                      <span key={i} className="bg-slate-950 text-cyan-400 px-3 py-1 border border-cyan-500/50 text-xs font-bold"
                        style={{ boxShadow: '0 0 10px rgba(34, 211, 238, 0.3)', filter: 'drop-shadow(0 0 8px rgba(34, 211, 238, 0.2))', WebkitPrintColorAdjust: 'exact' }}>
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
        <section className="bg-slate-950 border-l-8 border-pink-500 p-8 mb-8"
          style={{ boxShadow: '0 0 20px rgba(236, 72, 153, 0.3)', filter: 'drop-shadow(0 0 15px rgba(236, 72, 153, 0.2))', WebkitPrintColorAdjust: 'exact', backgroundClip: 'padding-box' }}>
          <h2 className="text-3xl font-black text-pink-500 mb-7 uppercase tracking-wider" style={{ textShadow: '0 0 20px rgba(236, 72, 153, 0.8)' }}>
            PROJECTS
          </h2>
          <div className="space-y-7">
            {content.projects.map((project) => (
              <div key={project.id} className="border-4 border-cyan-500/30 bg-black p-7"
                style={{ boxShadow: '0 0 15px rgba(34, 211, 238, 0.2)', filter: 'drop-shadow(0 0 10px rgba(34, 211, 238, 0.15))', WebkitPrintColorAdjust: 'exact', backgroundClip: 'padding-box' }}>
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-black text-cyan-400 uppercase" style={{ textShadow: '0 0 15px rgba(34, 211, 238, 0.6)' }}>
                    {project.name}
                  </h3>
                  <div className="flex gap-3 text-xs font-black ml-4">
                    {project.link && (
                      <a href={project.link} target="_blank" rel="noopener noreferrer" className="bg-pink-500 text-black px-4 py-2 hover:bg-pink-400 transition-colors"
                        style={{ boxShadow: '0 0 15px rgba(236, 72, 153, 0.6)', filter: 'drop-shadow(0 0 10px rgba(236, 72, 153, 0.4))', WebkitPrintColorAdjust: 'exact' }}>
                        DEMO
                      </a>
                    )}
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="bg-cyan-500 text-black px-4 py-2 hover:bg-cyan-400 transition-colors"
                        style={{ boxShadow: '0 0 15px rgba(34, 211, 238, 0.6)', filter: 'drop-shadow(0 0 10px rgba(34, 211, 238, 0.4))', WebkitPrintColorAdjust: 'exact' }}>
                        CODE
                      </a>
                    )}
                  </div>
                </div>
                <p className="text-slate-300 text-sm mb-4 leading-relaxed">{project.description}</p>
                {project.highlights && project.highlights.length > 0 && (
                  <ul className="space-y-2 text-sm text-slate-300 mb-4 leading-relaxed">
                    {project.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex">
                        <span className="text-purple-500 mr-3 mt-0.5 flex-shrink-0 font-black">▸</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {project.technologies && project.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, idx) => (
                      <span key={idx} className="bg-slate-950 text-purple-400 px-3 py-1 border border-purple-500/50 text-xs font-bold"
                        style={{ boxShadow: '0 0 10px rgba(168, 85, 247, 0.3)', filter: 'drop-shadow(0 0 8px rgba(168, 85, 247, 0.2))', WebkitPrintColorAdjust: 'exact' }}>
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
        <section className="bg-slate-950 border-l-8 border-cyan-500 p-8"
          style={{ boxShadow: '0 0 20px rgba(34, 211, 238, 0.3)', filter: 'drop-shadow(0 0 15px rgba(34, 211, 238, 0.2))', WebkitPrintColorAdjust: 'exact', backgroundClip: 'padding-box' }}>
          <h2 className="text-3xl font-black text-cyan-500 mb-7 uppercase tracking-wider" style={{ textShadow: '0 0 20px rgba(34, 211, 238, 0.8)' }}>
            EDUCATION
          </h2>
          <div className="space-y-7">
            {content.education.map((edu) => (
              <div key={edu.id} className="border-4 border-purple-500/30 bg-black p-7"
                style={{ boxShadow: '0 0 15px rgba(168, 85, 247, 0.2)', filter: 'drop-shadow(0 0 10px rgba(168, 85, 247, 0.15))', WebkitPrintColorAdjust: 'exact', backgroundClip: 'padding-box' }}>
                <h3 className="text-xl font-black text-purple-400 leading-tight uppercase" style={{ textShadow: '0 0 15px rgba(168, 85, 247, 0.6)' }}>
                  {edu.degree}{edu.field && ` IN ${edu.field}`}
                </h3>
                <p className="text-pink-400 font-black mt-2" style={{ textShadow: '0 0 10px rgba(236, 72, 153, 0.6)' }}>
                  {edu.institution}
                </p>
                <div className="text-sm text-cyan-400 mt-2 font-bold" style={{ textShadow: '0 0 10px rgba(34, 211, 238, 0.6)' }}>
                  {edu.startDate} - {edu.endDate}
                  {edu.location && ` | ${edu.location}`}
                </div>
                {edu.gpa && <p className="text-pink-400 text-sm mt-2 font-bold">GPA: {edu.gpa}</p>}
                {edu.achievements && edu.achievements.length > 0 && (
                  <ul className="mt-4 space-y-2 text-sm text-slate-300 leading-relaxed">
                    {edu.achievements.map((achievement, idx) => (
                      <li key={idx} className="flex">
                        <span className="text-cyan-500 mr-3 font-black">▸</span>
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


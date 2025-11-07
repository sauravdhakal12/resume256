import { ResumeContent } from '@/lib/types';
import { formatUrlForDisplay } from '@/lib/utils/format-url';

interface TemplateProps {
  content: ResumeContent;
}

export default function StartupTemplate({ content }: TemplateProps) {
  return (
    <div className="max-w-4xl mx-auto bg-gradient-to-br from-white via-indigo-50/30 to-purple-50/30 p-10 shadow-2xl" id="resume-content">
      {/* Startup-style Header - Modern and Energetic */}
      <header className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white p-8 rounded-2xl mb-8 shadow-xl">
        <h1 className="text-[3rem] font-black mb-4 tracking-tight leading-tight">
          {content.contact.name}
        </h1>
        
        <div className="flex flex-wrap gap-4 text-sm font-semibold">
          {content.contact.email && (
            <a href={`mailto:${content.contact.email}`} className="hover:text-indigo-100 transition-colors">
              ✉ {content.contact.email}
            </a>
          )}
          {content.contact.phone && <span>📱 {content.contact.phone}</span>}
          {content.contact.location && <span>📍 {content.contact.location}</span>}
        </div>
        
        <div className="flex gap-3 mt-4">
          {content.contact.linkedin && (
            <a href={content.contact.linkedin} target="_blank" rel="noopener noreferrer" className="bg-white/20 backdrop-blur-sm px-5 py-2 rounded-full font-bold text-sm hover:bg-white/30 transition-colors">
              {formatUrlForDisplay(content.contact.linkedin)}
            </a>
          )}
          {content.contact.github && (
            <a href={content.contact.github} target="_blank" rel="noopener noreferrer" className="bg-white/20 backdrop-blur-sm px-5 py-2 rounded-full font-bold text-sm hover:bg-white/30 transition-colors">
              {formatUrlForDisplay(content.contact.github)}
            </a>
          )}
          {content.contact.website && (
            <a href={content.contact.website} target="_blank" rel="noopener noreferrer" className="bg-white/20 backdrop-blur-sm px-5 py-2 rounded-full font-bold text-sm hover:bg-white/30 transition-colors">
              {formatUrlForDisplay(content.contact.website)}
            </a>
          )}
        </div>
      </header>

      {/* About Me */}
      {content.summary && (
        <section className="bg-white p-7 rounded-2xl mb-8 border-l-4 border-indigo-500"
          style={{ boxShadow: '0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)', filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.08))', WebkitPrintColorAdjust: 'exact', backgroundClip: 'padding-box' }}>
          <h2 className="text-xl font-black text-indigo-600 mb-4 uppercase tracking-wide flex items-center">
            <span className="inline-block w-2 h-8 bg-indigo-500 mr-3 rounded-full"></span>
            About Me
          </h2>
          <p className="text-slate-800 leading-relaxed">{content.summary}</p>
        </section>
      )}

      {/* Skills */}
      {(content.skills.technical?.length || content.skills.languages?.length || content.skills.frameworks?.length || content.skills.tools?.length) && (
        <section className="bg-white p-7 rounded-2xl mb-8 border-l-4 border-purple-500"
          style={{ boxShadow: '0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)', filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.08))', WebkitPrintColorAdjust: 'exact', backgroundClip: 'padding-box' }}>
          <h2 className="text-xl font-black text-purple-600 mb-6 uppercase tracking-wide flex items-center">
            <span className="inline-block w-2 h-8 bg-purple-500 mr-3 rounded-full"></span>
            Skills & Technologies
          </h2>
          <div className="space-y-5">
            {content.skills.technical && content.skills.technical.length > 0 && (
              <div>
                <h3 className="text-indigo-600 font-bold mb-3 text-sm uppercase tracking-wider">Core Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {content.skills.technical.map((skill, idx) => (
                    <span key={idx} className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-4 py-2 rounded-full text-sm font-bold"
                      style={{ boxShadow: '0 1px 2px rgba(0,0,0,0.06)', filter: 'drop-shadow(0 1px 1px rgba(0,0,0,0.06))' }}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {content.skills.languages && content.skills.languages.length > 0 && (
              <div>
                <h3 className="text-purple-600 font-bold mb-3 text-sm uppercase tracking-wider">Languages</h3>
                <div className="flex flex-wrap gap-2">
                  {content.skills.languages.map((skill, idx) => (
                    <span key={idx} className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-bold"
                      style={{ boxShadow: '0 1px 2px rgba(0,0,0,0.06)', filter: 'drop-shadow(0 1px 1px rgba(0,0,0,0.06))' }}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {content.skills.frameworks && content.skills.frameworks.length > 0 && (
              <div>
                <h3 className="text-pink-600 font-bold mb-3 text-sm uppercase tracking-wider">Frameworks</h3>
                <div className="flex flex-wrap gap-2">
                  {content.skills.frameworks.map((skill, idx) => (
                    <span key={idx} className="bg-gradient-to-r from-pink-500 to-rose-500 text-white px-4 py-2 rounded-full text-sm font-bold"
                      style={{ boxShadow: '0 1px 2px rgba(0,0,0,0.06)', filter: 'drop-shadow(0 1px 1px rgba(0,0,0,0.06))' }}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {content.skills.tools && content.skills.tools.length > 0 && (
              <div>
                <h3 className="text-indigo-600 font-bold mb-3 text-sm uppercase tracking-wider">Tools</h3>
                <div className="flex flex-wrap gap-2">
                  {content.skills.tools.map((skill, idx) => (
                    <span key={idx} className="bg-gradient-to-r from-indigo-500 to-blue-500 text-white px-4 py-2 rounded-full text-sm font-bold"
                      style={{ boxShadow: '0 1px 2px rgba(0,0,0,0.06)', filter: 'drop-shadow(0 1px 1px rgba(0,0,0,0.06))' }}>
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
        <section className="bg-white p-7 rounded-2xl mb-8 border-l-4 border-pink-500"
          style={{ boxShadow: '0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)', filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.08))', WebkitPrintColorAdjust: 'exact', backgroundClip: 'padding-box' }}>
          <h2 className="text-xl font-black text-pink-600 mb-7 uppercase tracking-wide flex items-center">
            <span className="inline-block w-2 h-8 bg-pink-500 mr-3 rounded-full"></span>
            Experience
          </h2>
          <div className="space-y-7">
            {content.experience.map((exp) => (
              <div key={exp.id} className="bg-gradient-to-br from-indigo-50 to-purple-50 p-6 rounded-xl border-2 border-indigo-100">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-lg font-black text-slate-900 leading-tight">{exp.position}</h3>
                    <p className="text-indigo-600 font-bold mt-2 text-base">{exp.company}</p>
                  </div>
                  <div className="text-right text-sm text-slate-700 font-bold ml-4">
                    <p className="whitespace-nowrap bg-white px-3 py-1 rounded-full"
                      style={{ boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>
                      {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                    </p>
                    {exp.location && <p className="mt-2">{exp.location}</p>}
                  </div>
                </div>
                {exp.description && exp.description.length > 0 && (
                  <ul className="space-y-2 text-sm text-slate-800 mb-4 leading-relaxed">
                    {exp.description.map((item, i) => (
                      <li key={i} className="flex">
                        <span className="text-indigo-600 mr-3 mt-0.5 flex-shrink-0 font-black text-base">→</span>
                        <span className="font-medium">{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {exp.technologies && exp.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-4">
                    {exp.technologies.map((tech, i) => (
                      <span key={i} className="bg-white text-purple-700 px-3 py-1 rounded-full text-xs font-bold border-2 border-purple-200"
                        style={{ boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>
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
        <section className="bg-white p-7 rounded-2xl mb-8 border-l-4 border-indigo-500"
          style={{ boxShadow: '0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)', filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.08))', WebkitPrintColorAdjust: 'exact', backgroundClip: 'padding-box' }}>
          <h2 className="text-xl font-black text-indigo-600 mb-7 uppercase tracking-wide flex items-center">
            <span className="inline-block w-2 h-8 bg-indigo-500 mr-3 rounded-full"></span>
            Projects
          </h2>
          <div className="space-y-6">
            {content.projects.map((project) => (
              <div key={project.id} className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-xl border-2 border-purple-100">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-lg font-black text-slate-900">{project.name}</h3>
                  <div className="flex gap-2 text-xs font-bold ml-4">
                    {project.link && (
                      <a href={project.link} target="_blank" rel="noopener noreferrer" className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-4 py-2 rounded-full"
                        style={{ boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -2px rgba(0,0,0,0.1)', filter: 'drop-shadow(0 6px 10px rgba(0,0,0,0.12))' }}>
                        Demo
                      </a>
                    )}
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-full"
                        style={{ boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -2px rgba(0,0,0,0.1)', filter: 'drop-shadow(0 6px 10px rgba(0,0,0,0.12))' }}>
                        Code
                      </a>
                    )}
                  </div>
                </div>
                <p className="text-slate-800 text-sm mb-4 leading-relaxed font-medium">{project.description}</p>
                {project.highlights && project.highlights.length > 0 && (
                  <ul className="space-y-2 text-sm text-slate-800 mb-4 leading-relaxed">
                    {project.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex">
                        <span className="text-purple-600 mr-3 mt-0.5 flex-shrink-0 font-black text-base">✦</span>
                        <span className="font-medium">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {project.technologies && project.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, idx) => (
                      <span key={idx} className="bg-white text-indigo-700 px-3 py-1 rounded-full text-xs font-bold border-2 border-indigo-200"
                        style={{ boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>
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
        <section className="bg-white p-7 rounded-2xl border-l-4 border-purple-500"
          style={{ boxShadow: '0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)', filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.08))', WebkitPrintColorAdjust: 'exact', backgroundClip: 'padding-box' }}>
          <h2 className="text-xl font-black text-purple-600 mb-7 uppercase tracking-wide flex items-center">
            <span className="inline-block w-2 h-8 bg-purple-500 mr-3 rounded-full"></span>
            Education
          </h2>
          <div className="space-y-6">
            {content.education.map((edu) => (
              <div key={edu.id} className="bg-gradient-to-br from-pink-50 to-purple-50 p-6 rounded-xl border-2 border-pink-100">
                <h3 className="text-base font-black text-slate-900 leading-tight">
                  {edu.degree}{edu.field && ` in ${edu.field}`}
                </h3>
                <p className="text-purple-600 font-bold mt-2">{edu.institution}</p>
                <div className="text-sm text-slate-700 mt-2 font-bold">
                  <span className="bg-white px-3 py-1 rounded-full inline-block" style={{ boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)' }}>
                    {edu.startDate} - {edu.endDate}
                  </span>
                  {edu.location && <span className="ml-3">{edu.location}</span>}
                </div>
                {edu.gpa && <p className="text-indigo-600 text-sm mt-2 font-bold">GPA: {edu.gpa}</p>}
                {edu.achievements && edu.achievements.length > 0 && (
                  <ul className="mt-4 space-y-2 text-sm text-slate-800 leading-relaxed">
                    {edu.achievements.map((achievement, idx) => (
                      <li key={idx} className="flex">
                        <span className="text-pink-600 mr-3 font-black">✦</span>
                        <span className="font-medium">{achievement}</span>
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


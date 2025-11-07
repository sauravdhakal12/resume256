import { ResumeContent } from '@/lib/types';
import { formatUrlForDisplay } from '@/lib/utils/format-url';

interface TemplateProps {
  content: ResumeContent;
}

export default function AnimeTemplate({ content }: TemplateProps) {
  return (
    <div className="max-w-4xl mx-auto bg-white p-10 shadow-2xl" id="resume-content" style={{ isolation: 'isolate' }}>
      {/* Anime-style Header with Bold Typography */}
      <header className="relative bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 text-white p-9 mb-8 overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute -top-16 -right-16 w-32 h-32 bg-white/10 rounded-full"></div>
        <div className="absolute -bottom-12 -left-12 w-24 h-24 bg-white/10 rounded-full"></div>
        
        <div className="relative z-10">
          <h1 className="text-[3.5rem] font-black mb-4 tracking-tight leading-none uppercase" style={{ textShadow: '4px 4px 0px rgba(0,0,0,0.2)' }}>
            {content.contact.name}
          </h1>
          
          <div className="flex flex-wrap gap-4 text-sm font-bold">
            {content.contact.email && (
              <a href={`mailto:${content.contact.email}`} className="bg-white/20 px-4 py-2 rounded-full hover:bg-white/30 transition-colors backdrop-blur-sm">
                ✉ {content.contact.email}
              </a>
            )}
            {content.contact.phone && (
              <span className="bg-white/20 px-4 py-2 rounded-full backdrop-blur-sm">
                ☎ {content.contact.phone}
              </span>
            )}
            {content.contact.location && (
              <span className="bg-white/20 px-4 py-2 rounded-full backdrop-blur-sm">
                📍 {content.contact.location}
              </span>
            )}
          </div>
          
          <div className="flex gap-3 mt-4">
            {content.contact.linkedin && (
              <a href={content.contact.linkedin} target="_blank" rel="noopener noreferrer" className="bg-white text-rose-600 px-5 py-2 rounded-full font-bold text-sm hover:bg-rose-50 transition-colors">
                {formatUrlForDisplay(content.contact.linkedin)}
              </a>
            )}
            {content.contact.github && (
              <a href={content.contact.github} target="_blank" rel="noopener noreferrer" className="bg-white text-purple-600 px-5 py-2 rounded-full font-bold text-sm hover:bg-purple-50 transition-colors">
                {formatUrlForDisplay(content.contact.github)}
              </a>
            )}
            {content.contact.website && (
              <a href={content.contact.website} target="_blank" rel="noopener noreferrer" className="bg-white text-pink-600 px-5 py-2 rounded-full font-bold text-sm hover:bg-pink-50 transition-colors">
                {formatUrlForDisplay(content.contact.website)}
              </a>
            )}
          </div>
        </div>
      </header>

      {/* Summary */}
      {content.summary && (
        <section className="bg-gradient-to-br from-rose-50 to-pink-50 border-l-[6px] border-rose-500 p-8 mb-8 rounded-r-2xl"
          style={{ boxShadow: '0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)', filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.08))', WebkitPrintColorAdjust: 'exact', backgroundClip: 'padding-box', isolation: 'isolate' }}>
          <h2 className="text-2xl font-black text-rose-600 mb-4 uppercase tracking-wide flex items-center">
            <span className="inline-block w-3 h-8 bg-rose-500 mr-3"></span>
            Profile
          </h2>
          <p className="text-slate-800 leading-relaxed text-base font-medium">{content.summary}</p>
        </section>
      )}

      {/* Skills */}
      {(content.skills.technical?.length || content.skills.languages?.length || content.skills.frameworks?.length || content.skills.tools?.length) && (
        <section className="bg-gradient-to-br from-purple-50 to-pink-50 border-l-[6px] border-purple-500 p-8 mb-8 rounded-r-2xl"
          style={{ boxShadow: '0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)', filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.08))', WebkitPrintColorAdjust: 'exact', backgroundClip: 'padding-box', isolation: 'isolate' }}>
          <h2 className="text-2xl font-black text-purple-600 mb-6 uppercase tracking-wide flex items-center">
            <span className="inline-block w-3 h-8 bg-purple-500 mr-3"></span>
            Skills
          </h2>
          <div className="space-y-5">
            {content.skills.technical && content.skills.technical.length > 0 && (
              <div>
                <h3 className="text-rose-600 font-black mb-3 text-sm uppercase tracking-wider">★ Technical</h3>
                <div className="flex flex-wrap gap-2">
                  {content.skills.technical.map((skill, idx) => (
                    <span key={idx} className="bg-gradient-to-r from-rose-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-bold" style={{ boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)' }}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {content.skills.languages && content.skills.languages.length > 0 && (
              <div>
                <h3 className="text-purple-600 font-black mb-3 text-sm uppercase tracking-wider">★ Languages</h3>
                <div className="flex flex-wrap gap-2">
                  {content.skills.languages.map((skill, idx) => (
                    <span key={idx} className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-bold" style={{ boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)' }}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {content.skills.frameworks && content.skills.frameworks.length > 0 && (
              <div>
                <h3 className="text-pink-600 font-black mb-3 text-sm uppercase tracking-wider">★ Frameworks</h3>
                <div className="flex flex-wrap gap-2">
                  {content.skills.frameworks.map((skill, idx) => (
                    <span key={idx} className="bg-gradient-to-r from-pink-500 to-rose-500 text-white px-4 py-2 rounded-full text-sm font-bold" style={{ boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)' }}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {content.skills.tools && content.skills.tools.length > 0 && (
              <div>
                <h3 className="text-rose-600 font-black mb-3 text-sm uppercase tracking-wider">★ Tools</h3>
                <div className="flex flex-wrap gap-2">
                  {content.skills.tools.map((skill, idx) => (
                    <span key={idx} className="bg-gradient-to-r from-rose-500 to-purple-500 text-white px-4 py-2 rounded-full text-sm font-bold" style={{ boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)' }}>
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
        <section className="bg-gradient-to-br from-pink-50 to-purple-50 border-l-[6px] border-pink-500 p-8 mb-8 rounded-r-2xl" style={{ boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)' }}>
          <h2 className="text-2xl font-black text-pink-600 mb-7 uppercase tracking-wide flex items-center">
            <span className="inline-block w-3 h-8 bg-pink-500 mr-3"></span>
            Experience
          </h2>
          <div className="space-y-7">
            {content.experience.map((exp) => (
              <div key={exp.id} className="bg-white p-6 rounded-2xl border-2 border-pink-200" style={{ boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)' }}>
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-xl font-black text-slate-900 leading-tight">{exp.position}</h3>
                    <p className="text-pink-600 font-bold mt-2 text-base">{exp.company}</p>
                  </div>
                  <div className="text-right text-sm text-slate-600 font-bold ml-4">
                    <p className="whitespace-nowrap bg-rose-100 px-3 py-1 rounded-full">
                      {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                    </p>
                    {exp.location && <p className="mt-2">{exp.location}</p>}
                  </div>
                </div>
                {exp.description && exp.description.length > 0 && (
                  <ul className="space-y-2 text-sm text-slate-700 mb-4 leading-relaxed">
                    {exp.description.map((item, i) => (
                      <li key={i} className="flex">
                        <span className="text-rose-500 mr-3 mt-0.5 flex-shrink-0 font-bold text-base">▸</span>
                        <span className="font-medium">{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {exp.technologies && exp.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-4">
                    {exp.technologies.map((tech, i) => (
                      <span key={i} className="bg-gradient-to-r from-pink-100 to-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-bold border-2 border-purple-200">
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
        <section className="bg-gradient-to-br from-purple-50 to-rose-50 border-l-[6px] border-purple-500 p-8 mb-8 rounded-r-2xl" style={{ boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)' }}>
          <h2 className="text-2xl font-black text-purple-600 mb-7 uppercase tracking-wide flex items-center">
            <span className="inline-block w-3 h-8 bg-purple-500 mr-3"></span>
            Projects
          </h2>
          <div className="space-y-6">
            {content.projects.map((project) => (
              <div key={project.id} className="bg-white p-6 rounded-2xl border-2 border-purple-200" style={{ boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)' }}>
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-black text-slate-900">{project.name}</h3>
                  <div className="flex gap-2 text-xs font-bold ml-4">
                    {project.link && (
                      <a href={project.link} target="_blank" rel="noopener noreferrer" className="bg-gradient-to-r from-rose-500 to-pink-500 text-white px-4 py-2 rounded-full" style={{ boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)' }}>
                        Demo
                      </a>
                    )}
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-full" style={{ boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)' }}>
                        Code
                      </a>
                    )}
                  </div>
                </div>
                <p className="text-slate-700 text-sm mb-4 leading-relaxed font-medium">{project.description}</p>
                {project.highlights && project.highlights.length > 0 && (
                  <ul className="space-y-2 text-sm text-slate-700 mb-4 leading-relaxed">
                    {project.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex">
                        <span className="text-purple-500 mr-3 mt-0.5 flex-shrink-0 font-bold text-base">★</span>
                        <span className="font-medium">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {project.technologies && project.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, idx) => (
                      <span key={idx} className="bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 px-3 py-1 rounded-full text-xs font-bold border-2 border-purple-200">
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
        <section className="bg-gradient-to-br from-rose-50 to-purple-50 border-l-[6px] border-rose-500 p-8 rounded-r-2xl" style={{ boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)' }}>
          <h2 className="text-2xl font-black text-rose-600 mb-7 uppercase tracking-wide flex items-center">
            <span className="inline-block w-3 h-8 bg-rose-500 mr-3"></span>
            Education
          </h2>
          <div className="space-y-6">
            {content.education.map((edu) => (
              <div key={edu.id} className="bg-white p-6 rounded-2xl border-2 border-rose-200" style={{ boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)' }}>
                <h3 className="text-lg font-black text-slate-900 leading-tight">
                  {edu.degree}{edu.field && ` in ${edu.field}`}
                </h3>
                <p className="text-rose-600 font-bold mt-2">{edu.institution}</p>
                <div className="text-sm text-slate-600 mt-2 font-bold">
                  <span className="bg-rose-100 px-3 py-1 rounded-full inline-block">
                    {edu.startDate} - {edu.endDate}
                  </span>
                  {edu.location && <span className="ml-3">{edu.location}</span>}
                </div>
                {edu.gpa && <p className="text-purple-600 text-sm mt-2 font-bold">GPA: {edu.gpa}</p>}
                {edu.achievements && edu.achievements.length > 0 && (
                  <ul className="mt-4 space-y-2 text-sm text-slate-700 leading-relaxed">
                    {edu.achievements.map((achievement, idx) => (
                      <li key={idx} className="flex">
                        <span className="text-rose-500 mr-3 font-bold">★</span>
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


import { ResumeContent } from '@/lib/types';
import { formatUrlForDisplay } from '@/lib/utils/format-url';

interface TemplateProps {
  content: ResumeContent;
}

export default function RetroTemplate({ content }: TemplateProps) {
  return (
    <div className="max-w-4xl mx-auto bg-amber-50 p-10 shadow-2xl border-8 border-amber-900" id="resume-content">
      {/* Retro Header with Vintage Typography */}
      <header className="bg-gradient-to-r from-orange-700 via-amber-600 to-orange-700 text-amber-50 p-8 mb-8 border-4 border-amber-900 relative">
        {/* Decorative corner elements */}
        <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-amber-200"></div>
        <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-amber-200"></div>
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-amber-200"></div>
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-amber-200"></div>
        
        <div className="text-center">
          <h1 className="text-[3.5rem] font-bold mb-4 tracking-wide leading-tight uppercase" style={{ textShadow: '3px 3px 0px rgba(0,0,0,0.3)', fontFamily: 'serif' }}>
            {content.contact.name}
          </h1>
          
          <div className="flex flex-wrap justify-center gap-4 text-sm font-semibold">
            {content.contact.email && (
              <a href={`mailto:${content.contact.email}`} className="hover:text-amber-200 transition-colors">
                {content.contact.email}
              </a>
            )}
            {content.contact.phone && <span>•</span>}
            {content.contact.phone && <span>{content.contact.phone}</span>}
            {content.contact.location && <span>•</span>}
            {content.contact.location && <span>{content.contact.location}</span>}
          </div>
          
          <div className="flex justify-center gap-4 mt-4">
            {content.contact.linkedin && (
              <a href={content.contact.linkedin} target="_blank" rel="noopener noreferrer" className="bg-amber-800 px-5 py-2 border-2 border-amber-200 font-bold text-sm hover:bg-amber-700 transition-colors">
                {formatUrlForDisplay(content.contact.linkedin)}
              </a>
            )}
            {content.contact.github && (
              <a href={content.contact.github} target="_blank" rel="noopener noreferrer" className="bg-amber-800 px-5 py-2 border-2 border-amber-200 font-bold text-sm hover:bg-amber-700 transition-colors">
                {formatUrlForDisplay(content.contact.github)}
              </a>
            )}
            {content.contact.website && (
              <a href={content.contact.website} target="_blank" rel="noopener noreferrer" className="bg-amber-800 px-5 py-2 border-2 border-amber-200 font-bold text-sm hover:bg-amber-700 transition-colors">
                {formatUrlForDisplay(content.contact.website)}
              </a>
            )}
          </div>
        </div>
      </header>

      {/* Summary */}
      {content.summary && (
        <section className="bg-orange-100 border-4 border-orange-800 p-7 mb-8" style={{ boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)' }}>
          <h2 className="text-2xl font-bold text-orange-900 mb-4 uppercase tracking-wider text-center border-b-4 border-orange-800 pb-3" style={{ fontFamily: 'serif' }}>
            Professional Summary
          </h2>
          <p className="text-slate-800 leading-relaxed text-center font-medium">{content.summary}</p>
        </section>
      )}

      {/* Skills */}
      {(content.skills.technical?.length || content.skills.languages?.length || content.skills.frameworks?.length || content.skills.tools?.length) && (
        <section className="bg-amber-100 border-4 border-amber-800 p-7 mb-8" style={{ boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)' }}>
          <h2 className="text-2xl font-bold text-amber-900 mb-6 uppercase tracking-wider text-center border-b-4 border-amber-800 pb-3" style={{ fontFamily: 'serif' }}>
            Skills & Expertise
          </h2>
          <div className="space-y-5">
            {content.skills.technical && content.skills.technical.length > 0 && (
              <div>
                <h3 className="text-orange-800 font-bold mb-3 text-sm uppercase tracking-wider">Technical Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {content.skills.technical.map((skill, idx) => (
                    <span key={idx} className="bg-orange-700 text-amber-50 px-4 py-2 border-2 border-orange-900 text-sm font-bold" style={{ boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)' }}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {content.skills.languages && content.skills.languages.length > 0 && (
              <div>
                <h3 className="text-orange-800 font-bold mb-3 text-sm uppercase tracking-wider">Languages</h3>
                <div className="flex flex-wrap gap-2">
                  {content.skills.languages.map((skill, idx) => (
                    <span key={idx} className="bg-amber-700 text-amber-50 px-4 py-2 border-2 border-amber-900 text-sm font-bold" style={{ boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)' }}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {content.skills.frameworks && content.skills.frameworks.length > 0 && (
              <div>
                <h3 className="text-orange-800 font-bold mb-3 text-sm uppercase tracking-wider">Frameworks</h3>
                <div className="flex flex-wrap gap-2">
                  {content.skills.frameworks.map((skill, idx) => (
                    <span key={idx} className="bg-orange-700 text-amber-50 px-4 py-2 border-2 border-orange-900 text-sm font-bold" style={{ boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)' }}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {content.skills.tools && content.skills.tools.length > 0 && (
              <div>
                <h3 className="text-orange-800 font-bold mb-3 text-sm uppercase tracking-wider">Tools</h3>
                <div className="flex flex-wrap gap-2">
                  {content.skills.tools.map((skill, idx) => (
                    <span key={idx} className="bg-amber-700 text-amber-50 px-4 py-2 border-2 border-amber-900 text-sm font-bold" style={{ boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)' }}>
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
        <section className="bg-orange-100 border-4 border-orange-800 p-7 mb-8" style={{ boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)' }}>
          <h2 className="text-2xl font-bold text-orange-900 mb-7 uppercase tracking-wider text-center border-b-4 border-orange-800 pb-3" style={{ fontFamily: 'serif' }}>
            Work Experience
          </h2>
          <div className="space-y-7">
            {content.experience.map((exp) => (
              <div key={exp.id} className="bg-amber-50 p-6 border-4 border-amber-700" style={{ boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)' }}>
                <div className="flex justify-between items-start mb-3 border-b-2 border-amber-700 pb-3">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 leading-tight" style={{ fontFamily: 'serif' }}>{exp.position}</h3>
                    <p className="text-orange-800 font-bold mt-2 text-base">{exp.company}</p>
                  </div>
                  <div className="text-right text-sm text-slate-700 font-bold ml-4">
                    <p className="whitespace-nowrap bg-orange-200 px-3 py-1 border-2 border-orange-800">
                      {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                    </p>
                    {exp.location && <p className="mt-2">{exp.location}</p>}
                  </div>
                </div>
                {exp.description && exp.description.length > 0 && (
                  <ul className="space-y-2 text-sm text-slate-800 mb-4 leading-relaxed">
                    {exp.description.map((item, i) => (
                      <li key={i} className="flex">
                        <span className="text-orange-800 mr-3 mt-0.5 flex-shrink-0 font-bold">▪</span>
                        <span className="font-medium">{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {exp.technologies && exp.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-4 pt-3 border-t-2 border-amber-700">
                    {exp.technologies.map((tech, i) => (
                      <span key={i} className="bg-amber-200 text-amber-900 px-3 py-1 border-2 border-amber-800 text-xs font-bold">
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
        <section className="bg-amber-100 border-4 border-amber-800 p-7 mb-8" style={{ boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)' }}>
          <h2 className="text-2xl font-bold text-amber-900 mb-7 uppercase tracking-wider text-center border-b-4 border-amber-800 pb-3" style={{ fontFamily: 'serif' }}>
            Notable Projects
          </h2>
          <div className="space-y-6">
            {content.projects.map((project) => (
              <div key={project.id} className="bg-orange-50 p-6 border-4 border-orange-700" style={{ boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)' }}>
                <div className="flex justify-between items-start mb-3 border-b-2 border-orange-700 pb-3">
                  <h3 className="text-xl font-bold text-slate-900" style={{ fontFamily: 'serif' }}>{project.name}</h3>
                  <div className="flex gap-2 text-xs font-bold ml-4">
                    {project.link && (
                      <a href={project.link} target="_blank" rel="noopener noreferrer" className="bg-orange-700 text-amber-50 px-4 py-2 border-2 border-orange-900 hover:bg-orange-600 transition-colors">
                        Demo
                      </a>
                    )}
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="bg-amber-700 text-amber-50 px-4 py-2 border-2 border-amber-900 hover:bg-amber-600 transition-colors">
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
                        <span className="text-orange-800 mr-3 mt-0.5 flex-shrink-0 font-bold">▪</span>
                        <span className="font-medium">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {project.technologies && project.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-3 border-t-2 border-orange-700">
                    {project.technologies.map((tech, idx) => (
                      <span key={idx} className="bg-orange-200 text-orange-900 px-3 py-1 border-2 border-orange-800 text-xs font-bold">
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
        <section className="bg-orange-100 border-4 border-orange-800 p-7" style={{ boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)' }}>
          <h2 className="text-2xl font-bold text-orange-900 mb-7 uppercase tracking-wider text-center border-b-4 border-orange-800 pb-3" style={{ fontFamily: 'serif' }}>
            Education
          </h2>
          <div className="space-y-6">
            {content.education.map((edu) => (
              <div key={edu.id} className="bg-amber-50 p-6 border-4 border-amber-700" style={{ boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)' }}>
                <h3 className="text-lg font-bold text-slate-900 leading-tight" style={{ fontFamily: 'serif' }}>
                  {edu.degree}{edu.field && ` in ${edu.field}`}
                </h3>
                <p className="text-orange-800 font-bold mt-2">{edu.institution}</p>
                <div className="text-sm text-slate-700 mt-2 font-bold">
                  <span className="bg-orange-200 px-3 py-1 border-2 border-orange-800 inline-block">
                    {edu.startDate} - {edu.endDate}
                  </span>
                  {edu.location && <span className="ml-3">{edu.location}</span>}
                </div>
                {edu.gpa && <p className="text-amber-800 text-sm mt-2 font-bold">GPA: {edu.gpa}</p>}
                {edu.achievements && edu.achievements.length > 0 && (
                  <ul className="mt-4 space-y-2 text-sm text-slate-800 leading-relaxed pt-3 border-t-2 border-amber-700">
                    {edu.achievements.map((achievement, idx) => (
                      <li key={idx} className="flex">
                        <span className="text-orange-800 mr-3 font-bold">▪</span>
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


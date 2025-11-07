import { ResumeContent } from '@/lib/types';
import { formatUrlForDisplay } from '@/lib/utils/format-url';

interface TemplateProps {
  content: ResumeContent;
}

export default function ConsultingTemplate({ content }: TemplateProps) {
  return (
    <div className="max-w-4xl mx-auto bg-white p-11 shadow-2xl" id="resume-content">
      {/* Consulting-style Header - Clean and Sophisticated */}
      <header className="mb-8">
        <h1 className="text-[2.75rem] font-bold text-slate-900 mb-3 tracking-tight leading-tight">
          {content.contact.name}
        </h1>
        
        <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-slate-700 border-t-2 border-slate-900 pt-3">
          {content.contact.email && (
            <a href={`mailto:${content.contact.email}`} className="hover:text-slate-900 font-medium">
              {content.contact.email}
            </a>
          )}
          {content.contact.phone && <span className="font-medium">{content.contact.phone}</span>}
          {content.contact.location && <span className="font-medium">{content.contact.location}</span>}
          {content.contact.linkedin && (
            <a href={content.contact.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-slate-900 font-medium">
              {formatUrlForDisplay(content.contact.linkedin)}
            </a>
          )}
          {content.contact.github && (
            <a href={content.contact.github} target="_blank" rel="noopener noreferrer" className="hover:text-slate-900 font-medium">
              {formatUrlForDisplay(content.contact.github)}
            </a>
          )}
          {content.contact.website && (
            <a href={content.contact.website} target="_blank" rel="noopener noreferrer" className="hover:text-slate-900 font-medium">
              {formatUrlForDisplay(content.contact.website)}
            </a>
          )}
        </div>
      </header>

      {/* Professional Profile */}
      {content.summary && (
        <section className="mb-8 bg-slate-50 p-6 border-l-4 border-slate-900">
          <h2 className="text-base font-bold text-slate-900 mb-3 uppercase tracking-wider">
            Professional Profile
          </h2>
          <p className="text-slate-800 leading-relaxed">{content.summary}</p>
        </section>
      )}

      {/* Core Skills */}
      {(content.skills.technical?.length || content.skills.languages?.length || content.skills.frameworks?.length || content.skills.tools?.length) && (
        <section className="mb-8">
          <h2 className="text-base font-bold text-slate-900 mb-4 uppercase tracking-wider border-b-2 border-slate-900 pb-2">
            Core Skills
          </h2>
          <div className="grid grid-cols-2 gap-4">
            {content.skills.technical && content.skills.technical.length > 0 && (
              <div>
                <h3 className="font-bold text-slate-900 text-sm mb-2">Technical</h3>
                <div className="flex flex-wrap gap-2">
                  {content.skills.technical.map((skill, idx) => (
                    <span key={idx} className="bg-slate-100 text-slate-800 px-3 py-1 text-xs font-semibold border border-slate-300">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {content.skills.languages && content.skills.languages.length > 0 && (
              <div>
                <h3 className="font-bold text-slate-900 text-sm mb-2">Languages</h3>
                <div className="flex flex-wrap gap-2">
                  {content.skills.languages.map((skill, idx) => (
                    <span key={idx} className="bg-slate-100 text-slate-800 px-3 py-1 text-xs font-semibold border border-slate-300">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {content.skills.frameworks && content.skills.frameworks.length > 0 && (
              <div>
                <h3 className="font-bold text-slate-900 text-sm mb-2">Frameworks</h3>
                <div className="flex flex-wrap gap-2">
                  {content.skills.frameworks.map((skill, idx) => (
                    <span key={idx} className="bg-slate-100 text-slate-800 px-3 py-1 text-xs font-semibold border border-slate-300">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {content.skills.tools && content.skills.tools.length > 0 && (
              <div>
                <h3 className="font-bold text-slate-900 text-sm mb-2">Tools</h3>
                <div className="flex flex-wrap gap-2">
                  {content.skills.tools.map((skill, idx) => (
                    <span key={idx} className="bg-slate-100 text-slate-800 px-3 py-1 text-xs font-semibold border border-slate-300">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Professional Experience */}
      {content.experience && content.experience.length > 0 && (
        <section className="mb-8">
          <h2 className="text-base font-bold text-slate-900 mb-5 uppercase tracking-wider border-b-2 border-slate-900 pb-2">
            Professional Experience
          </h2>
          <div className="space-y-6">
            {content.experience.map((exp) => (
              <div key={exp.id} className="border-l-4 border-slate-300 pl-5">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">{exp.position}</h3>
                    <p className="text-slate-800 font-semibold">{exp.company}</p>
                  </div>
                  <div className="text-right text-sm text-slate-700 font-semibold ml-4">
                    <p className="whitespace-nowrap">
                      {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                    </p>
                    {exp.location && <p className="mt-0.5 text-xs">{exp.location}</p>}
                  </div>
                </div>
                {exp.description && exp.description.length > 0 && (
                  <ul className="space-y-2 text-sm text-slate-700 leading-relaxed">
                    {exp.description.map((item, i) => (
                      <li key={i} className="flex">
                        <span className="text-slate-900 mr-3 mt-0.5 flex-shrink-0 font-bold">▪</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {exp.technologies && exp.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {exp.technologies.map((tech, i) => (
                      <span key={i} className="bg-slate-100 text-slate-700 px-2 py-1 text-xs font-semibold border border-slate-300">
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

      {/* Key Projects & Achievements */}
      {content.projects && content.projects.length > 0 && (
        <section className="mb-8">
          <h2 className="text-base font-bold text-slate-900 mb-5 uppercase tracking-wider border-b-2 border-slate-900 pb-2">
            Key Projects & Achievements
          </h2>
          <div className="space-y-5">
            {content.projects.map((project) => (
              <div key={project.id} className="bg-slate-50 p-5 border-l-4 border-slate-900">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-base font-bold text-slate-900">{project.name}</h3>
                  <div className="flex gap-3 text-xs font-semibold ml-4">
                    {project.link && (
                      <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-slate-700 hover:text-slate-900 underline">
                        Demo
                      </a>
                    )}
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-slate-700 hover:text-slate-900 underline">
                        Code
                      </a>
                    )}
                  </div>
                </div>
                <p className="text-slate-700 text-sm mb-3 leading-relaxed font-medium">{project.description}</p>
                {project.highlights && project.highlights.length > 0 && (
                  <ul className="space-y-2 text-sm text-slate-700 leading-relaxed">
                    {project.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex">
                        <span className="text-slate-900 mr-3 mt-0.5 flex-shrink-0 font-bold">▪</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {project.technologies && project.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {project.technologies.map((tech, idx) => (
                      <span key={idx} className="bg-white text-slate-700 px-2 py-1 text-xs font-semibold border border-slate-300">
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

      {/* Education & Credentials */}
      {content.education && content.education.length > 0 && (
        <section>
          <h2 className="text-base font-bold text-slate-900 mb-5 uppercase tracking-wider border-b-2 border-slate-900 pb-2">
            Education & Credentials
          </h2>
          <div className="space-y-4">
            {content.education.map((edu) => (
              <div key={edu.id} className="border-l-4 border-slate-300 pl-5">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      {edu.degree}{edu.field && ` in ${edu.field}`}
                    </h3>
                    <p className="text-slate-800 font-semibold">{edu.institution}</p>
                  </div>
                  <div className="text-right text-sm text-slate-700 font-semibold ml-4">
                    <p className="whitespace-nowrap">
                      {edu.startDate} – {edu.endDate}
                    </p>
                    {edu.location && <p className="mt-0.5 text-xs">{edu.location}</p>}
                  </div>
                </div>
                {edu.gpa && <p className="text-slate-700 text-sm mt-1 font-semibold">GPA: {edu.gpa}</p>}
                {edu.achievements && edu.achievements.length > 0 && (
                  <ul className="mt-2 space-y-1.5 text-sm text-slate-700 leading-relaxed">
                    {edu.achievements.map((achievement, idx) => (
                      <li key={idx} className="flex">
                        <span className="text-slate-900 mr-3 mt-0.5 flex-shrink-0 font-bold">▪</span>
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


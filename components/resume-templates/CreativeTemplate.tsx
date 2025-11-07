import { ResumeContent } from '@/lib/types';
import { formatUrlForDisplay } from '@/lib/utils/format-url';

interface TemplateProps {
  content: ResumeContent;
}

export default function CreativeTemplate({ content }: TemplateProps) {
  return (
    <div className="max-w-4xl mx-auto bg-white p-8 shadow-xl" id="resume-content" style={{ isolation: 'isolate' }}>
      {/* Header with creative design */}
      <header
        className="relative bg-gradient-to-r from-purple-700 via-pink-600 to-orange-600 text-white p-8 rounded-2xl mb-8 overflow-hidden"
        style={{ backgroundImage: 'linear-gradient(to right, #7e22ce, #db2777, #ea580c)' }}
      >
        <div className="absolute -top-32 -right-32 w-64 h-64 bg-white opacity-10 rounded-full"></div>
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-white opacity-10 rounded-full"></div>
        <div className="relative z-10">
          <h1 className="text-5xl font-extrabold mb-4 tracking-tight">{content.contact.name}</h1>
          <div className="flex flex-wrap gap-4 text-sm">
            {content.contact.email && (
              <a href={`mailto:${content.contact.email}`} className="hover:underline">
                {content.contact.email}
              </a>
            )}
            {content.contact.phone && <span>{content.contact.phone}</span>}
            {content.contact.location && <span>{content.contact.location}</span>}
            {content.contact.linkedin && (
              <a href={content.contact.linkedin} target="_blank" rel="noopener noreferrer" className="hover:underline">
                {formatUrlForDisplay(content.contact.linkedin)}
              </a>
            )}
            {content.contact.github && (
              <a href={content.contact.github} target="_blank" rel="noopener noreferrer" className="hover:underline">
                {formatUrlForDisplay(content.contact.github)}
              </a>
            )}
            {content.contact.website && (
              <a href={content.contact.website} target="_blank" rel="noopener noreferrer" className="hover:underline">
                {formatUrlForDisplay(content.contact.website)}
              </a>
            )}
          </div>
        </div>
      </header>

      {/* Summary */}
      {content.summary && (
        <section
          className="bg-white p-6 rounded-2xl shadow-md mb-6 border-l-4 border-purple-500"
style={{ boxShadow: '0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)', filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.08))', WebkitPrintColorAdjust: 'exact', backgroundClip: 'padding-box', isolation: 'isolate' }}
        >
          <h2 className="text-2xl font-bold text-purple-700 mb-3">About Me</h2>
          <p className="text-gray-800 leading-relaxed text-lg">{content.summary}</p>
        </section>
      )}

      {/* Skills with creative pill design */}
      {(content.skills.technical?.length || content.skills.languages?.length || content.skills.frameworks?.length || content.skills.tools?.length) && (
        <section
          className="bg-white p-6 rounded-2xl shadow-md mb-6 border-l-4 border-pink-500"
          style={{ boxShadow: '0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)', filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.08))', WebkitPrintColorAdjust: 'exact', backgroundClip: 'padding-box', isolation: 'isolate' }}
        >
          <h2 className="text-2xl font-bold text-pink-700 mb-4">Skills & Expertise</h2>
          <div className="space-y-4">
            {content.skills.technical && content.skills.technical.length > 0 && (
              <div>
                <h3 className="font-semibold text-gray-800 mb-2 text-sm uppercase tracking-wide">Technical</h3>
                <div className="flex flex-wrap gap-2">
{content.skills.technical.map((skill, idx) => (
                    <span
                      key={idx}
                      className="bg-purple-100 text-purple-900 border border-purple-300 px-4 py-2 rounded-full text-sm font-medium"
style={{ boxShadow: '0 1px 2px rgba(0,0,0,0.06)', filter: 'drop-shadow(0 1px 1px rgba(0,0,0,0.06))' }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {content.skills.languages && content.skills.languages.length > 0 && (
              <div>
                <h3 className="font-semibold text-gray-800 mb-2 text-sm uppercase tracking-wide">Languages</h3>
                <div className="flex flex-wrap gap-2">
{content.skills.languages.map((skill, idx) => (
                    <span
                      key={idx}
                      className="bg-pink-100 text-pink-900 border border-pink-300 px-4 py-2 rounded-full text-sm font-medium"
                      style={{ boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {content.skills.frameworks && content.skills.frameworks.length > 0 && (
              <div>
                <h3 className="font-semibold text-gray-800 mb-2 text-sm uppercase tracking-wide">Frameworks</h3>
                <div className="flex flex-wrap gap-2">
{content.skills.frameworks.map((skill, idx) => (
                    <span
                      key={idx}
                      className="bg-amber-100 text-amber-900 border border-amber-300 px-4 py-2 rounded-full text-sm font-medium"
                      style={{ boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {content.skills.tools && content.skills.tools.length > 0 && (
              <div>
                <h3 className="font-semibold text-gray-800 mb-2 text-sm uppercase tracking-wide">Tools</h3>
                <div className="flex flex-wrap gap-2">
{content.skills.tools.map((skill, idx) => (
                    <span
                      key={idx}
                      className="bg-blue-100 text-blue-900 border border-blue-300 px-4 py-2 rounded-full text-sm font-medium"
                      style={{ boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}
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
        <section
          className="bg-white p-6 rounded-2xl shadow-md mb-6 border-l-4 border-orange-500"
          style={{ boxShadow: '0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)', filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.08))', WebkitPrintColorAdjust: 'exact', backgroundClip: 'padding-box', isolation: 'isolate' }}
        >
          <h2 className="text-2xl font-bold text-orange-700 mb-4">Experience</h2>
          <div className="space-y-6">
            {content.experience.map((exp, idx) => (
              <div key={exp.id} className="relative pl-6 border-l-4 border-purple-600">
                <div className="absolute -left-2 top-0 w-4 h-4 bg-purple-600 rounded-full"></div>
                <div className="mb-2">
                  <h3 className="text-xl font-bold text-gray-900">{exp.position}</h3>
                  <p className="text-lg text-purple-600 font-semibold">{exp.company}</p>
                  <div className="flex flex-wrap gap-2 text-sm text-gray-600 mt-1">
                    <span className="font-medium">
                      {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                    </span>
                    {exp.location && <span>• {exp.location}</span>}
                  </div>
                </div>
                {exp.description && exp.description.length > 0 && (
                  <ul className="list-disc list-inside space-y-1 text-gray-800 mb-2">
                    {exp.description.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                )}
                {exp.technologies && exp.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2">
{exp.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="bg-purple-100 text-purple-700 px-2 py-1 rounded text-xs font-medium"
                        style={{ boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}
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

      {/* Projects */}
      {content.projects && content.projects.length > 0 && (
        <section
          className="bg-white p-6 rounded-2xl shadow-md mb-6 border-l-4 border-pink-500"
          style={{ boxShadow: '0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)', filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.08))', WebkitPrintColorAdjust: 'exact', backgroundClip: 'padding-box', isolation: 'isolate' }}
        >
          <h2 className="text-2xl font-bold text-pink-700 mb-4">Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
{content.projects.map((project) => (
              <div
                key={project.id}
                className="bg-white p-4 rounded-xl border border-neutral-300"
style={{ boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -2px rgba(0,0,0,0.1)', filter: 'drop-shadow(0 6px 10px rgba(0,0,0,0.12))', isolation: 'isolate' }}
              >
                <h3 className="text-lg font-bold text-gray-900 mb-2">{project.name}</h3>
                <p className="text-gray-800 text-sm mb-3">{project.description}</p>
                {project.technologies && project.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-2">
{project.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="bg-white text-purple-700 px-2 py-1 rounded text-xs font-medium"
                        style={{ boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
                <div className="flex gap-3 text-sm">
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline font-medium">
                      Live
                    </a>
                  )}
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline font-medium">
                      Code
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
        <section
          className="bg-white p-6 rounded-2xl shadow-md border-l-4 border-orange-500"
          style={{ boxShadow: '0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)', filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.08))', WebkitPrintColorAdjust: 'exact', backgroundClip: 'padding-box', isolation: 'isolate' }}
        >
          <h2 className="text-2xl font-bold text-orange-700 mb-4">Education</h2>
          <div className="space-y-4">
            {content.education.map((edu) => (
              <div key={edu.id} className="border-l-4 border-orange-500 pl-4">
                <h3 className="text-lg font-bold text-gray-900">
                  {edu.degree}
                  {edu.field && ` in ${edu.field}`}
                </h3>
                <p className="text-orange-600 font-semibold">{edu.institution}</p>
                <div className="flex flex-wrap gap-2 text-sm text-gray-600 mt-1">
                  <span>{edu.startDate} - {edu.endDate}</span>
                  {edu.location && <span>• {edu.location}</span>}
                  {edu.gpa && <span>• GPA: {edu.gpa}</span>}
                </div>
                {edu.achievements && edu.achievements.length > 0 && (
                  <ul className="list-disc list-inside text-sm text-gray-800 mt-2">
                    {edu.achievements.map((achievement, idx) => (
                      <li key={idx}>{achievement}</li>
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


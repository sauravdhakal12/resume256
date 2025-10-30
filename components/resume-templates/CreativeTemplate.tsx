import { ResumeContent } from '@/lib/types';

interface TemplateProps {
  content: ResumeContent;
}

export default function CreativeTemplate({ content }: TemplateProps) {
  return (
    <div className="max-w-4xl mx-auto bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 p-8 shadow-xl" id="resume-content">
      {/* Header with creative design */}
      <header className="relative bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 text-white p-8 rounded-2xl mb-8 overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full -mr-32 -mt-32"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-10 rounded-full -ml-24 -mb-24"></div>
        <div className="relative z-10">
          <h1 className="text-5xl font-extrabold mb-4 tracking-tight">{content.contact.name}</h1>
          <div className="flex flex-wrap gap-4 text-sm">
            {content.contact.email && (
              <a href={`mailto:${content.contact.email}`} className="hover:underline flex items-center gap-1">
                ✉️ {content.contact.email}
              </a>
            )}
            {content.contact.phone && <span className="flex items-center gap-1">📞 {content.contact.phone}</span>}
            {content.contact.location && <span className="flex items-center gap-1">🌍 {content.contact.location}</span>}
            {content.contact.linkedin && (
              <a href={content.contact.linkedin} target="_blank" rel="noopener noreferrer" className="hover:underline">
                LinkedIn
              </a>
            )}
            {content.contact.github && (
              <a href={content.contact.github} target="_blank" rel="noopener noreferrer" className="hover:underline">
                GitHub
              </a>
            )}
            {content.contact.website && (
              <a href={content.contact.website} target="_blank" rel="noopener noreferrer" className="hover:underline">
                Website
              </a>
            )}
          </div>
        </div>
      </header>

      {/* Summary */}
      {content.summary && (
        <section className="bg-white p-6 rounded-2xl shadow-md mb-6 border-l-4 border-purple-500">
          <h2 className="text-2xl font-bold text-purple-600 mb-3">✨ About Me</h2>
          <p className="text-gray-700 leading-relaxed text-lg">{content.summary}</p>
        </section>
      )}

      {/* Skills with creative pill design */}
      {(content.skills.technical?.length || content.skills.languages?.length || content.skills.frameworks?.length || content.skills.tools?.length) && (
        <section className="bg-white p-6 rounded-2xl shadow-md mb-6">
          <h2 className="text-2xl font-bold text-pink-600 mb-4">🎨 Skills & Expertise</h2>
          <div className="space-y-4">
            {content.skills.technical && content.skills.technical.length > 0 && (
              <div>
                <h3 className="font-semibold text-gray-800 mb-2 text-sm uppercase tracking-wide">Technical</h3>
                <div className="flex flex-wrap gap-2">
                  {content.skills.technical.map((skill, idx) => (
                    <span
                      key={idx}
                      className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-medium shadow-sm"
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
                      className="bg-gradient-to-r from-pink-500 to-orange-500 text-white px-4 py-2 rounded-full text-sm font-medium shadow-sm"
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
                      className="bg-gradient-to-r from-orange-500 to-yellow-500 text-white px-4 py-2 rounded-full text-sm font-medium shadow-sm"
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
                      className="bg-gradient-to-r from-purple-600 to-blue-500 text-white px-4 py-2 rounded-full text-sm font-medium shadow-sm"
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
        <section className="bg-white p-6 rounded-2xl shadow-md mb-6">
          <h2 className="text-2xl font-bold text-orange-600 mb-4">💼 Experience</h2>
          <div className="space-y-6">
            {content.experience.map((exp, idx) => (
              <div key={exp.id} className="relative pl-6 border-l-4 border-gradient-to-b from-purple-500 to-pink-500">
                <div className="absolute -left-2 top-0 w-4 h-4 bg-purple-500 rounded-full"></div>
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
                  <ul className="list-disc list-inside space-y-1 text-gray-700 mb-2">
                    {exp.description.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                )}
                {exp.technologies && exp.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {exp.technologies.map((tech, i) => (
                      <span key={i} className="bg-purple-100 text-purple-700 px-2 py-1 rounded text-xs font-medium">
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
        <section className="bg-white p-6 rounded-2xl shadow-md mb-6">
          <h2 className="text-2xl font-bold text-pink-600 mb-4">🚀 Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {content.projects.map((project) => (
              <div key={project.id} className="bg-gradient-to-br from-purple-50 to-pink-50 p-4 rounded-xl border-2 border-purple-200">
                <h3 className="text-lg font-bold text-gray-900 mb-2">{project.name}</h3>
                <p className="text-gray-700 text-sm mb-3">{project.description}</p>
                {project.technologies && project.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-2">
                    {project.technologies.map((tech, idx) => (
                      <span key={idx} className="bg-white text-purple-700 px-2 py-1 rounded text-xs font-medium">
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
                <div className="flex gap-3 text-sm">
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline font-medium">
                      🔗 Live
                    </a>
                  )}
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline font-medium">
                      💻 Code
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
        <section className="bg-white p-6 rounded-2xl shadow-md">
          <h2 className="text-2xl font-bold text-orange-600 mb-4">🎓 Education</h2>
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
                  <ul className="list-disc list-inside text-sm text-gray-700 mt-2">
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


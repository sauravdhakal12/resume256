import { ResumeContent } from '@/lib/types';

interface TemplateProps {
  content: ResumeContent;
}

export default function ProfessionalTemplate({ content }: TemplateProps) {
  return (
    <div className="max-w-4xl mx-auto bg-white p-8 shadow-lg" id="resume-content">
      {/* Header */}
      <header className="border-b-2 border-gray-800 pb-4 mb-6">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          {content.contact.name}
        </h1>
        <div className="flex flex-wrap gap-4 text-sm text-gray-600">
          {content.contact.email && (
            <a href={`mailto:${content.contact.email}`} className="hover:text-gray-900">
              {content.contact.email}
            </a>
          )}
          {content.contact.phone && <span>{content.contact.phone}</span>}
          {content.contact.location && <span>{content.contact.location}</span>}
          {content.contact.linkedin && (
            <a
              href={content.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-900"
            >
              LinkedIn
            </a>
          )}
          {content.contact.github && (
            <a
              href={content.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-900"
            >
              GitHub
            </a>
          )}
          {content.contact.website && (
            <a
              href={content.contact.website}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-900"
            >
              Website
            </a>
          )}
        </div>
      </header>

      {/* Summary */}
      {content.summary && (
        <section className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3 uppercase tracking-wide">
            Professional Summary
          </h2>
          <p className="text-gray-700 leading-relaxed">{content.summary}</p>
        </section>
      )}

      {/* Skills */}
      {(content.skills.technical?.length || content.skills.languages?.length || content.skills.frameworks?.length || content.skills.tools?.length) && (
        <section className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3 uppercase tracking-wide">
            Skills
          </h2>
          <div className="space-y-2">
            {content.skills.technical && content.skills.technical.length > 0 && (
              <div>
                <span className="font-semibold text-gray-800">Technical: </span>
                <span className="text-gray-700">{content.skills.technical.join(', ')}</span>
              </div>
            )}
            {content.skills.languages && content.skills.languages.length > 0 && (
              <div>
                <span className="font-semibold text-gray-800">Languages: </span>
                <span className="text-gray-700">{content.skills.languages.join(', ')}</span>
              </div>
            )}
            {content.skills.frameworks && content.skills.frameworks.length > 0 && (
              <div>
                <span className="font-semibold text-gray-800">Frameworks: </span>
                <span className="text-gray-700">{content.skills.frameworks.join(', ')}</span>
              </div>
            )}
            {content.skills.tools && content.skills.tools.length > 0 && (
              <div>
                <span className="font-semibold text-gray-800">Tools: </span>
                <span className="text-gray-700">{content.skills.tools.join(', ')}</span>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Experience */}
      {content.experience && content.experience.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3 uppercase tracking-wide">
            Work Experience
          </h2>
          <div className="space-y-4">
            {content.experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-start mb-1">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {exp.position}
                    </h3>
                    <p className="text-gray-700 font-medium">{exp.company}</p>
                  </div>
                  <div className="text-right text-sm text-gray-600">
                    <p>{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</p>
                    {exp.location && <p>{exp.location}</p>}
                  </div>
                </div>
                {exp.description && exp.description.length > 0 && (
                  <ul className="list-disc list-inside space-y-1 text-gray-700 ml-2">
                    {exp.description.map((item, idx) => (
                      item && <li key={idx}>{item}</li>
                    ))}
                  </ul>
                )}
                {exp.technologies && exp.technologies.length > 0 && (
                  <p className="text-sm text-gray-600 mt-2">
                    <span className="font-semibold">Technologies: </span>
                    {exp.technologies.join(', ')}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {content.education && content.education.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3 uppercase tracking-wide">
            Education
          </h2>
          <div className="space-y-3">
            {content.education.map((edu) => (
              <div key={edu.id}>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {edu.degree}
                      {edu.field && ` in ${edu.field}`}
                    </h3>
                    <p className="text-gray-700">{edu.institution}</p>
                  </div>
                  <div className="text-right text-sm text-gray-600">
                    <p>{edu.startDate} - {edu.endDate}</p>
                    {edu.location && <p>{edu.location}</p>}
                  </div>
                </div>
                {edu.gpa && (
                  <p className="text-sm text-gray-600 mt-1">GPA: {edu.gpa}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {content.projects && content.projects.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3 uppercase tracking-wide">
            Projects
          </h2>
          <div className="space-y-3">
            {content.projects.map((project) => (
              <div key={project.id}>
                <h3 className="text-lg font-semibold text-gray-900">
                  {project.name}
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-blue-600 hover:text-blue-800 ml-2"
                    >
                      [Link]
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-blue-600 hover:text-blue-800 ml-2"
                    >
                      [GitHub]
                    </a>
                  )}
                </h3>
                <p className="text-gray-700">{project.description}</p>
                {project.technologies && project.technologies.length > 0 && (
                  <p className="text-sm text-gray-600 mt-1">
                    <span className="font-semibold">Technologies: </span>
                    {project.technologies.join(', ')}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}


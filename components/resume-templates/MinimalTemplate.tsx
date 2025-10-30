import { ResumeContent } from '@/lib/types';

interface TemplateProps {
  content: ResumeContent;
}

export default function MinimalTemplate({ content }: TemplateProps) {
  return (
    <div className="max-w-3xl mx-auto bg-white p-12 shadow-lg" id="resume-content">
      {/* Header */}
      <header className="mb-8 text-center">
        <h1 className="text-5xl font-light text-gray-900 mb-4 tracking-tight">
          {content.contact.name}
        </h1>
        <div className="flex justify-center flex-wrap gap-3 text-sm text-gray-600">
          {content.contact.email && <span>{content.contact.email}</span>}
          {content.contact.phone && <span>•</span>}
          {content.contact.phone && <span>{content.contact.phone}</span>}
          {content.contact.location && <span>•</span>}
          {content.contact.location && <span>{content.contact.location}</span>}
        </div>
        {(content.contact.linkedin || content.contact.github || content.contact.website) && (
          <div className="flex justify-center flex-wrap gap-4 text-sm text-gray-500 mt-2">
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
        )}
      </header>

      {/* Summary */}
      {content.summary && (
        <section className="mb-8 pb-6 border-b border-gray-200">
          <p className="text-gray-700 leading-relaxed text-center italic">
            {content.summary}
          </p>
        </section>
      )}

      {/* Experience */}
      {content.experience && content.experience.length > 0 && (
        <section className="mb-8 pb-6 border-b border-gray-200">
          <h2 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-widest">
            Experience
          </h2>
          <div className="space-y-6">
            {content.experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline mb-2">
                  <h3 className="text-lg font-medium text-gray-900">{exp.position}</h3>
                  <span className="text-sm text-gray-500">
                    {exp.startDate} — {exp.current ? 'Present' : exp.endDate}
                  </span>
                </div>
                <p className="text-gray-600 mb-2">{exp.company}</p>
                {exp.description && exp.description.length > 0 && (
                  <ul className="space-y-1 text-gray-700 text-sm">
                    {exp.description.map((item, idx) => (
                      item && (
                        <li key={idx} className="flex">
                          <span className="mr-2">—</span>
                          <span>{item}</span>
                        </li>
                      )
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {content.education && content.education.length > 0 && (
        <section className="mb-8 pb-6 border-b border-gray-200">
          <h2 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-widest">
            Education
          </h2>
          <div className="space-y-4">
            {content.education.map((edu) => (
              <div key={edu.id}>
                <div className="flex justify-between items-baseline">
                  <h3 className="text-lg font-medium text-gray-900">
                    {edu.degree}
                    {edu.field && ` in ${edu.field}`}
                  </h3>
                  <span className="text-sm text-gray-500">
                    {edu.startDate} — {edu.endDate}
                  </span>
                </div>
                <p className="text-gray-600">{edu.institution}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {(content.skills.technical?.length || content.skills.languages?.length || content.skills.frameworks?.length || content.skills.tools?.length) && (
        <section className="mb-8 pb-6 border-b border-gray-200">
          <h2 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-widest">
            Skills
          </h2>
          <div className="space-y-2 text-sm">
            {content.skills.technical && content.skills.technical.length > 0 && (
              <p className="text-gray-700">
                <span className="font-medium">Technical:</span>{' '}
                {content.skills.technical.join(' • ')}
              </p>
            )}
            {content.skills.languages && content.skills.languages.length > 0 && (
              <p className="text-gray-700">
                <span className="font-medium">Languages:</span>{' '}
                {content.skills.languages.join(' • ')}
              </p>
            )}
            {content.skills.frameworks && content.skills.frameworks.length > 0 && (
              <p className="text-gray-700">
                <span className="font-medium">Frameworks:</span>{' '}
                {content.skills.frameworks.join(' • ')}
              </p>
            )}
            {content.skills.tools && content.skills.tools.length > 0 && (
              <p className="text-gray-700">
                <span className="font-medium">Tools:</span>{' '}
                {content.skills.tools.join(' • ')}
              </p>
            )}
          </div>
        </section>
      )}

      {/* Projects */}
      {content.projects && content.projects.length > 0 && (
        <section className="mb-8">
          <h2 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-widest">
            Projects
          </h2>
          <div className="space-y-4">
            {content.projects.map((project) => (
              <div key={project.id}>
                <h3 className="text-lg font-medium text-gray-900 mb-1">
                  {project.name}
                  {(project.link || project.github) && (
                    <span className="text-sm font-normal text-gray-500 ml-2">
                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-gray-900"
                        >
                          [Link]
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-gray-900 ml-2"
                        >
                          [Code]
                        </a>
                      )}
                    </span>
                  )}
                </h3>
                <p className="text-gray-700 text-sm mb-1">{project.description}</p>
                {project.technologies && project.technologies.length > 0 && (
                  <p className="text-gray-500 text-xs">
                    {project.technologies.join(' • ')}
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


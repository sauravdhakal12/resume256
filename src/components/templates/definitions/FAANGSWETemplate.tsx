import { ResumeContent } from '@/lib/types';
import { renderTextWithLinks } from '@/lib/utils/linkify';
import { formatUrlForDisplay, normalizeUrl } from '@/lib/utils/format-url';

interface TemplateProps {
  content: ResumeContent;
  colorScheme?: string | null;
}

/**
 * FAANG SWE Template
 * Clean, minimalist design optimized for big tech software engineering roles
 * Emphasizes accomplishments and technical skills
 */
export default function FAANGSWETemplate({ content }: TemplateProps) {
  return (
    <div className="max-w-4xl mx-auto bg-white p-10 shadow-xl" id="resume-content">
      {/* Header */}
      <header className="mb-8">
        <h1 className="text-4xl font-bold text-slate-900 mb-1 tracking-tight">{content.contact.name}</h1>
        {content.contact.title && (
          <p className="text-base text-slate-600 mb-2 font-medium">{content.contact.title}</p>
        )}
        <div className="flex flex-wrap gap-x-3 gap-y-2 text-sm text-slate-600">
          {content.contact.email && (
            <a href={`mailto:${content.contact.email}`} className="hover:text-slate-900">
              {content.contact.email}
            </a>
          )}
          {content.contact.phone && <span>•</span>}
          {content.contact.phone && <span>{content.contact.phone}</span>}
          {content.contact.location && <span>•</span>}
          {content.contact.location && <span>{content.contact.location}</span>}
          {content.contact.linkedin && (
            <>
              <span>•</span>
              <a
                href={normalizeUrl(content.contact.linkedin)}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-slate-900"
              >
                {formatUrlForDisplay(content.contact.linkedin)}
              </a>
            </>
          )}
          {content.contact.github && (
            <>
              <span>•</span>
              <a
                href={normalizeUrl(content.contact.github)}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-slate-900"
              >
                {formatUrlForDisplay(content.contact.github)}
              </a>
            </>
          )}
          {content.contact.website && (
            <>
              <span>•</span>
              <a
                href={normalizeUrl(content.contact.website)}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-slate-900"
              >
                {formatUrlForDisplay(content.contact.website)}
              </a>
            </>
          )}
        </div>
      </header>

      {/* Summary */}
      {content.summary && (
        <section className="mb-6 pb-6 border-b border-slate-200">
          <p className="text-slate-700 leading-relaxed">{content.summary}</p>
        </section>
      )}

      {/* Experience */}
      {content.experience.length > 0 && (
        <section className="mb-6">
          <h2 className="text-lg font-bold text-slate-900 mb-4 uppercase tracking-wide">Experience</h2>
          <div className="space-y-5">
            {content.experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="text-base font-bold text-slate-900">{exp.position}</h3>
                  <span className="text-sm text-slate-600">
                    {exp.startDate} {exp.endDate ? `- ${exp.endDate}` : '- Present'}
                  </span>
                </div>
                <p className="text-slate-700 font-bold mb-2">{renderTextWithLinks(exp.company, 'font-bold')}</p>
                {exp.location && <p className="text-sm text-slate-600 mb-2">{exp.location}</p>}
                <ul className="space-y-1 text-slate-700 text-sm ml-4">
                  {exp.description.map((desc, idx) => (
                    <li key={idx} className="flex items-start leading-relaxed">
                      <span className="mr-2 flex-shrink-0 leading-relaxed text-slate-500">•</span>
                      <span className="flex-1">{renderTextWithLinks(desc)}</span>
                    </li>
                  ))}
                </ul>
                {(exp.teamSize || exp.companyUrl || exp.appSize || exp.projectUrl) && (
                  <div className="mt-2 text-sm text-slate-600 ml-4 flex flex-wrap gap-x-3 gap-y-1">
                    {exp.teamSize && (
                      <span><span className="font-bold">Team:</span> {exp.teamSize}</span>
                    )}
                    {exp.appSize && (
                      <span><span className="font-bold">Scale:</span> {exp.appSize}</span>
                    )}
                    {exp.companyUrl && (
                      <span>
                        <span className="font-bold">Contract:</span>{' '}
                        <a 
                          href={normalizeUrl(exp.companyUrl)} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="underline text-slate-700"
                        >
                          {exp.companyUrl}
                        </a>
                      </span>
                    )}
                    {exp.projectUrl && (
                      <span>
                        <span className="font-bold">Project:</span>{' '}
                        <a 
                          href={normalizeUrl(exp.projectUrl)} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="underline text-slate-700"
                        >
                          {exp.projectUrl}
                        </a>
                      </span>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {(content.skills.technical?.length || content.skills.languages?.length || content.skills.frameworks?.length || content.skills.tools?.length) && (
        <section className="mb-6">
          <h2 className="text-lg font-bold text-slate-900 mb-4 uppercase tracking-wide">Skills</h2>
          <div className="grid grid-cols-2 gap-4">
            {content.skills.technical && content.skills.technical.length > 0 && (
              <div>
                <h3 className="font-bold text-slate-800 mb-2 text-sm">Technical</h3>
                <p className="text-sm text-slate-700">{content.skills.technical.join(', ')}</p>
              </div>
            )}
            {content.skills.languages && content.skills.languages.length > 0 && (
              <div>
                <h3 className="font-bold text-slate-800 mb-2 text-sm">Languages</h3>
                <p className="text-sm text-slate-700">{content.skills.languages.join(', ')}</p>
              </div>
            )}
            {content.skills.frameworks && content.skills.frameworks.length > 0 && (
              <div>
                <h3 className="font-bold text-slate-800 mb-2 text-sm">Frameworks</h3>
                <p className="text-sm text-slate-700">{content.skills.frameworks.join(', ')}</p>
              </div>
            )}
            {content.skills.tools && content.skills.tools.length > 0 && (
              <div>
                <h3 className="font-bold text-slate-800 mb-2 text-sm">Tools</h3>
                <p className="text-sm text-slate-700">{content.skills.tools.join(', ')}</p>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Education */}
      {content.education.length > 0 && (
        <section className="mb-6">
          <h2 className="text-lg font-bold text-slate-900 mb-4 uppercase tracking-wide">Education</h2>
          <div className="space-y-3">
            {content.education.map((edu) => (
              <div key={edu.id}>
                <div className="flex justify-between items-baseline">
                  <h3 className="font-bold text-slate-900">{edu.degree}</h3>
                  <span className="text-sm text-slate-600">
                    {edu.startDate} {edu.endDate ? `- ${edu.endDate}` : ''}
                  </span>
                </div>
                <p className="text-slate-700">{edu.institution}</p>
                {edu.field && <p className="text-sm text-slate-600">{edu.field}</p>}
                {edu.gpa && <p className="text-sm text-slate-600">GPA: {edu.gpa}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {content.projects.length > 0 && (
        <section>
          <h2 className="text-lg font-bold text-slate-900 mb-4 uppercase tracking-wide">Projects</h2>
          <div className="space-y-4">
            {content.projects.map((project) => (
              <div key={project.id}>
                <h3 className="font-bold text-slate-900">{project.name}</h3>
                <p className="text-sm text-slate-700 mb-2">{project.description}</p>
                {project.technologies.length > 0 && (
                  <p className="text-sm text-slate-600">
                    <span className="font-bold">Tech:</span> {project.technologies.join(', ')}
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


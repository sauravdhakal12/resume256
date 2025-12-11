import { ResumeContent } from '@/lib/types';
import { renderTextWithLinks } from '@/lib/utils/linkify';
import { formatUrlForDisplay, normalizeUrl } from '@/lib/utils/format-url';

interface TemplateProps {
  content: ResumeContent;
  colorScheme?: string | null;
}

/**
 * Leadership Focused Template
 * Optimized for leadership roles and behavioral interviews
 * Emphasizes metrics, impact, and STAR format
 */
export default function LeadershipFocusedTemplate({ content }: TemplateProps) {
  return (
    <div className="max-w-4xl mx-auto bg-white p-10 shadow-xl" id="resume-content">
      {/* Header */}
      <header className="mb-8 pb-6 border-b-2 border-slate-300">
        <h1 className="text-4xl font-bold text-slate-900 mb-1 tracking-tight">{content.contact.name}</h1>
        {content.contact.title && (
          <p className="text-lg text-slate-600 mb-2 font-medium">{content.contact.title}</p>
        )}
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-slate-600">
          {content.contact.email && (
            <a href={`mailto:${content.contact.email}`} className="hover:text-slate-900">
              {content.contact.email}
            </a>
          )}
          {content.contact.phone && <span>{content.contact.phone}</span>}
          {content.contact.location && <span>{content.contact.location}</span>}
          {content.contact.linkedin && (
            <a
              href={normalizeUrl(content.contact.linkedin)}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900"
            >
              {formatUrlForDisplay(content.contact.linkedin)}
            </a>
          )}
          {content.contact.github && (
            <a
              href={normalizeUrl(content.contact.github)}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900"
            >
              {formatUrlForDisplay(content.contact.github)}
            </a>
          )}
          {content.contact.website && (
            <a
              href={normalizeUrl(content.contact.website)}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900"
            >
              {formatUrlForDisplay(content.contact.website)}
            </a>
          )}
        </div>
      </header>

      {/* Summary */}
      {content.summary && (
        <section className="mb-6">
          <p className="text-slate-700 leading-relaxed">{content.summary}</p>
        </section>
      )}

      {/* Experience - Metrics Focused */}
      {content.experience.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xl font-bold text-slate-900 mb-4 uppercase tracking-wide border-b-2 border-slate-300 pb-2">
            Professional Experience
          </h2>
          <div className="space-y-5">
            {content.experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">{exp.position}</h3>
                    <p className="text-slate-700 font-bold">{renderTextWithLinks(exp.company, 'font-bold')}</p>
                  </div>
                  <div className="text-right text-sm text-slate-600">
                    {exp.startDate} {exp.endDate ? `- ${exp.endDate}` : '- Present'}
                  </div>
                </div>
                {exp.location && <p className="text-sm text-slate-600 mb-2">{exp.location}</p>}
                <ul className="space-y-1 text-slate-700 ml-4">
                  {exp.description.map((desc, idx) => (
                    <li key={idx} className="text-sm flex items-start leading-relaxed">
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
          <h2 className="text-xl font-bold text-slate-900 mb-4 uppercase tracking-wide border-b-2 border-slate-300 pb-2">
            Skills
          </h2>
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
          <h2 className="text-xl font-bold text-slate-900 mb-4 uppercase tracking-wide border-b-2 border-slate-300 pb-2">
            Education
          </h2>
          <div className="space-y-4">
            {content.education.map((edu) => (
              <div key={edu.id}>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-slate-900">{edu.degree}</h3>
                    <p className="text-slate-700">{edu.institution}</p>
                  </div>
                  <div className="text-right text-sm text-slate-600">
                    {edu.startDate} {edu.endDate ? `- ${edu.endDate}` : ''}
                  </div>
                </div>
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
          <h2 className="text-xl font-bold text-slate-900 mb-4 uppercase tracking-wide border-b-2 border-slate-300 pb-2">
            Projects
          </h2>
          <div className="space-y-4">
            {content.projects.map((project) => (
              <div key={project.id}>
                <h3 className="font-bold text-slate-900">{project.name}</h3>
                <p className="text-sm text-slate-700 mb-2">{project.description}</p>
                {project.technologies.length > 0 && (
                  <p className="text-sm text-slate-600">
                    <span className="font-bold">Technologies:</span> {project.technologies.join(', ')}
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


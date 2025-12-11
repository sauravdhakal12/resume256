import { ResumeContent } from '@/lib/types';
import { renderTextWithLinks } from '@/lib/utils/linkify';
import { formatUrlForDisplay, normalizeUrl } from '@/lib/utils/format-url';

interface TemplateProps {
  content: ResumeContent;
}

export default function MinimalTemplate({ content }: TemplateProps) {
  return (
    <div className="max-w-3xl mx-auto bg-white p-14 shadow-xl" id="resume-content">
      {/* Header */}
      <header className="mb-10 text-center">
        <h1 className="text-[3.25rem] font-normal text-slate-900 mb-2 tracking-tight leading-none">
          {content.contact.name}
        </h1>
        {content.contact.title && (
          <p className="text-lg text-slate-600 mb-4 font-medium">{content.contact.title}</p>
        )}
        <div className="flex justify-center flex-wrap gap-x-4 gap-y-2 text-sm text-slate-600">
          {content.contact.email && <span className="font-normal">{content.contact.email}</span>}
          {content.contact.phone && <span className="text-slate-400">•</span>}
          {content.contact.phone && <span className="font-normal">{content.contact.phone}</span>}
          {content.contact.location && <span className="text-slate-400">•</span>}
          {content.contact.location && <span className="font-normal">{content.contact.location}</span>}
        </div>
        {(content.contact.linkedin || content.contact.github || content.contact.website) && (
          <div className="flex justify-center flex-wrap gap-x-5 gap-y-2 text-sm text-slate-500 mt-1">
            {content.contact.linkedin && (
              <a
                href={normalizeUrl(content.contact.linkedin)}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-slate-900 transition-colors font-normal"
              >
                {formatUrlForDisplay(content.contact.linkedin)}
              </a>
            )}
            {content.contact.github && (
              <a
                href={normalizeUrl(content.contact.github)}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-slate-900 transition-colors font-normal"
              >
                {formatUrlForDisplay(content.contact.github)}
              </a>
            )}
            {content.contact.website && (
              <a
                href={normalizeUrl(content.contact.website)}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-slate-900 transition-colors font-normal"
              >
                {formatUrlForDisplay(content.contact.website)}
              </a>
            )}
          </div>
        )}
      </header>

      {/* Summary */}
      {content.summary && (
        <section className="mb-10 pb-8 border-b border-slate-200">
          <p className="text-slate-700 leading-relaxed text-center text-[15px] max-w-2xl mx-auto">
            {content.summary}
          </p>
        </section>
      )}

      {/* Experience */}
      {content.experience && content.experience.length > 0 && (
        <section className="mb-10 pb-8 border-b border-slate-200">
          <h2 className="text-xs font-bold text-slate-900 mb-6 uppercase tracking-[0.2em] text-center">
            Experience
          </h2>
          <div className="space-y-8">
            {content.experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline mb-2">
                  <h3 className="text-lg font-bold text-slate-900">{exp.position}</h3>
                  <span className="text-sm text-slate-500 font-normal whitespace-nowrap ml-4">
                    {exp.startDate} — {exp.current ? 'Present' : exp.endDate}
                  </span>
                </div>
                <p className="text-slate-600 font-normal mb-3">{renderTextWithLinks(exp.company, 'font-normal')}</p>
                {exp.description && exp.description.length > 0 && (
                  <ul className="space-y-2 text-slate-700 text-sm leading-relaxed">
                    {exp.description.map((item, idx) => (
                      item && (
                        <li key={idx} className="flex items-start leading-relaxed">
                          <span className="mr-3 text-slate-400 leading-relaxed">—</span>
                          <span className="flex-1">{renderTextWithLinks(item)}</span>
                        </li>
                      )
                    ))}
                  </ul>
                )}
                {(exp.teamSize || exp.companyUrl || exp.appSize || exp.projectUrl) && (
                  <div className="mt-2 text-sm text-slate-600 flex flex-wrap gap-x-3 gap-y-1">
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
                          className="underline text-slate-600"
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
                          className="underline text-slate-600"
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

      {/* Education */}
      {content.education && content.education.length > 0 && (
        <section className="mb-10 pb-8 border-b border-slate-200">
          <h2 className="text-xs font-bold text-slate-900 mb-6 uppercase tracking-[0.2em] text-center">
            Education
          </h2>
          <div className="space-y-5">
            {content.education.map((edu) => (
              <div key={edu.id}>
                <div className="flex justify-between items-baseline">
                  <h3 className="text-lg font-bold text-slate-900">
                    {edu.degree}
                    {edu.field && ` in ${edu.field}`}
                  </h3>
                  <span className="text-sm text-slate-500 font-normal whitespace-nowrap ml-4">
                    {edu.startDate} — {edu.endDate}
                  </span>
                </div>
                <p className="text-slate-600 font-normal mt-1">{edu.institution}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {(content.skills.technical?.length || content.skills.languages?.length || content.skills.frameworks?.length || content.skills.tools?.length) && (
        <section className="mb-10 pb-8 border-b border-slate-200">
          <h2 className="text-xs font-bold text-slate-900 mb-6 uppercase tracking-[0.2em] text-center">
            Skills
          </h2>
          <div className="space-y-3 text-sm">
            {content.skills.technical && content.skills.technical.length > 0 && (
              <p className="text-slate-700 leading-relaxed">
                <span className="font-bold text-slate-900">Technical:</span>{' '}
                {content.skills.technical.join(' • ')}
              </p>
            )}
            {content.skills.languages && content.skills.languages.length > 0 && (
              <p className="text-slate-700 leading-relaxed">
                <span className="font-bold text-slate-900">Languages:</span>{' '}
                {content.skills.languages.join(' • ')}
              </p>
            )}
            {content.skills.frameworks && content.skills.frameworks.length > 0 && (
              <p className="text-slate-700 leading-relaxed">
                <span className="font-bold text-slate-900">Frameworks:</span>{' '}
                {content.skills.frameworks.join(' • ')}
              </p>
            )}
            {content.skills.tools && content.skills.tools.length > 0 && (
              <p className="text-slate-700 leading-relaxed">
                <span className="font-bold text-slate-900">Tools:</span>{' '}
                {content.skills.tools.join(' • ')}
              </p>
            )}
          </div>
        </section>
      )}

      {/* Projects */}
      {content.projects && content.projects.length > 0 && (
        <section className="mb-10">
          <h2 className="text-xs font-bold text-slate-900 mb-6 uppercase tracking-[0.2em] text-center">
            Projects
          </h2>
          <div className="space-y-6">
            {content.projects.map((project) => (
              <div key={project.id}>
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {project.name}
                  {(project.link || project.github) && (
                    <span className="text-sm font-normal text-slate-500 ml-3">
                      {project.link && (
                        <a
                          href={normalizeUrl(project.link)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-slate-900 transition-colors"
                        >
                          [View]
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={normalizeUrl(project.github)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-slate-900 ml-2 transition-colors"
                        >
                          [Code]
                        </a>
                      )}
                    </span>
                  )}
                </h3>
                <p className="text-slate-700 text-sm mb-2 leading-relaxed">{project.description}</p>
                {project.technologies && project.technologies.length > 0 && (
                  <p className="text-slate-500 text-xs">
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


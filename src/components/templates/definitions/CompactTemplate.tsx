import { ResumeContent } from '@/lib/types';
import { renderTextWithLinks } from '@/lib/utils/linkify';
import { formatUrlForDisplay, normalizeUrl } from '@/lib/utils/format-url';

interface TemplateProps {
  content: ResumeContent;
}

export default function CompactTemplate({ content }: TemplateProps) {
  return (
    <div className="max-w-4xl mx-auto bg-white p-7 shadow-xl text-sm" id="resume-content">
      {/* Compact header */}
      <header className="border-b-[3px] border-slate-900 pb-4 mb-5">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-[2rem] font-bold text-slate-900 tracking-tight leading-tight">{content.contact.name}</h1>
            {content.contact.title && (
              <p className="text-sm text-slate-600 mt-1 font-medium">{content.contact.title}</p>
            )}
          </div>
          <div className="text-right text-xs text-slate-600 space-y-1 leading-relaxed">
            {content.contact.email && (
              <div>
                <a href={`mailto:${content.contact.email}`} className="hover:text-slate-900 transition-colors font-normal">
                  {content.contact.email}
                </a>
              </div>
            )}
            {content.contact.phone && <div className="font-normal">{content.contact.phone}</div>}
            {content.contact.location && <div className="font-normal">{content.contact.location}</div>}
            <div className="flex gap-2.5 justify-end mt-1.5">
              {content.contact.linkedin && (
                <a href={normalizeUrl(content.contact.linkedin)} target="_blank" rel="noopener noreferrer" className="hover:text-slate-900 transition-colors font-bold">
                  {formatUrlForDisplay(content.contact.linkedin)}
                </a>
              )}
              {content.contact.github && (
                <a href={normalizeUrl(content.contact.github)} target="_blank" rel="noopener noreferrer" className="hover:text-slate-900 transition-colors font-bold">
                  {formatUrlForDisplay(content.contact.github)}
                </a>
              )}
              {content.contact.website && (
                <a href={normalizeUrl(content.contact.website)} target="_blank" rel="noopener noreferrer" className="hover:text-slate-900 transition-colors font-bold">
                  {formatUrlForDisplay(content.contact.website)}
                </a>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Two-column layout for maximum space efficiency */}
      <div className="grid grid-cols-3 gap-5">
        {/* Left column - Skills & Education */}
        <div className="col-span-1 space-y-5">
          {/* Skills */}
          {(content.skills.technical?.length || content.skills.languages?.length || content.skills.frameworks?.length || content.skills.tools?.length) && (
            <section>
              <h2 className="text-base font-bold text-slate-900 mb-3 uppercase tracking-wider border-b-2 border-slate-300 pb-1.5">
                Skills
              </h2>
              <div className="space-y-2.5">
                {content.skills.technical && content.skills.technical.length > 0 && (
                  <div>
                    <h3 className="font-bold text-slate-900 text-xs mb-1.5">Technical</h3>
                    <p className="text-slate-700 text-xs leading-relaxed">{content.skills.technical.join(', ')}</p>
                  </div>
                )}
                {content.skills.languages && content.skills.languages.length > 0 && (
                  <div>
                    <h3 className="font-bold text-slate-900 text-xs mb-1.5">Languages</h3>
                    <p className="text-slate-700 text-xs leading-relaxed">{content.skills.languages.join(', ')}</p>
                  </div>
                )}
                {content.skills.frameworks && content.skills.frameworks.length > 0 && (
                  <div>
                    <h3 className="font-bold text-slate-900 text-xs mb-1.5">Frameworks</h3>
                    <p className="text-slate-700 text-xs leading-relaxed">{content.skills.frameworks.join(', ')}</p>
                  </div>
                )}
                {content.skills.tools && content.skills.tools.length > 0 && (
                  <div>
                    <h3 className="font-bold text-slate-900 text-xs mb-1.5">Tools</h3>
                    <p className="text-slate-700 text-xs leading-relaxed">{content.skills.tools.join(', ')}</p>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* Education */}
          {content.education && content.education.length > 0 && (
            <section>
              <h2 className="text-base font-bold text-slate-900 mb-3 uppercase tracking-wider border-b-2 border-slate-300 pb-1.5">
                Education
              </h2>
              <div className="space-y-3.5">
                {content.education.map((edu) => (
                  <div key={edu.id}>
                    <h3 className="font-bold text-slate-900 text-xs leading-tight">
                      {edu.degree}
                      {edu.field && ` in ${edu.field}`}
                    </h3>
                    <p className="text-slate-700 text-xs font-bold mt-0.5">{edu.institution}</p>
                    <p className="text-slate-600 text-xs font-normal mt-0.5">
                      {edu.startDate} - {edu.endDate}
                    </p>
                    {edu.gpa && <p className="text-slate-600 text-xs font-normal mt-0.5">GPA: {edu.gpa}</p>}
                    {edu.achievements && edu.achievements.length > 0 && (
                      <ul className="mt-1.5 space-y-1 text-xs text-slate-700 leading-relaxed">
                        {edu.achievements.map((achievement, idx) => (
                          <li key={idx}>• {achievement}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Right column - Summary, Experience, Projects */}
        <div className="col-span-2 space-y-5">
          {/* Summary */}
          {content.summary && (
            <section>
              <h2 className="text-base font-bold text-slate-900 mb-3 uppercase tracking-wider border-b-2 border-slate-300 pb-1.5">
                Professional Summary
              </h2>
              <p className="text-slate-700 leading-relaxed">{content.summary}</p>
            </section>
          )}

          {/* Experience */}
          {content.experience && content.experience.length > 0 && (
            <section>
              <h2 className="text-base font-bold text-slate-900 mb-3 uppercase tracking-wider border-b-2 border-slate-300 pb-1.5">
                Experience
              </h2>
              <div className="space-y-3.5">
                {content.experience.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex justify-between items-start mb-1">
                      <div>
                        <h3 className="font-bold text-slate-900">{exp.position}</h3>
                        <p className="text-slate-700 font-bold text-xs mt-0.5">{renderTextWithLinks(exp.company, 'font-bold text-xs')}</p>
                      </div>
                      <div className="text-right text-xs text-slate-600 ml-3">
                        <p className="whitespace-nowrap font-bold">
                          {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                        </p>
                      </div>
                    </div>
                    {exp.description && exp.description.length > 0 && (
                      <ul className="space-y-1 text-slate-700 text-xs mt-1.5 leading-relaxed">
                        {exp.description.map((item, i) => (
                          <li key={i} className="flex items-start leading-relaxed">
                            <span className="mr-2 text-slate-500 leading-relaxed">•</span>
                            <span className="flex-1">{renderTextWithLinks(item)}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {exp.technologies && exp.technologies.length > 0 && (
                      <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                        <span className="font-bold">Tech:</span> {exp.technologies.join(', ')}
                      </p>
                    )}
                    {(exp.teamSize || exp.companyUrl || exp.appSize || exp.projectUrl) && (
                      <div className="mt-1.5 text-xs text-slate-600 flex flex-wrap gap-x-3 gap-y-1 leading-relaxed">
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
                              className="hover:underline text-slate-700"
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
                              className="hover:underline text-slate-700"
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

          {/* Projects */}
          {content.projects && content.projects.length > 0 && (
            <section>
              <h2 className="text-base font-bold text-slate-900 mb-3 uppercase tracking-wider border-b-2 border-slate-300 pb-1.5">
                Projects
              </h2>
              <div className="space-y-3.5">
                {content.projects.map((project) => (
                  <div key={project.id}>
                    <div className="flex justify-between items-start">
                      <h3 className="font-bold text-slate-900">{project.name}</h3>
                      <div className="flex gap-2.5 text-xs ml-3">
                        {project.link && (
                          <a href={normalizeUrl(project.link)} target="_blank" rel="noopener noreferrer" className="text-sky-700 hover:text-sky-800 font-bold transition-colors">
                            Demo
                          </a>
                        )}
                        {project.github && (
                          <a href={normalizeUrl(project.github)} target="_blank" rel="noopener noreferrer" className="text-sky-700 hover:text-sky-800 font-bold transition-colors">
                            Code
                          </a>
                        )}
                      </div>
                    </div>
                    <p className="text-slate-700 text-xs mt-1 leading-relaxed">{project.description}</p>
                    {project.highlights && project.highlights.length > 0 && (
                      <ul className="mt-1.5 space-y-1 text-xs text-slate-700 leading-relaxed">
                        {project.highlights.map((highlight, idx) => (
                          <li key={idx} className="flex items-start leading-relaxed">
                            <span className="mr-2 text-slate-500 leading-relaxed">•</span>
                            <span className="flex-1">{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {project.technologies && project.technologies.length > 0 && (
                      <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                        <span className="font-bold">Tech:</span> {project.technologies.join(', ')}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}


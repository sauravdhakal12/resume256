import { ResumeContent } from '@/lib/types';
import { formatUrlForDisplay } from '@/lib/utils/format-url';

interface TemplateProps {
  content: ResumeContent;
}

/**
 * SidebarPro Resume Template
 * 
 * Inspired by SidebarPro Resume LaTeX template (Apache License 2.0)
 * Source: https://github.com/sidebarpro/SidebarPro-Resume
 * Author: Debarghya Das
 * 
 * Design Characteristics:
 * - Two-column asymmetric layout
 * - Minimalist design with clean typography
 * - Left sidebar for skills and education
 * - Main column for experience and projects
 * - Uses Lato and Raleway-inspired fonts
 * 
 * Best For: Experienced professionals, creative tech roles, visually appealing resumes
 */
export default function SidebarProTemplate({ content }: TemplateProps) {
  return (
    <div
      className="max-w-4xl mx-auto bg-white p-0"
      id="resume-content"
    >
      {/* Header */}
      <header className="bg-slate-800 text-white p-8">
        <h1 className="text-[2.5rem] font-light tracking-wide mb-1">
          {content.contact.name.split(' ')[0]} <span className="font-bold">{content.contact.name.split(' ').slice(1).join(' ')}</span>
        </h1>
        <div className="flex flex-wrap gap-3 text-sm font-light">
          {content.contact.email && (
            <a href={`mailto:${content.contact.email}`} className="hover:text-slate-300">
              {content.contact.email}
            </a>
          )}
          {content.contact.phone && <span>{content.contact.phone}</span>}
          {content.contact.linkedin && (
            <a href={content.contact.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-slate-300">
              {formatUrlForDisplay(content.contact.linkedin)}
            </a>
          )}
          {content.contact.github && (
            <a href={content.contact.github} target="_blank" rel="noopener noreferrer" className="hover:text-slate-300">
              {formatUrlForDisplay(content.contact.github)}
            </a>
          )}
        </div>
      </header>

      {/* Two-column layout */}
      <div className="flex">
        {/* Left Sidebar - 35% */}
        <aside className="w-[35%] bg-slate-50 p-6 border-r-2 border-slate-200">
          {/* Education */}
          <section className="mb-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800 mb-3 pb-1 border-b border-slate-300">
              Education
            </h2>
            <div className="space-y-4">
              {content.education.map((edu) => (
                <div key={edu.id} className="text-sm">
                  <div className="font-bold text-slate-900">{edu.institution}</div>
                  <div className="text-slate-700 mt-1">{edu.degree}</div>
                  <div className="text-slate-600 text-xs mt-1">{edu.field}</div>
                  <div className="text-slate-500 text-xs mt-1">
                    {edu.startDate} - {edu.endDate || 'Present'}
                  </div>
                  {edu.gpa && (
                    <div className="text-slate-600 text-xs mt-1">GPA: {edu.gpa}</div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Skills */}
          <section className="mb-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800 mb-3 pb-1 border-b border-slate-300">
              Skills
            </h2>
            <div className="space-y-3">
              {content.skills.technical && content.skills.technical.length > 0 && (
                <div className="text-sm">
                  <div className="font-semibold text-slate-700 mb-1">Languages</div>
                  <div className="text-slate-600 text-xs leading-relaxed">
                    {content.skills.technical.join(' • ')}
                  </div>
                </div>
              )}
              {content.skills.frameworks && content.skills.frameworks.length > 0 && (
                <div className="text-sm">
                  <div className="font-semibold text-slate-700 mb-1">Frameworks</div>
                  <div className="text-slate-600 text-xs leading-relaxed">
                    {content.skills.frameworks.join(' • ')}
                  </div>
                </div>
              )}
              {content.skills.tools && content.skills.tools.length > 0 && (
                <div className="text-sm">
                  <div className="font-semibold text-slate-700 mb-1">Tools</div>
                  <div className="text-slate-600 text-xs leading-relaxed">
                    {content.skills.tools.join(' • ')}
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Summary */}
          {content.summary && (
            <section className="mb-6">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800 mb-3 pb-1 border-b border-slate-300">
                About
              </h2>
              <p className="text-xs text-slate-600 leading-relaxed">
                {content.summary}
              </p>
            </section>
          )}
        </aside>

        {/* Main Content - 65% */}
        <main className="w-[65%] p-6">
          {/* Experience */}
          <section className="mb-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800 mb-4 pb-1 border-b border-slate-300">
              Experience
            </h2>
            <div className="space-y-5">
              {content.experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-start mb-1">
                    <div>
                      <h3 className="font-bold text-slate-900">{exp.position}</h3>
                      <div className="text-sm text-slate-700 italic">{exp.company} | {exp.location}</div>
                    </div>
                    <div className="text-xs text-slate-500 text-right whitespace-nowrap ml-4">
                      {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                    </div>
                  </div>
                  <ul className="list-none space-y-1 mt-2">
                    {exp.description.map((item, idx) => (
                      <li key={idx} className="text-sm text-slate-700 relative pl-4">
                        <span className="absolute left-0 text-slate-400">▸</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                  {exp.technologies && exp.technologies.length > 0 && (
                    <div className="mt-2 text-xs text-slate-500">
                      <span className="font-semibold">Tech:</span> {exp.technologies.join(', ')}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Projects */}
          {content.projects && content.projects.length > 0 && (
            <section className="mb-6">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800 mb-4 pb-1 border-b border-slate-300">
                Projects
              </h2>
              <div className="space-y-4">
                {content.projects.map((project) => (
                  <div key={project.id}>
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="font-bold text-slate-900">{project.name}</h3>
                      {(project.link || project.github) && (
                        <div className="text-xs text-slate-500 flex gap-2">
                          {project.link && (
                            <a href={project.link} target="_blank" rel="noopener noreferrer" className="hover:text-slate-700">
                              Demo
                            </a>
                          )}
                          {project.github && (
                            <a href={project.github} target="_blank" rel="noopener noreferrer" className="hover:text-slate-700">
                              Code
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                    <p className="text-sm text-slate-700 mb-2">{project.description}</p>
                    {project.highlights && project.highlights.length > 0 && (
                      <ul className="list-none space-y-1">
                        {project.highlights.map((highlight, idx) => (
                          <li key={idx} className="text-sm text-slate-700 relative pl-4">
                            <span className="absolute left-0 text-slate-400">▸</span>
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    )}
                    {project.technologies && project.technologies.length > 0 && (
                      <div className="mt-2 text-xs text-slate-500">
                        <span className="font-semibold">Tech:</span> {project.technologies.join(', ')}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}


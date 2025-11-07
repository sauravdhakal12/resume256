import { ResumeContent } from '@/lib/types';
import { formatUrlForDisplay } from '@/lib/utils/format-url';

interface TemplateProps {
  content: ResumeContent;
}

export default function CorporateTemplate({ content }: TemplateProps) {
  return (
    <div className="max-w-4xl mx-auto bg-white p-12 shadow-2xl" id="resume-content">
      {/* Corporate Header - Conservative and Professional */}
      <header className="border-b-4 border-slate-900 pb-6 mb-8">
        <h1 className="text-[2.5rem] font-bold text-slate-900 mb-4 tracking-tight leading-tight" style={{ fontFamily: 'serif' }}>
          {content.contact.name}
        </h1>
        
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-700">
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

      {/* Professional Summary */}
      {content.summary && (
        <section className="mb-8">
          <h2 className="text-lg font-bold text-slate-900 mb-4 uppercase tracking-wider border-b-2 border-slate-300 pb-2" style={{ fontFamily: 'serif' }}>
            Executive Summary
          </h2>
          <p className="text-slate-800 leading-relaxed">{content.summary}</p>
        </section>
      )}

      {/* Core Competencies */}
      {(content.skills.technical?.length || content.skills.languages?.length || content.skills.frameworks?.length || content.skills.tools?.length) && (
        <section className="mb-8">
          <h2 className="text-lg font-bold text-slate-900 mb-4 uppercase tracking-wider border-b-2 border-slate-300 pb-2" style={{ fontFamily: 'serif' }}>
            Core Competencies
          </h2>
          <div className="space-y-4">
            {content.skills.technical && content.skills.technical.length > 0 && (
              <div>
                <h3 className="font-bold text-slate-900 text-sm mb-2">Technical Expertise</h3>
                <p className="text-slate-700 leading-relaxed">{content.skills.technical.join(' • ')}</p>
              </div>
            )}
            {content.skills.languages && content.skills.languages.length > 0 && (
              <div>
                <h3 className="font-bold text-slate-900 text-sm mb-2">Programming Languages</h3>
                <p className="text-slate-700 leading-relaxed">{content.skills.languages.join(' • ')}</p>
              </div>
            )}
            {content.skills.frameworks && content.skills.frameworks.length > 0 && (
              <div>
                <h3 className="font-bold text-slate-900 text-sm mb-2">Frameworks & Technologies</h3>
                <p className="text-slate-700 leading-relaxed">{content.skills.frameworks.join(' • ')}</p>
              </div>
            )}
            {content.skills.tools && content.skills.tools.length > 0 && (
              <div>
                <h3 className="font-bold text-slate-900 text-sm mb-2">Tools & Platforms</h3>
                <p className="text-slate-700 leading-relaxed">{content.skills.tools.join(' • ')}</p>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Professional Experience */}
      {content.experience && content.experience.length > 0 && (
        <section className="mb-8">
          <h2 className="text-lg font-bold text-slate-900 mb-5 uppercase tracking-wider border-b-2 border-slate-300 pb-2" style={{ fontFamily: 'serif' }}>
            Professional Experience
          </h2>
          <div className="space-y-6">
            {content.experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-base font-bold text-slate-900" style={{ fontFamily: 'serif' }}>{exp.position}</h3>
                    <p className="text-slate-800 font-semibold">{exp.company}</p>
                  </div>
                  <div className="text-right text-sm text-slate-700 font-medium ml-4">
                    <p className="whitespace-nowrap">
                      {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                    </p>
                    {exp.location && <p className="mt-0.5">{exp.location}</p>}
                  </div>
                </div>
                {exp.description && exp.description.length > 0 && (
                  <ul className="space-y-1.5 text-sm text-slate-700 leading-relaxed ml-4">
                    {exp.description.map((item, i) => (
                      <li key={i} className="flex">
                        <span className="mr-3 mt-1">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {exp.technologies && exp.technologies.length > 0 && (
                  <p className="text-xs text-slate-600 mt-2 ml-4">
                    <span className="font-semibold">Technologies:</span> {exp.technologies.join(', ')}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Key Projects */}
      {content.projects && content.projects.length > 0 && (
        <section className="mb-8">
          <h2 className="text-lg font-bold text-slate-900 mb-5 uppercase tracking-wider border-b-2 border-slate-300 pb-2" style={{ fontFamily: 'serif' }}>
            Key Projects
          </h2>
          <div className="space-y-5">
            {content.projects.map((project) => (
              <div key={project.id}>
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-base font-bold text-slate-900" style={{ fontFamily: 'serif' }}>{project.name}</h3>
                  <div className="flex gap-3 text-xs font-semibold ml-4">
                    {project.link && (
                      <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-slate-700 hover:text-slate-900 underline">
                        View Demo
                      </a>
                    )}
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-slate-700 hover:text-slate-900 underline">
                        View Code
                      </a>
                    )}
                  </div>
                </div>
                <p className="text-slate-700 text-sm mb-2 leading-relaxed">{project.description}</p>
                {project.highlights && project.highlights.length > 0 && (
                  <ul className="space-y-1.5 text-sm text-slate-700 leading-relaxed ml-4">
                    {project.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex">
                        <span className="mr-3 mt-1">•</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {project.technologies && project.technologies.length > 0 && (
                  <p className="text-xs text-slate-600 mt-2 ml-4">
                    <span className="font-semibold">Technologies:</span> {project.technologies.join(', ')}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {content.education && content.education.length > 0 && (
        <section>
          <h2 className="text-lg font-bold text-slate-900 mb-5 uppercase tracking-wider border-b-2 border-slate-300 pb-2" style={{ fontFamily: 'serif' }}>
            Education
          </h2>
          <div className="space-y-4">
            {content.education.map((edu) => (
              <div key={edu.id}>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-base font-bold text-slate-900" style={{ fontFamily: 'serif' }}>
                      {edu.degree}{edu.field && ` in ${edu.field}`}
                    </h3>
                    <p className="text-slate-800 font-semibold">{edu.institution}</p>
                  </div>
                  <div className="text-right text-sm text-slate-700 font-medium ml-4">
                    <p className="whitespace-nowrap">
                      {edu.startDate} – {edu.endDate}
                    </p>
                    {edu.location && <p className="mt-0.5">{edu.location}</p>}
                  </div>
                </div>
                {edu.gpa && <p className="text-slate-700 text-sm mt-1">GPA: {edu.gpa}</p>}
                {edu.achievements && edu.achievements.length > 0 && (
                  <ul className="mt-2 space-y-1 text-sm text-slate-700 leading-relaxed ml-4">
                    {edu.achievements.map((achievement, idx) => (
                      <li key={idx} className="flex">
                        <span className="mr-3 mt-1">•</span>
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


import { ResumeContent } from '@/lib/types';
import { formatUrlForDisplay, normalizeUrl } from '@/lib/utils/format-url';
import { renderTextWithLinks } from '@/lib/utils/linkify';
import { getColorScheme } from '@/lib/resume-colors';
import ProfilePhotoDisplay from '../ProfilePhotoDisplay';
import { getTemplatePhotoConfig } from '@/lib/template-metadata';

interface TemplateProps {
  content: ResumeContent;
  colorScheme?: string | null;
}

export default function CreativeTemplate({ content, colorScheme }: TemplateProps) {
  // Get the color scheme (defaults to vibrant if not specified)
  const colors = getColorScheme('creative', colorScheme);
  const photoConfig = getTemplatePhotoConfig('creative');
  
  return (
    <div className="max-w-4xl mx-auto bg-white p-8 shadow-xl" id="resume-content" style={{ isolation: 'isolate' }}>
      {/* Header with creative design */}
      <header
        className="relative text-white p-8 rounded-2xl mb-8 overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(to right, ${colors.headerGradientStart}, ${colors.headerGradientMid}, ${colors.headerGradientEnd})`,
          WebkitPrintColorAdjust: 'exact'
        }}
      >
        <div className="absolute -top-32 -right-32 w-64 h-64 bg-white opacity-10 rounded-full"></div>
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-white opacity-10 rounded-full"></div>
        <div className="relative z-10 flex items-center gap-6">
          {/* Profile Photo */}
          <ProfilePhotoDisplay
            photo={content.contact.profilePhoto}
            name={content.contact.name}
            config={photoConfig}
            showPlaceholder={true}
            placeholderPrimaryColor={colors.headerGradientStart}
            placeholderSecondaryColor={colors.headerGradientEnd}
            style={{
              border: '4px solid rgba(255, 255, 255, 0.9)',
              boxShadow: '0 8px 20px rgba(0, 0, 0, 0.25)',
            }}
          />
          <div className="flex-1">
            <h1 className="text-5xl font-bold mb-1 tracking-tight">{content.contact.name}</h1>
            {content.contact.title && (
              <p className="text-lg opacity-90 mb-3 font-medium">{content.contact.title}</p>
            )}
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
            {content.contact.email && (
              <a href={`mailto:${content.contact.email}`} className="hover:underline">
                {content.contact.email}
              </a>
            )}
            {content.contact.phone && <span>{content.contact.phone}</span>}
            {content.contact.location && <span>{content.contact.location}</span>}
            {content.contact.linkedin && (
              <a href={normalizeUrl(content.contact.linkedin)} target="_blank" rel="noopener noreferrer" className="hover:underline">
                {formatUrlForDisplay(content.contact.linkedin)}
              </a>
            )}
            {content.contact.github && (
              <a href={normalizeUrl(content.contact.github)} target="_blank" rel="noopener noreferrer" className="hover:underline">
                {formatUrlForDisplay(content.contact.github)}
              </a>
            )}
            {content.contact.website && (
              <a href={normalizeUrl(content.contact.website)} target="_blank" rel="noopener noreferrer" className="hover:underline">
                {formatUrlForDisplay(content.contact.website)}
              </a>
            )}
            </div>
          </div>
        </div>
      </header>

      {/* Summary */}
      {content.summary && (
        <section
          className="bg-white p-6 rounded-2xl shadow-md mb-6 border-l-4"
          style={{
            borderColor: colors.accent1,
            boxShadow: '0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)',
            filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.08))',
            WebkitPrintColorAdjust: 'exact',
            backgroundClip: 'padding-box',
            isolation: 'isolate'
          }}
        >
          <h2 className="text-2xl font-bold mb-3" style={{ color: colors.accent1Dark }}>About Me</h2>
          <p className="text-gray-800 leading-relaxed text-lg">{content.summary}</p>
        </section>
      )}

      {/* Skills with creative pill design */}
      {(content.skills.technical?.length || content.skills.languages?.length || content.skills.frameworks?.length || content.skills.tools?.length) && (
        <section
          className="bg-white p-6 rounded-2xl shadow-md mb-6 border-l-4"
          style={{
            borderColor: colors.accent2,
            boxShadow: '0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)',
            filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.08))',
            WebkitPrintColorAdjust: 'exact',
            backgroundClip: 'padding-box',
            isolation: 'isolate'
          }}
        >
          <h2 className="text-2xl font-bold mb-4" style={{ color: colors.accent2Dark }}>Skills & Expertise</h2>
          <div className="space-y-4">
            {content.skills.technical && content.skills.technical.length > 0 && (
              <div>
                <h3 className="font-bold text-gray-800 mb-2 text-sm uppercase tracking-wide">Technical</h3>
                <div className="flex flex-wrap gap-2">
{content.skills.technical.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-4 py-2 rounded-full text-sm font-normal"
                      style={{
                        backgroundColor: colors.skillBadge1Bg,
                        color: colors.skillBadge1Text,
                        borderColor: colors.skillBadge1Border,
                        borderWidth: '1px',
                        borderStyle: 'solid',
                        boxShadow: '0 1px 2px rgba(0,0,0,0.06)',
                        filter: 'drop-shadow(0 1px 1px rgba(0,0,0,0.06))',
                        WebkitPrintColorAdjust: 'exact'
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {content.skills.languages && content.skills.languages.length > 0 && (
              <div>
                <h3 className="font-bold text-gray-800 mb-2 text-sm uppercase tracking-wide">Languages</h3>
                <div className="flex flex-wrap gap-2">
{content.skills.languages.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-4 py-2 rounded-full text-sm font-normal"
                      style={{
                        backgroundColor: colors.skillBadge2Bg,
                        color: colors.skillBadge2Text,
                        borderColor: colors.skillBadge2Border,
                        borderWidth: '1px',
                        borderStyle: 'solid',
                        boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                        WebkitPrintColorAdjust: 'exact'
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {content.skills.frameworks && content.skills.frameworks.length > 0 && (
              <div>
                <h3 className="font-bold text-gray-800 mb-2 text-sm uppercase tracking-wide">Frameworks</h3>
                <div className="flex flex-wrap gap-2">
{content.skills.frameworks.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-4 py-2 rounded-full text-sm font-normal"
                      style={{
                        backgroundColor: colors.skillBadge3Bg,
                        color: colors.skillBadge3Text,
                        borderColor: colors.skillBadge3Border,
                        borderWidth: '1px',
                        borderStyle: 'solid',
                        boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                        WebkitPrintColorAdjust: 'exact'
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {content.skills.tools && content.skills.tools.length > 0 && (
              <div>
                <h3 className="font-bold text-gray-800 mb-2 text-sm uppercase tracking-wide">Tools</h3>
                <div className="flex flex-wrap gap-2">
{content.skills.tools.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-4 py-2 rounded-full text-sm font-normal"
                      style={{
                        backgroundColor: colors.skillBadge4Bg,
                        color: colors.skillBadge4Text,
                        borderColor: colors.skillBadge4Border,
                        borderWidth: '1px',
                        borderStyle: 'solid',
                        boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                        WebkitPrintColorAdjust: 'exact'
                      }}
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
          className="bg-white p-6 rounded-2xl shadow-md mb-6 border-l-4"
          style={{
            borderColor: colors.accent3,
            boxShadow: '0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)',
            filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.08))',
            WebkitPrintColorAdjust: 'exact',
            backgroundClip: 'padding-box',
            isolation: 'isolate'
          }}
        >
          <h2 className="text-2xl font-bold mb-4" style={{ color: colors.accent3Dark }}>Experience</h2>
          <div className="space-y-6">
            {content.experience.map((exp) => (
              <div key={exp.id} className="relative pl-6 border-l-4" style={{ borderColor: colors.primary }}>
                <div className="absolute -left-2 top-0 w-4 h-4 rounded-full" style={{ backgroundColor: colors.primary }}></div>
                <div className="mb-2">
                  <h3 className="text-xl font-bold text-gray-900">{exp.position}</h3>
                  <p className="text-lg font-bold" style={{ color: colors.primary }}>{renderTextWithLinks(exp.company, 'font-bold')}</p>
                  <div className="flex flex-wrap gap-2 text-sm text-gray-600 mt-1">
                    <span className="font-normal">
                      {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                    </span>
                    {exp.location && <span>• {exp.location}</span>}
                  </div>
                </div>
                {exp.description && exp.description.length > 0 && (
                  <ul className="space-y-1 text-gray-800 mb-2 ml-4">
                    {exp.description.map((item, i) => (
                      <li key={i} className="flex items-start leading-relaxed">
                        <span className="mr-2 flex-shrink-0 leading-relaxed text-gray-500">•</span>
                        <span className="flex-1">{renderTextWithLinks(item)}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {exp.technologies && exp.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2">
{exp.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="px-2 py-1 rounded text-xs font-normal"
                        style={{
                          backgroundColor: colors.badgeBg,
                          color: colors.badgeText,
                          boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                          WebkitPrintColorAdjust: 'exact'
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
                {(exp.teamSize || exp.companyUrl || exp.appSize || exp.projectUrl) && (
                  <div className="mt-3 text-xs text-slate-600 flex flex-wrap gap-x-3 gap-y-1">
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
                          style={{ color: colors.primary }}
                          className="hover:underline"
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
                          style={{ color: colors.primary }}
                          className="hover:underline"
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
        <section
          className="bg-white p-6 rounded-2xl shadow-md mb-6 border-l-4"
          style={{
            borderColor: colors.accent4,
            boxShadow: '0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)',
            filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.08))',
            WebkitPrintColorAdjust: 'exact',
            backgroundClip: 'padding-box',
            isolation: 'isolate'
          }}
        >
          <h2 className="text-2xl font-bold mb-4" style={{ color: colors.accent4Dark }}>Projects</h2>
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
                        className="bg-white px-2 py-1 rounded text-xs font-normal"
                        style={{
                          color: colors.accentText,
                          boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                          WebkitPrintColorAdjust: 'exact'
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
                <div className="flex gap-3 text-sm">
                  {project.link && (
                    <a
                      href={normalizeUrl(project.link)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline font-normal"
                      style={{ color: colors.primary }}
                    >
                      Live
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={normalizeUrl(project.github)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline font-normal"
                      style={{ color: colors.primary }}
                    >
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
          className="bg-white p-6 rounded-2xl shadow-md border-l-4"
          style={{
            borderColor: colors.accent3,
            boxShadow: '0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)',
            filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.08))',
            WebkitPrintColorAdjust: 'exact',
            backgroundClip: 'padding-box',
            isolation: 'isolate'
          }}
        >
          <h2 className="text-2xl font-bold mb-4" style={{ color: colors.accent3Dark }}>Education</h2>
          <div className="space-y-4">
            {content.education.map((edu) => (
              <div key={edu.id} className="border-l-4 pl-4" style={{ borderColor: colors.accent3 }}>
                <h3 className="text-lg font-bold text-gray-900">
                  {edu.degree}
                  {edu.field && ` in ${edu.field}`}
                </h3>
                <p className="font-bold" style={{ color: colors.accent3 }}>{edu.institution}</p>
                <div className="flex flex-wrap gap-2 text-sm text-gray-600 mt-1">
                  <span>{edu.startDate} - {edu.endDate}</span>
                  {edu.location && <span>• {edu.location}</span>}
                  {edu.gpa && <span>• GPA: {edu.gpa}</span>}
                </div>
                {edu.achievements && edu.achievements.length > 0 && (
                  <ul className="text-sm text-gray-800 mt-2 ml-4">
                    {edu.achievements.map((achievement, idx) => (
                      <li key={idx} className="flex items-start leading-relaxed">
                        <span className="mr-2 flex-shrink-0 leading-relaxed text-gray-500">•</span>
                        <span className="flex-1">{achievement}</span>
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


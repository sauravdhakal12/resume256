import { Experience } from '@/lib/types';
import { renderTextWithLinks } from '@/lib/utils/linkify';
import { normalizeUrl } from '@/lib/utils/format-url';

interface ExperienceSectionProps {
    experience: Experience[];
    colors: any;
}

export default function ExperienceSection({ experience, colors }: ExperienceSectionProps) {
    if (!experience || experience.length === 0) return null;

    return (
        <section className="bg-slate-900 border-l-4 p-7 mb-8"
            style={{
                borderColor: colors.accent1,
                boxShadow: `0 10px 15px ${colors.accent1}1A, 0 4px 6px ${colors.accent1}0D`,
                filter: `drop-shadow(0 4px 8px ${colors.accent1}14)`,
                WebkitPrintColorAdjust: 'exact',
                backgroundClip: 'padding-box',
                isolation: 'isolate'
            }}>
            <h2 className="text-xl font-bold mb-6 uppercase tracking-wider font-mono flex items-center"
                style={{ color: colors.accent1Dark }}>
                <span className="mr-3" style={{ color: colors.accent2 }}>{'//'}</span> WORK.HISTORY
            </h2>
            <div className="space-y-7">
                {experience.map((exp) => (
                    <div key={exp.id} className="border-l-2 pl-6" style={{ borderColor: `${colors.accent2}80` }}>
                        <div className="flex justify-between items-start mb-3">
                            <div>
                                <h3 className="text-lg font-bold leading-tight font-mono" style={{ color: colors.primaryLighter }}>&gt; {exp.position}</h3>
                                <p className="font-bold mt-1 font-mono" style={{ color: colors.accent2Dark }}>[{renderTextWithLinks(exp.company, 'font-bold font-mono')}]</p>
                            </div>
                            <div className="text-right text-sm text-slate-400 font-mono ml-4">
                                <p className="whitespace-nowrap">
                                    {exp.startDate} → {exp.current ? 'ACTIVE' : exp.endDate}
                                </p>
                                {exp.location && <p className="text-xs mt-1">{exp.location}</p>}
                            </div>
                        </div>
                        {exp.description && exp.description.length > 0 && (
                            <ul className="space-y-2 text-sm text-slate-200 mb-3 leading-relaxed">
                                {exp.description.map((item, i) => (
                                    <li key={i} className="flex items-start leading-relaxed">
                                        <span className="mr-3 flex-shrink-0 font-mono leading-relaxed" style={{ color: colors.primary }}>&gt;&gt;</span>
                                        <span className="flex-1">{renderTextWithLinks(item)}</span>
                                    </li>
                                ))}
                            </ul>
                        )}
                        {exp.technologies && exp.technologies.length > 0 && (
                            <div className="flex flex-wrap gap-2 mt-3">
                                {exp.technologies.map((tech, i) => (
                                    <span key={i} className="px-3 py-1 border text-xs font-mono font-bold"
                                        style={{
                                            backgroundColor: colors.skillBadge1Bg,
                                            color: colors.skillBadge1Text,
                                            borderColor: `${colors.primary}66`
                                        }}>
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        )}
                        {(exp.teamSize || exp.companyUrl || exp.appSize || exp.projectUrl) && (
                            <div className="mt-3 text-xs font-mono flex flex-wrap gap-x-3 gap-y-1 text-slate-400">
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
    );
}

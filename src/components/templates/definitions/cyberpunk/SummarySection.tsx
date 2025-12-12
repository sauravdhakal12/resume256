interface SummarySectionProps {
    summary?: string;
    colors: any;
}

export default function SummarySection({ summary, colors }: SummarySectionProps) {
    if (!summary) return null;

    return (
        <section className="bg-slate-900 border-l-4 p-7 mb-8"
            style={{
                borderColor: colors.accent1,
                boxShadow: `0 10px 15px ${colors.primary}1A, 0 4px 6px ${colors.primary}0D`,
                filter: `drop-shadow(0 4px 8px ${colors.primary}14)`,
                WebkitPrintColorAdjust: 'exact',
                backgroundClip: 'padding-box',
                isolation: 'isolate'
            }}>
            <h2 className="text-xl font-bold mb-4 uppercase tracking-wider font-mono flex items-center"
                style={{ color: colors.accent1Dark }}>
                <span className="mr-3" style={{ color: colors.accent2 }}>{'//'}</span> SYSTEM.PROFILE
            </h2>
            <p className="text-slate-200 leading-relaxed">{summary}</p>
        </section>
    );
}

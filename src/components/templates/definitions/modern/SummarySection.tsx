interface SummarySectionProps {
    summary?: string;
    colors: any;
}

export default function SummarySection({ summary, colors }: SummarySectionProps) {
    if (!summary) return null;

    return (
        <section className="bg-white p-7 rounded-xl mb-7 border-l-4"
            style={{
                borderColor: colors.primary,
                boxShadow: '0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)',
                filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.08))',
                WebkitPrintColorAdjust: 'exact',
                backgroundClip: 'padding-box'
            }}>
            <h2 className="text-2xl font-bold text-slate-800 mb-4">
                Professional Summary
            </h2>
            <p className="text-slate-700 leading-relaxed text-[15px]">{summary}</p>
        </section>
    );
}

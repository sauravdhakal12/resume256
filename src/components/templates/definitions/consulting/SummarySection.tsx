interface SummarySectionProps {
    summary?: string;
    colors: any;
}

export default function SummarySection({ summary, colors }: SummarySectionProps) {
    if (!summary) return null;

    return (
        <section className="mb-8 p-6 border-l-4" style={{ backgroundColor: colors.badgeBg, borderColor: colors.primary }}>
            <h2 className="text-base font-bold mb-3 uppercase tracking-wider" style={{ color: colors.primary }}>
                Professional Summary
            </h2>
            <p className="text-slate-800 leading-relaxed">{summary}</p>
        </section>
    );
}

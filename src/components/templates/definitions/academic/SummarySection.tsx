interface SummarySectionProps {
    summary?: string;
}

export default function SummarySection({ summary }: SummarySectionProps) {
    if (!summary) return null;

    return (
        <section className="mb-8">
            <h2 className="text-lg font-bold text-slate-900 mb-3 text-center uppercase tracking-wider" style={{ fontFamily: 'serif' }}>
                Research Interests
            </h2>
            <p className="text-slate-800 leading-relaxed text-justify" style={{ fontFamily: 'serif' }}>{summary}</p>
        </section>
    );
}

interface SummarySectionProps {
    summary?: string;
}

export default function SummarySection({ summary }: SummarySectionProps) {
    if (!summary) return null;

    return (
        <section className="mb-6 pb-6 border-b border-slate-200">
            <p className="text-slate-700 leading-relaxed">{summary}</p>
        </section>
    );
}

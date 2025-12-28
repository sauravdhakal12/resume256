interface SummarySectionProps {
    summary?: string;
}

export default function SummarySection({ summary }: SummarySectionProps) {
    if (!summary) return null;

    return (
        <section className="mb-6 pb-6 border-b border-gray-200">
            <p className="text-gray-700 leading-relaxed">{summary}</p>
        </section>
    );
}

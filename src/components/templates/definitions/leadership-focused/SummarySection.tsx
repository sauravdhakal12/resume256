interface SummarySectionProps {
    summary?: string;
}

/**
 * Summary section
 */
export default function SummarySection({ summary }: SummarySectionProps) {
    if (!summary) return null;

    return (
        <section className="mb-6">
            <p className="text-gray-700 leading-relaxed">{summary}</p>
        </section>
    );
}

import SectionHeading from './SectionHeading';

interface SummarySectionProps {
    summary?: string;
}

export default function SummarySection({ summary }: SummarySectionProps) {
    if (!summary) return null;

    return (
        <section className="mb-6">
            <SectionHeading title="PROFESSIONAL SUMMARY" />
            <p className="text-sm text-black leading-relaxed">
                {summary}
            </p>
        </section>
    );
}

import SectionHeading from './SectionHeading';

interface SummarySectionProps {
    summary?: string;
}

export default function SummarySection({ summary }: SummarySectionProps) {
    if (!summary) return null;

    return (
        <section className="mb-6">
            <h2 className="text-base font-bold text-black mb-2 uppercase">
                Professional Summary
            </h2>
            <p className="text-sm text-black leading-relaxed">
                {summary}
            </p>
        </section>
    );
}

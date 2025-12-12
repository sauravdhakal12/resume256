import SectionHeading from './SectionHeading';

interface SummarySectionProps {
    summary?: string;
}

export default function SummarySection({ summary }: SummarySectionProps) {
    if (!summary) return null;

    return (
        <section>
            <SectionHeading title="Professional Summary" />
            <p className="text-slate-700 leading-relaxed">{summary}</p>
        </section>
    );
}

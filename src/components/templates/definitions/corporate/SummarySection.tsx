import SectionHeading from './SectionHeading';

interface SummarySectionProps {
    summary?: string;
    colors: any;
}

export default function SummarySection({ summary, colors }: SummarySectionProps) {
    if (!summary) return null;

    return (
        <section className="mb-8">
            <SectionHeading title="Professional Summary" colors={colors} />
            <p className="text-slate-800 leading-relaxed">{summary}</p>
        </section>
    );
}

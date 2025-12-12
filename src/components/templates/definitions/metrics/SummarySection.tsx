import SectionHeading from './SectionHeading';
import { highlightMetrics } from './utils';

interface SummarySectionProps {
    summary?: string;
    colors: any;
}

export default function SummarySection({ summary, colors }: SummarySectionProps) {
    if (!summary) return null;

    return (
        <section className="mb-6">
            <SectionHeading title="Professional Summary" colors={colors} />
            <p className="text-sm text-slate-700 leading-relaxed">
                {highlightMetrics(summary, colors)}
            </p>
        </section>
    );
}

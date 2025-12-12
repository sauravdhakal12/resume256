import MainHeading from './MainHeading';
import { ExecutiveColors } from './types';

interface SummarySectionProps {
    summary?: string;
    colors: ExecutiveColors;
}

/**
 * Professional summary section for main content
 */
export default function SummarySection({ summary, colors }: SummarySectionProps) {
    if (!summary) return null;

    return (
        <section className="mb-9">
            <MainHeading title="Professional Summary" colors={colors} marginBottom="mb-4" />
            <p className="text-slate-700 leading-relaxed text-[15px]">{summary}</p>
        </section>
    );
}

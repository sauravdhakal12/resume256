import SectionHeading from './SectionHeading';
import { SidebarProColors } from './types';

interface SummarySectionProps {
    summary?: string;
    colors: SidebarProColors;
}

/**
 * Summary/About section for sidebar
 */
export default function SummarySection({ summary, colors }: SummarySectionProps) {
    if (!summary) return null;

    return (
        <section className="mb-6">
            <SectionHeading title="About" colors={colors} />
            <p className="text-xs text-slate-600 leading-relaxed">
                {summary}
            </p>
        </section>
    );
}

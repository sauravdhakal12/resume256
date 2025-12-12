import MainHeading from './MainHeading';
import { ExecutiveColors } from './types';
import { useAnimation } from '@/lib/animations/animation-context';

interface SummarySectionProps {
    summary?: string;
    colors: ExecutiveColors;
}

/**
 * Professional summary section for main content
 */
export default function SummarySection({ summary, colors }: SummarySectionProps) {
    const { getAnimationProps } = useAnimation();
    const animProps = getAnimationProps('section');

    if (!summary) return null;

    return (
        <section className="mb-9">
            <MainHeading title="Professional Summary" colors={colors} marginBottom="mb-4" />
            <p
                className={`text-slate-700 leading-relaxed text-[15px] ${animProps.className}`}
                style={animProps.style}
            >
                {summary}
            </p>
        </section>
    );
}

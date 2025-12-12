import { ExecutiveColors } from './types';
import { useAnimation } from '@/lib/animations/animation-context';

interface MainHeadingProps {
    title: string;
    colors: ExecutiveColors;
    marginBottom?: string;
}

/**
 * Main section heading (h2)
 */
export default function MainHeading({ title, colors, marginBottom = 'mb-5' }: MainHeadingProps) {
    const { getAnimationProps } = useAnimation();
    const animProps = getAnimationProps('header');

    return (
        <h2
            className={`text-xl font-bold text-slate-900 ${marginBottom} pb-2 border-b-[3px] ${animProps.className}`}
            style={{
                borderColor: colors.borderColor,
                ...animProps.style
            }}
        >
            {title}
        </h2>
    );
}

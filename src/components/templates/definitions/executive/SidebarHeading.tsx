import { ExecutiveColors } from './types';
import { useAnimation } from '@/lib/animations/animation-context';

interface SidebarHeadingProps {
    title: string;
    colors: ExecutiveColors;
}

/**
 * Sidebar section heading for Executive template
 */
export default function SidebarHeading({ title, colors }: SidebarHeadingProps) {
    const { getAnimationProps } = useAnimation();
    const animProps = getAnimationProps('section');

    return (
        <h2
            className={`text-xs font-bold uppercase tracking-[0.15em] mb-4 ${animProps.className}`}
            style={{
                color: colors.sectionHeaderText,
                ...animProps.style
            }}
        >
            {title}
        </h2>
    );
}

import { ExecutiveColors } from './types';

interface SidebarHeadingProps {
    title: string;
    colors: ExecutiveColors;
}

/**
 * Sidebar section heading for Executive template
 */
export default function SidebarHeading({ title, colors }: SidebarHeadingProps) {
    return (
        <h2
            className="text-xs font-bold uppercase tracking-[0.15em] mb-4"
            style={{ color: colors.sectionHeaderText }}
        >
            {title}
        </h2>
    );
}

import { SidebarProColors } from './types';

interface SectionHeadingProps {
    title: string;
    colors: SidebarProColors;
}

/**
 * Reusable section heading component for SidebarPro template
 */
export default function SectionHeading({ title, colors }: SectionHeadingProps) {
    return (
        <h2
            className="text-sm font-bold uppercase tracking-wider mb-3 pb-1 border-b"
            style={{ color: colors.sectionHeaderText, borderColor: colors.borderColor }}
        >
            {title}
        </h2>
    );
}

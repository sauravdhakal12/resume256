interface SectionHeadingProps {
    title: string;
}

/**
 * Reusable section heading component for LeadershipFocused template
 */
export default function SectionHeading({ title }: SectionHeadingProps) {
    return (
        <h2 className="text-xl font-bold text-slate-900 mb-4 uppercase tracking-wide border-b-2 border-slate-300 pb-2">
            {title}
        </h2>
    );
}

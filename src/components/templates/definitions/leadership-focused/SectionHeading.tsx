interface SectionHeadingProps {
    title: string;
}

/**
 * Reusable section heading component for LeadershipFocused template
 */
export default function SectionHeading({ title }: SectionHeadingProps) {
    return (
        <h2 className="text-xl font-bold text-gray-900 mb-4 uppercase tracking-wide border-b-2 border-gray-300 pb-2">
            {title}
        </h2>
    );
}

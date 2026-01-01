interface SectionHeadingProps {
    title: string;
}

export default function SectionHeading({ title }: SectionHeadingProps) {
    return (
        <h2 className="text-lg font-bold text-gray-900 mb-4 uppercase tracking-wide">{title}</h2>
    );
}

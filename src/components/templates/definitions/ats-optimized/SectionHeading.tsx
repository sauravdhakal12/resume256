interface SectionHeadingProps {
    title: string;
}

export default function SectionHeading({ title }: SectionHeadingProps) {
    return (
        <h2 className="text-base font-bold text-black mb-3 uppercase">
            {title}
        </h2>
    );
}

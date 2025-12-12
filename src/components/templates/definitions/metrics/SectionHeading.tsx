interface SectionHeadingProps {
    title: string;
    colors: any;
}

export default function SectionHeading({ title, colors }: SectionHeadingProps) {
    return (
        <h2 className="text-base font-bold mb-3 uppercase tracking-wide" style={{ color: colors.sectionHeaderText }}>
            {title}
        </h2>
    );
}

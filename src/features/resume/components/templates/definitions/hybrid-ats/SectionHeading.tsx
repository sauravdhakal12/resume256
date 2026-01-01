interface SectionHeadingProps {
    title: string;
    colors: any;
}

export default function SectionHeading({ title, colors }: SectionHeadingProps) {
    return (
        <h2 className="text-base font-bold mb-3 uppercase tracking-wide border-l-4 pl-3" style={{ color: colors.sectionHeaderText, borderColor: colors.borderColor }}>
            {title}
        </h2>
    );
}

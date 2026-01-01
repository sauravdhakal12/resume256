interface SectionHeadingProps {
    title: string;
    colors: any;
}

export default function SectionHeading({ title, colors }: SectionHeadingProps) {
    return (
        <h2 className="text-lg font-bold mb-4 uppercase tracking-wider border-b-2 pb-2" style={{ fontFamily: 'serif', color: colors.sectionHeaderText, borderColor: colors.borderColor }}>
            {title}
        </h2>
    );
}

interface SectionHeadingProps {
    title: string;
    colors: any;
}

export default function SectionHeading({ title, colors }: SectionHeadingProps) {
    return (
        <h2 className="text-base font-bold mb-5 uppercase tracking-wider border-b-2 pb-2" style={{ color: colors.primary, borderColor: colors.primary }}>
            {title}
        </h2>
    );
}

interface SectionHeadingProps {
    title: string;
    colors: any;
}

export default function SectionHeading({ title, colors }: SectionHeadingProps) {
    return (
        <h2 className="text-lg font-bold text-slate-900 mb-5 text-center uppercase tracking-wider pb-2 border-b" style={{ fontFamily: 'serif', borderColor: colors.primary }}>
            {title}
        </h2>
    );
}

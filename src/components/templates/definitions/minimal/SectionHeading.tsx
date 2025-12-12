interface SectionHeadingProps {
    title: string;
}

export default function SectionHeading({ title }: SectionHeadingProps) {
    return (
        <h2 className="text-xs font-bold text-slate-900 mb-6 uppercase tracking-[0.2em] text-center">
            {title}
        </h2>
    );
}

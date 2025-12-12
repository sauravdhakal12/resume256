interface SectionHeadingProps {
    title: string;
}

export default function SectionHeading({ title }: SectionHeadingProps) {
    return (
        <h2 className="text-base font-bold text-slate-900 mb-3 uppercase tracking-wider border-b-2 border-slate-300 pb-1.5">
            {title}
        </h2>
    );
}

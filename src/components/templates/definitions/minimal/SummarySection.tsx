interface SummarySectionProps {
    summary?: string;
}

export default function SummarySection({ summary }: SummarySectionProps) {
    if (!summary) return null;

    return (
        <section className="mb-10 pb-8 border-b border-slate-200">
            <p className="text-slate-700 leading-relaxed text-center text-[15px] max-w-2xl mx-auto">
                {summary}
            </p>
        </section>
    );
}

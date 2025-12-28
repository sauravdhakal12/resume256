interface SummarySectionProps {
    summary?: string;
    colors: any;
}

export default function SummarySection({ summary, colors }: SummarySectionProps) {
    if (!summary) return null;

    return (
        <section className="bg-gray-900 border-2 rounded-xl p-7 mb-8 shadow-lg" style={{ borderColor: colors.accent1 }}>
            <div className="mb-3 font-bold" style={{ color: colors.accent1Dark || colors.accent1 }}>
                <span className="text-gray-500">$</span> cat about.txt
            </div>
            <p className="text-gray-200 leading-relaxed ml-4">{summary}</p>
        </section>
    );
}

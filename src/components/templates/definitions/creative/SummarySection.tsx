interface SummarySectionProps {
    summary?: string;
    colors: any;
}

export default function SummarySection({ summary, colors }: SummarySectionProps) {
    if (!summary) return null;

    return (
        <section
            className="bg-white p-6 rounded-2xl shadow-md mb-6 border-l-4"
            style={{
                borderColor: colors.accent1,
                boxShadow: '0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)',
                filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.08))',
                WebkitPrintColorAdjust: 'exact',
                backgroundClip: 'padding-box',
                isolation: 'isolate'
            }}
        >
            <h2 className="text-2xl font-bold mb-3" style={{ color: colors.accent1Dark }}>About Me</h2>
            <p className="text-gray-800 leading-relaxed text-lg">{summary}</p>
        </section>
    );
}

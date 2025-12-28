import { renderTextWithLinks } from '@/lib/utils/linkify';

export const highlightMetrics = (text: string, colors: any) => {
    const parts = text.split(/(\d+[%+]?|\$\d+[KMB]?|\d+x|\d+\.\d+[%+]?)/g);
    return parts.map((part, i) => {
        if (/\d/.test(part)) {
            return (
                <span key={i} className="font-bold px-1 rounded" style={{ color: colors.primaryDark, backgroundColor: colors.badgeBg }}>
                    {part}
                </span>
            );
        }
        return <span key={i}>{renderTextWithLinks(part)}</span>;
    });
};

interface SectionHeadingProps {
    title: string;
}

/**
 * Section heading for ClassicATS template
 * Uses small-caps font variant and border-b underline
 */
export default function SectionHeading({ title }: SectionHeadingProps) {
    return (
        <h2
            className="text-base font-bold uppercase tracking-wider mb-2 pb-1 border-b border-black text-black"
            style={{ fontVariant: 'small-caps' }}
        >
            {title}
        </h2>
    );
}

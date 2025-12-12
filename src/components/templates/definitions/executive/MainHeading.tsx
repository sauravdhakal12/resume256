import { ExecutiveColors } from './types';

interface MainHeadingProps {
    title: string;
    colors: ExecutiveColors;
    marginBottom?: 'mb-4' | 'mb-5';
}

/**
 * Main content section heading for Executive template
 */
export default function MainHeading({ title, colors, marginBottom = 'mb-5' }: MainHeadingProps) {
    return (
        <h2
            className={`text-xl font-bold text-slate-900 ${marginBottom} pb-2 border-b-[3px]`}
            style={{ borderColor: colors.borderColor }}
        >
            {title}
        </h2>
    );
}

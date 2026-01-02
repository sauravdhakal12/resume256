import { ResumeContent } from '@/lib/types';
import { Textarea } from '@/components/ui';

interface SummarySectionProps {
    summary: string;
    onUpdate: (summary: string) => void;
}

export default function SummarySection({ summary, onUpdate }: SummarySectionProps) {
    return (
        <section id="summary" className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border-2 border-gray-200/50 dark:border-gray-700/50 hover:shadow-xl transition-shadow duration-300 scroll-mt-6">
            <div className="flex items-center gap-2 mb-5">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-accent to-brand-primary flex items-center justify-center shadow-md">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                </div>
                <h3 className="text-lg font-bold text-foreground">Professional Summary</h3>
            </div>
            <Textarea
                placeholder="Write a brief professional summary that highlights your key strengths and experience..."
                value={summary}
                onChange={(e) => onUpdate(e.target.value)}
                rows={4}
                fullWidth
            />
        </section>
    );
}

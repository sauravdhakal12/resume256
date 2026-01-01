'use client';

import { useRef } from 'react';
import { getAllFonts, type FontId } from '@/lib/fonts';

interface HorizontalFontPickerProps {
    selectedFont: FontId;
    onFontChange: (fontId: FontId) => void;
}

/**
 * Inline horizontal font picker - matches HorizontalColorSchemePicker design
 */
export default function HorizontalFontPicker({
    selectedFont,
    onFontChange,
}: HorizontalFontPickerProps) {
    const availableFonts = getAllFonts();
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollContainerRef.current) {
            const scrollAmount = 300; // pixels to scroll
            const newScrollLeft = scrollContainerRef.current.scrollLeft + (direction === 'right' ? scrollAmount : -scrollAmount);
            scrollContainerRef.current.scrollTo({
                left: newScrollLeft,
                behavior: 'smooth'
            });
        }
    };

    return (
        <div className="w-full">
            {/* Header with scroll buttons */}
            <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-brand-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                    </svg>
                    <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                        Font Style
                    </h3>
                </div>

                {/* Scroll buttons */}
                <div className="flex items-center gap-1">
                    <button
                        type="button"
                        onClick={() => scroll('left')}
                        className="p-1.5 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:border-brand-primary-light dark:hover:border-brand-primary-hover hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200"
                        aria-label="Scroll left"
                    >
                        <svg className="w-4 h-4 text-gray-600 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>
                    <button
                        type="button"
                        onClick={() => scroll('right')}
                        className="p-1.5 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:border-brand-primary-light dark:hover:border-brand-primary-hover hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200"
                        aria-label="Scroll right"
                    >
                        <svg className="w-4 h-4 text-gray-600 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>
            </div>

            {/* Font Grid - Horizontal Scroll */}
            <div className="relative">
                <div
                    ref={scrollContainerRef}
                    className="flex gap-3 overflow-x-auto pb-2 px-6 scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-700 scrollbar-track-transparent"
                >
                    {availableFonts.map((font) => {
                        const isSelected = selectedFont === font.id;

                        return (
                            <button
                                key={font.id}
                                type="button"
                                onClick={() => onFontChange(font.id as FontId)}
                                className={`
                  group relative flex-shrink-0 w-40 p-3 rounded-xl transition-all duration-200 text-left border-2
                  ${isSelected
                                        ? 'bg-gradient-to-br from-brand-primary/5 to-brand-primary/5 dark:from-brand-primary-hover/30 dark:to-brand-primary-hover/30 border-brand-primary dark:border-brand-primary-light shadow-lg'
                                        : 'bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 border-gray-200 dark:border-gray-700 hover:border-brand-primary-light dark:hover:border-brand-primary-hover hover:shadow-md'
                                    }
                `}
                            >
                                {/* Font name in its own typeface */}
                                <div
                                    className={`text-sm font-semibold mb-1 transition-colors truncate ${isSelected
                                        ? 'text-brand-primary-hover dark:text-brand-primary-light'
                                        : 'text-gray-900 dark:text-gray-100'
                                        } ${font.className}`}
                                    style={{ fontFamily: `var(${font.variable})` }}
                                >
                                    {font.name}
                                </div>

                                {/* Category badge */}
                                <div className={`text-[10px] uppercase font-medium tracking-wider ${isSelected
                                    ? 'text-brand-primary-hover dark:text-brand-primary-light'
                                    : 'text-gray-500 dark:text-gray-400'
                                    }`}>
                                    {font.category}
                                </div>

                                {/* Selection indicator */}
                                {isSelected && (
                                    <div className="absolute top-2 right-2 w-4 h-4 bg-brand-primary-hover dark:bg-brand-primary rounded-full flex items-center justify-center">
                                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                        </svg>
                                    </div>
                                )}
                            </button>
                        );
                    })}
                </div>

                {/* Scroll indicators - blur gradients on both sides */}
                <div className="absolute left-0 top-0 bottom-2 w-12 bg-gradient-to-r from-background dark:from-[#2d2d32] to-transparent pointer-events-none" />
                <div className="absolute right-0 top-0 bottom-2 w-12 bg-gradient-to-l from-background dark:from-[#2d2d32] to-transparent pointer-events-none" />
            </div>
        </div>
    );
}

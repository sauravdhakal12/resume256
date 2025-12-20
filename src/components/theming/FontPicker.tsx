'use client';

import { useState } from 'react';
import { createPortal } from 'react-dom';
import { getAllFonts, getFontById, type FontId, type FontCategory } from '@/lib/fonts';

interface FontPickerProps {
    selectedFont: FontId;
    onFontChange: (fontId: FontId) => void;
}

/**
 * Premium font picker with modal - matches ColorSchemePicker design
 */
export default function FontPicker({
    selectedFont,
    onFontChange,
}: FontPickerProps) {
    const [isOpen, setIsOpen] = useState(false);

    const availableFonts = getAllFonts();
    const selectedFontData = getFontById(selectedFont);

    const handleSelectFont = (fontId: FontId) => {
        onFontChange(fontId);
        setIsOpen(false);
    };

    // Group fonts by category for better organization
    const fontsByCategory: Record<FontCategory, typeof availableFonts> = {
        professional: availableFonts.filter(f => f.category === 'professional'),
        traditional: availableFonts.filter(f => f.category === 'traditional'),
        creative: availableFonts.filter(f => f.category === 'creative'),
    };

    const categoryLabels: Record<FontCategory, string> = {
        professional: 'Professional',
        traditional: 'Traditional',
        creative: 'Creative',
    };

    return (
        <>
            {/* Premium Trigger Button */}
            <button
                type="button"
                onClick={() => setIsOpen(true)}
                className="group relative flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-indigo-50/80 to-blue-50/80 dark:from-indigo-900/30 dark:to-blue-900/30 backdrop-blur-sm border border-indigo-200/60 dark:border-indigo-700/60 rounded-2xl hover:border-indigo-400 dark:hover:border-indigo-500 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/10 hover:scale-105"
            >
                {/* Font preview with sample text */}
                <div className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                    </svg>
                    <span className={`text-sm font-medium text-indigo-900 dark:text-indigo-100 ${selectedFontData.className}`}>
                        {selectedFontData.name}
                    </span>
                </div>
                <svg className="w-4 h-4 text-indigo-500 group-hover:rotate-180 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>

            {/* Premium Modal - Rendered via Portal */}
            {isOpen && typeof window !== 'undefined' && createPortal(
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
                    {/* Backdrop */}
                    <div
                        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                        onClick={() => setIsOpen(false)}
                    />

                    {/* Modal Content */}
                    <div className="relative w-full max-w-3xl bg-white dark:bg-gray-800 rounded-3xl overflow-hidden animate-scale-in shadow-[0_0_60px_-15px_rgba(0,0,0,0.3)] dark:shadow-[0_0_60px_-15px_rgba(0,0,0,0.8)] ring-1 ring-black/5 dark:ring-white/10">
                        {/* Header */}
                        <div className="bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-600 px-8 py-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h2 className="text-2xl font-bold text-white mb-1">Choose Font Style</h2>
                                    <p className="text-indigo-100 text-sm">Select a font for your resume</p>
                                </div>
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all duration-200 flex items-center justify-center hover:rotate-90"
                                >
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>
                        </div>

                        {/* Font Grid - Organized by Category */}
                        <div className="p-8 max-h-[60vh] overflow-y-auto">
                            {Object.entries(fontsByCategory).map(([category, fonts]) => (
                                <div key={category} className="mb-8 last:mb-0">
                                    {/* Category Header */}
                                    <h3 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4">
                                        {categoryLabels[category as FontCategory]}
                                    </h3>

                                    {/* Fonts Grid */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        {fonts.map((font) => {
                                            const isSelected = selectedFont === font.id;

                                            return (
                                                <button
                                                    key={font.id}
                                                    type="button"
                                                    onClick={() => handleSelectFont(font.id as FontId)}
                                                    className={`
                            group relative p-5 rounded-2xl transition-all duration-300 hover:scale-105 text-left
                            ${isSelected
                                                            ? 'ring-4 ring-indigo-500 dark:ring-indigo-400 scale-105 shadow-2xl bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-indigo-900/20 dark:to-blue-900/20'
                                                            : 'ring-2 ring-gray-200 dark:ring-gray-700 hover:ring-indigo-300 dark:hover:ring-indigo-600 hover:shadow-xl bg-white dark:bg-gray-900'
                                                        }
                          `}
                                                >
                                                    {/* Font Preview */}
                                                    <div className="relative mb-3">
                                                        {/* Font name in its own typeface */}
                                                        <div
                                                            className={`text-xl font-semibold mb-2 transition-colors ${isSelected
                                                                    ? 'text-indigo-700 dark:text-indigo-300'
                                                                    : 'text-gray-900 dark:text-gray-100'
                                                                } ${font.className}`}
                                                            style={{ fontFamily: `var(${font.variable})` }}
                                                        >
                                                            {font.name}
                                                        </div>

                                                        {/* Sample text preview */}
                                                        <div
                                                            className={`text-sm transition-colors ${isSelected
                                                                    ? 'text-indigo-600 dark:text-indigo-400'
                                                                    : 'text-gray-600 dark:text-gray-400'
                                                                } ${font.className}`}
                                                            style={{ fontFamily: `var(${font.variable})` }}
                                                        >
                                                            {font.previewText}
                                                        </div>

                                                        {/* Checkmark for selected */}
                                                        {isSelected && (
                                                            <div className="absolute top-0 right-0 w-6 h-6 bg-indigo-600 dark:bg-indigo-500 rounded-full flex items-center justify-center shadow-lg">
                                                                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                                                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                                                </svg>
                                                            </div>
                                                        )}
                                                    </div>

                                                    {/* Font description */}
                                                    <p className="text-xs text-gray-600 dark:text-gray-400">
                                                        {font.description}
                                                    </p>
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>,
                document.body
            )}
        </>
    );
}

'use client';

import { useState, useEffect, useRef } from 'react';

interface DatePickerProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  minDate?: string;
  maxDate?: string;
}

const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
];

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

/**
 * Premium calendar-style date picker component for month/year selection
 * Features a beautiful popup calendar with luxury styling
 */
export default function DatePicker({ value, onChange, placeholder = 'Select Date', disabled = false, minDate, maxDate }: DatePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState<number | null>(null);
  const [selectedYear, setSelectedYear] = useState<number>(new Date().getFullYear());
  const [displayYear, setDisplayYear] = useState<number>(new Date().getFullYear());
  const containerRef = useRef<HTMLDivElement>(null);

  // Parse initial value - derive state from props
  useEffect(() => {
    if (value) {
      const parts = value.trim().split(' ');
      if (parts.length >= 2) {
        const monthIndex = MONTHS.indexOf(parts[0]);
        if (monthIndex !== -1) {
          const year = parseInt(parts[1]);
          if (!isNaN(year)) {
            // Batch all state updates together
            setSelectedMonth(monthIndex);
            setSelectedYear(year);
            setDisplayYear(year);
          }
        }
      }
    } else {
      setSelectedMonth(null);
      // Reset displayYear to current year when value is cleared
      setDisplayYear(new Date().getFullYear());
    }
  }, [value]);

  // When picker opens and has a value, sync displayYear to the value's year
  useEffect(() => {
    if (isOpen && value) {
      const parts = value.trim().split(' ');
      if (parts.length >= 2) {
        const monthIndex = MONTHS.indexOf(parts[0]);
        if (monthIndex !== -1) {
          const year = parseInt(parts[1]);
          if (!isNaN(year)) {
            setDisplayYear(year);
          }
        }
      }
    }
  }, [isOpen, value]);

  // Close picker when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  const handleMonthSelect = (monthIndex: number) => {
    setSelectedMonth(monthIndex);
    setSelectedYear(displayYear);
    onChange(`${MONTHS[monthIndex]} ${displayYear}`);
    setIsOpen(false);
  };

  const handleYearChange = (delta: number) => {
    setDisplayYear(prev => prev + delta);
  };

  const handleInputClick = () => {
    if (!disabled) {
      setIsOpen(!isOpen);
    }
  };

  const displayValue = value || placeholder;
  const currentYear = new Date().getFullYear();
  const currentMonth = new Date().getMonth();

  return (
    <div className="relative" ref={containerRef}>
      {/* Input Field */}
      <button
        type="button"
        onClick={handleInputClick}
        disabled={disabled}
        className={`
          w-full border-2 rounded-xl px-4 py-2.5
          bg-white/50 dark:bg-gray-700/50 backdrop-blur-sm
          text-gray-900 dark:text-gray-100
          focus:outline-none focus:ring-2 focus:ring-brand-accent focus:border-transparent
          transition-all duration-300 font-normal
          flex items-center justify-between gap-2
          ${disabled
            ? 'opacity-50 cursor-not-allowed border-gray-200 dark:border-gray-600'
            : 'hover:border-brand-accent-light dark:hover:border-brand-accent cursor-pointer border-gray-200 dark:border-gray-600'
          }
          ${!value ? 'text-gray-400 dark:text-gray-500' : ''}
        `}
      >
        <span className="truncate">{displayValue}</span>
        <svg className="w-5 h-5 text-brand-accent dark:text-brand-accent-light flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      </button>

      {/* Calendar Popup */}
      {isOpen && (
        <div className="absolute z-50 mt-2 w-80 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border-2 border-brand-accent/20 dark:border-brand-accent-hover overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
          {/* Header with Year Navigation */}
          <div className="bg-gradient-to-r from-brand-accent-hover to-brand-primary-hover dark:from-brand-accent-hover dark:to-brand-primary-hover p-4">
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => handleYearChange(-1)}
                className="p-2 hover:bg-white/20 rounded-lg transition-all duration-200 hover:scale-110"
                aria-label="Previous year"
              >
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <h3 className="text-xl font-bold text-white">{displayYear}</h3>
              <button
                type="button"
                onClick={() => handleYearChange(1)}
                className="p-2 hover:bg-white/20 rounded-lg transition-all duration-200 hover:scale-110"
                aria-label="Next year"
              >
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          {/* Month Grid */}
          <div className="p-4 grid grid-cols-3 gap-3">
            {MONTH_NAMES.map((monthName, index) => {
              const isSelected = selectedMonth === index && selectedYear === displayYear;
              const isCurrent = currentMonth === index && currentYear === displayYear;
              // Compose date string for this cell
              const _cellDate = `${MONTHS[index]} ${displayYear}`;
              // Helper to compare dates in "Mon YYYY" format
              const parseDate = (str: string) => {
                if (!str) return null;
                const parts = str.split(' ');
                if (parts.length !== 2) return null;
                const monthIdx = MONTHS.indexOf(parts[0]);
                const year = parseInt(parts[1]);
                return { month: monthIdx, year };
              };
              let isDisabled = false;
              if (minDate) {
                const min = parseDate(minDate);
                if (min && (displayYear < min.year || (displayYear === min.year && index < min.month))) {
                  isDisabled = true;
                }
              }
              if (maxDate) {
                const max = parseDate(maxDate);
                if (max && (displayYear > max.year || (displayYear === max.year && index > max.month))) {
                  isDisabled = true;
                }
              }
              return (
                <button
                  key={monthName}
                  type="button"
                  onClick={() => !isDisabled && handleMonthSelect(index)}
                  disabled={isDisabled}
                  className={`
                    relative px-3 py-3 rounded-xl font-bold text-sm
                    transition-all duration-200
                    ${isSelected
                      ? 'bg-gradient-to-br from-brand-accent-hover to-brand-primary-hover text-white shadow-lg scale-105'
                      : isCurrent
                      ? 'bg-brand-accent/10 dark:bg-brand-accent-hover/30 text-brand-accent-hover dark:text-brand-accent-light border-2 border-brand-accent-light dark:border-brand-accent-hover'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gradient-to-br hover:from-brand-accent/10 hover:to-brand-primary/10 dark:hover:from-brand-accent-hover/50 dark:hover:to-brand-primary-hover/50 hover:scale-105'
                    }
                    ${isDisabled ? 'opacity-40 cursor-not-allowed' : ''}
                  `}
                >
                  {MONTHS[index]}
                  {isSelected && (
                    <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/30 to-white/0 rounded-xl animate-pulse"></div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Footer with Quick Actions */}
          <div className="border-t-2 border-gray-200 dark:border-gray-700 p-3 bg-gray-50 dark:bg-gray-900/50">
            <button
              type="button"
              onClick={() => {
                const now = new Date();
                handleMonthSelect(now.getMonth());
              }}
              className="w-full px-4 py-2 text-sm font-bold text-brand-accent-hover dark:text-brand-accent-light hover:bg-brand-accent/10 dark:hover:bg-brand-accent-hover/30 rounded-lg transition-all duration-200"
            >
              This Month
            </button>
          </div>
        </div>
      )}
    </div>
  );
}


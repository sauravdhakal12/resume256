/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'media', // Use system preference
  theme: {
    extend: {
      // Brand Colors
      colors: {
        foreground: 'var(--color-foreground)',
        background: 'var(--color-background)',
        'text-on-color': 'var(--color-text-on-color)',
        brand: {
          primary: 'var(--color-brand-primary)',
          'primary-hover': 'var(--color-brand-primary-hover)',
          'primary-light': 'var(--color-brand-primary-light)',
          'primary-dark': 'var(--color-brand-primary-dark)',
          'primary-bg': 'var(--color-brand-primary-bg)',
          'primary-bg-dark': 'var(--color-brand-primary-bg-dark)',
          secondary: 'var(--color-brand-secondary)',
          'secondary-hover': 'var(--color-brand-secondary-hover)',
          'secondary-light': 'var(--color-brand-secondary-light)',
          'secondary-bg': 'var(--color-brand-secondary-bg)',
          'secondary-bg-dark': 'var(--color-brand-secondary-bg-dark)',
          accent: 'var(--color-brand-accent)',
          'accent-hover': 'var(--color-brand-accent-hover)',
          'accent-light': 'var(--color-brand-accent-light)',
          'accent-bg': 'var(--color-brand-accent-bg)',
          'accent-bg-dark': 'var(--color-brand-accent-bg-dark)',
          tertiary: 'var(--color-brand-tertiary)',
          'tertiary-hover': 'var(--color-brand-tertiary-hover)',
          'tertiary-light': 'var(--color-brand-tertiary-light)',
          'tertiary-bg': 'var(--color-brand-tertiary-bg)',
          'tertiary-bg-dark': 'var(--color-brand-tertiary-bg-dark)',
          quaternary: 'var(--color-brand-quaternary)',
          'quaternary-hover': 'var(--color-brand-quaternary-hover)',
          'quaternary-light': 'var(--color-brand-quaternary-light)',
          'quaternary-bg': 'var(--color-brand-quaternary-bg)',
          'quaternary-bg-dark': 'var(--color-brand-quaternary-bg-dark)',
        },
        // Semantic Colors
        success: {
          DEFAULT: 'var(--color-success)',
          hover: 'var(--color-success-hover)',
          light: 'var(--color-success-light)',
          bg: 'var(--color-success-bg)',
        },
        warning: {
          DEFAULT: 'var(--color-warning)',
          hover: 'var(--color-warning-hover)',
          light: 'var(--color-warning-light)',
          bg: 'var(--color-warning-bg)',
        },
        danger: {
          DEFAULT: 'var(--color-danger)',
          hover: 'var(--color-danger-hover)',
          light: 'var(--color-danger-light)',
          bg: 'var(--color-danger-bg)',
        },
        info: {
          DEFAULT: 'var(--color-info)',
          hover: 'var(--color-info-hover)',
          light: 'var(--color-info-light)',
          bg: 'var(--color-info-bg)',
        },
        // UI Colors
        muted: {
          DEFAULT: 'var(--color-muted)',
          light: 'var(--color-muted-light)',
          dark: 'var(--color-muted-dark)',
        },
        border: {
          DEFAULT: 'var(--color-border)',
          hover: 'var(--color-border-hover)',
          focus: 'var(--color-border-focus)',
        },
        surface: {
          DEFAULT: 'var(--color-surface)',
          hover: 'var(--color-surface-hover)',
          elevated: 'var(--color-surface-elevated)',
        },
        // Neutral grays
        gray: {
          50: 'var(--color-gray-50)',
          100: 'var(--color-gray-100)',
          200: 'var(--color-gray-200)',
          300: 'var(--color-gray-300)',
          400: 'var(--color-gray-400)',
          500: 'var(--color-gray-500)',
          600: 'var(--color-gray-600)',
          700: 'var(--color-gray-700)',
          800: 'var(--color-gray-800)',
          900: 'var(--color-gray-900)',
        },
        slate: {
          50: 'var(--color-slate-50)',
          200: 'var(--color-slate-200)',
          700: 'var(--color-slate-700)',
        },
      },
      
      // Background Images (Gradients)
      backgroundImage: {
        'gradient-primary': 'var(--gradient-primary)',
        'gradient-primary-hover': 'var(--gradient-primary-hover)',
        'gradient-secondary': 'var(--gradient-secondary)',
        'gradient-secondary-hover': 'var(--gradient-secondary-hover)',
        'gradient-accent': 'var(--gradient-accent)',
        'gradient-accent-hover': 'var(--gradient-accent-hover)',
        'gradient-hero': 'var(--gradient-hero)',
        'gradient-glow': 'var(--gradient-glow)',
        'gradient-overlay': 'var(--gradient-overlay)',
        'gradient-shimmer': 'var(--gradient-shimmer)',
      },
      
      // Font Families
      fontFamily: {
        primary: 'var(--font-primary)',
        mono: 'var(--font-mono)',
        serif: 'var(--font-serif)',
      },

      // Font Weights
      fontWeight: {
        light: 'var(--font-light)',
        normal: 'var(--font-normal)',
        medium: 'var(--font-medium)',
        semibold: 'var(--font-semibold)',
        bold: 'var(--font-bold)',
        black: 'var(--font-black)',
      },
      
      // Font Sizes
      fontSize: {
        xs: 'var(--text-xs)',
        sm: 'var(--text-sm)',
        base: 'var(--text-base)',
        lg: 'var(--text-lg)',
        xl: 'var(--text-xl)',
        '2xl': 'var(--text-2xl)',
        '3xl': 'var(--text-3xl)',
        '4xl': 'var(--text-4xl)',
        '5xl': 'var(--text-5xl)',
        '6xl': 'var(--text-6xl)',
        '7xl': 'var(--text-7xl)',
        '8xl': 'var(--text-8xl)',
      },
      
      // Line Heights
      lineHeight: {
        none: 'var(--leading-none)',
        tight: 'var(--leading-tight)',
        snug: 'var(--leading-snug)',
        normal: 'var(--leading-normal)',
        relaxed: 'var(--leading-relaxed)',
        loose: 'var(--leading-loose)',
      },
      
      // Letter Spacing
      letterSpacing: {
        tighter: 'var(--tracking-tighter)',
        tight: 'var(--tracking-tight)',
        normal: 'var(--tracking-normal)',
        wide: 'var(--tracking-wide)',
        wider: 'var(--tracking-wider)',
        widest: 'var(--tracking-widest)',
      },
      
      // Spacing
      spacing: {
        0: 'var(--space-0)',
        1: 'var(--space-1)',
        2: 'var(--space-2)',
        3: 'var(--space-3)',
        4: 'var(--space-4)',
        5: 'var(--space-5)',
        6: 'var(--space-6)',
        7: 'var(--space-7)',
        8: 'var(--space-8)',
        10: 'var(--space-10)',
        12: 'var(--space-12)',
        16: 'var(--space-16)',
        20: 'var(--space-20)',
        24: 'var(--space-24)',
        // Semantic spacing
        section: 'var(--space-section)',
        component: 'var(--space-component)',
        element: 'var(--space-element)',
        inline: 'var(--space-inline)',
      },
      
      // Border Radius
      borderRadius: {
        none: 'var(--radius-none)',
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        xl: 'var(--radius-xl)',
        '2xl': 'var(--radius-2xl)',
        '3xl': 'var(--radius-3xl)',
        full: 'var(--radius-full)',
      },
      
      // Box Shadows
      boxShadow: {
        xs: 'var(--shadow-xs)',
        sm: 'var(--shadow-sm)',
        md: 'var(--shadow-md)',
        lg: 'var(--shadow-lg)',
        xl: 'var(--shadow-xl)',
        '2xl': 'var(--shadow-2xl)',
        '3xl': '0 35px 60px -15px rgba(0, 0, 0, 0.3)',
        brand: 'var(--shadow-brand)',
        accent: 'var(--shadow-accent)',
        success: 'var(--shadow-success)',
      },
      
      // Animation Durations
      transitionDuration: {
        instant: 'var(--duration-instant)',
        fast: 'var(--duration-fast)',
        normal: 'var(--duration-normal)',
        slow: 'var(--duration-slow)',
        slower: 'var(--duration-slower)',
      },
      
      // Animation Timing Functions
      transitionTimingFunction: {
        linear: 'var(--ease-linear)',
        in: 'var(--ease-in)',
        out: 'var(--ease-out)',
        'in-out': 'var(--ease-in-out)',
        bounce: 'var(--ease-bounce)',
      },
      
      // Max Width (Containers)
      maxWidth: {
        xs: 'var(--container-xs)',
        sm: 'var(--container-sm)',
        md: 'var(--container-md)',
        lg: 'var(--container-lg)',
        xl: 'var(--container-xl)',
        content: 'var(--container-content)',
        resume: 'var(--container-resume)',
        page: 'var(--container-page)',
      },
      
      // Z-Index
      zIndex: {
        base: 'var(--z-base)',
        dropdown: 'var(--z-dropdown)',
        sticky: 'var(--z-sticky)',
        fixed: 'var(--z-fixed)',
        'modal-backdrop': 'var(--z-modal-backdrop)',
        modal: 'var(--z-modal)',
        popover: 'var(--z-popover)',
        tooltip: 'var(--z-tooltip)',
      },
    },
  },
  plugins: [],
};


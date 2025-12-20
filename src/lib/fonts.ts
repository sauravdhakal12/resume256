import {
    Inter,
    Roboto,
    Lato,
    Merriweather,
    Source_Serif_4,
    Montserrat,
    Poppins,
    Plus_Jakarta_Sans,
    Playfair_Display,
    IBM_Plex_Sans,
    Work_Sans,
    Lora,
    Space_Grotesk,
    Libre_Baskerville,
    Nunito
} from 'next/font/google';

// Initialize fonts with optimal settings
const inter = Inter({
    subsets: ['latin'],
    variable: '--font-inter',
    display: 'swap',
});

const roboto = Roboto({
    weight: ['300', '400', '500', '700'],
    subsets: ['latin'],
    variable: '--font-roboto',
    display: 'swap',
});

const lato = Lato({
    weight: ['300', '400', '700'],
    subsets: ['latin'],
    variable: '--font-lato',
    display: 'swap',
});

const merriweather = Merriweather({
    weight: ['300', '400', '700'],
    subsets: ['latin'],
    variable: '--font-merriweather',
    display: 'swap',
});

const sourceSerifPro = Source_Serif_4({
    subsets: ['latin'],
    variable: '--font-source-serif-pro',
    display: 'swap',
});

const montserrat = Montserrat({
    subsets: ['latin'],
    variable: '--font-montserrat',
    display: 'swap',
});

const poppins = Poppins({
    weight: ['300', '400', '500', '600', '700'],
    subsets: ['latin'],
    variable: '--font-poppins',
    display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
    subsets: ['latin'],
    variable: '--font-plus-jakarta-sans',
    display: 'swap',
});

const playfairDisplay = Playfair_Display({
    subsets: ['latin'],
    variable: '--font-playfair-display',
    display: 'swap',
});

const ibmPlexSans = IBM_Plex_Sans({
    weight: ['300', '400', '500', '600', '700'],
    subsets: ['latin'],
    variable: '--font-ibm-plex-sans',
    display: 'swap',
});

const workSans = Work_Sans({
    subsets: ['latin'],
    variable: '--font-work-sans',
    display: 'swap',
});

const lora = Lora({
    subsets: ['latin'],
    variable: '--font-lora',
    display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
    subsets: ['latin'],
    variable: '--font-space-grotesk',
    display: 'swap',
});

const libreBaskerville = Libre_Baskerville({
    weight: ['400', '700'],
    subsets: ['latin'],
    variable: '--font-libre-baskerville',
    display: 'swap',
});

const nunito = Nunito({
    subsets: ['latin'],
    variable: '--font-nunito',
    display: 'swap',
});

export type FontCategory = 'professional' | 'traditional' | 'creative';

export interface FontConfig {
    id: string;
    name: string;
    description: string;
    category: FontCategory;
    variable: string;
    className: string;
    previewText: string;
}

export type FontId =
    | 'inter'
    | 'roboto'
    | 'lato'
    | 'merriweather'
    | 'source-serif-pro'
    | 'montserrat'
    | 'poppins'
    | 'plus-jakarta-sans'
    | 'playfair-display'
    | 'ibm-plex-sans'
    | 'work-sans'
    | 'lora'
    | 'space-grotesk'
    | 'libre-baskerville'
    | 'nunito';

// Font registry with all available fonts
export const fontRegistry: Record<FontId, FontConfig> = {
    'inter': {
        id: 'inter',
        name: 'Inter',
        description: 'Modern & clean sans-serif',
        category: 'professional',
        variable: inter.variable,
        className: inter.className,
        previewText: 'The quick brown fox jumps over the lazy dog',
    },
    'roboto': {
        id: 'roboto',
        name: 'Roboto',
        description: 'Clean & versatile sans-serif',
        category: 'professional',
        variable: roboto.variable,
        className: roboto.className,
        previewText: 'The quick brown fox jumps over the lazy dog',
    },
    'lato': {
        id: 'lato',
        name: 'Lato',
        description: 'Friendly & professional',
        category: 'professional',
        variable: lato.variable,
        className: lato.className,
        previewText: 'The quick brown fox jumps over the lazy dog',
    },
    'merriweather': {
        id: 'merriweather',
        name: 'Merriweather',
        description: 'Traditional serif elegance',
        category: 'traditional',
        variable: merriweather.variable,
        className: merriweather.className,
        previewText: 'The quick brown fox jumps over the lazy dog',
    },
    'source-serif-pro': {
        id: 'source-serif-pro',
        name: 'Source Serif Pro',
        description: 'Classic serif refinement',
        category: 'traditional',
        variable: sourceSerifPro.variable,
        className: sourceSerifPro.className,
        previewText: 'The quick brown fox jumps over the lazy dog',
    },
    'montserrat': {
        id: 'montserrat',
        name: 'Montserrat',
        description: 'Geometric & bold',
        category: 'creative',
        variable: montserrat.variable,
        className: montserrat.className,
        previewText: 'The quick brown fox jumps over the lazy dog',
    },
    'poppins': {
        id: 'poppins',
        name: 'Poppins',
        description: 'Rounded & approachable',
        category: 'creative',
        variable: poppins.variable,
        className: poppins.className,
        previewText: 'The quick brown fox jumps over the lazy dog',
    },
    'plus-jakarta-sans': {
        id: 'plus-jakarta-sans',
        name: 'Plus Jakarta Sans',
        description: 'Modern & sophisticated',
        category: 'creative',
        variable: plusJakartaSans.variable,
        className: plusJakartaSans.className,
        previewText: 'The quick brown fox jumps over the lazy dog',
    },
    'playfair-display': {
        id: 'playfair-display',
        name: 'Playfair Display',
        description: 'Elegant & luxurious serif',
        category: 'traditional',
        variable: playfairDisplay.variable,
        className: playfairDisplay.className,
        previewText: 'The quick brown fox jumps over the lazy dog',
    },
    'ibm-plex-sans': {
        id: 'ibm-plex-sans',
        name: 'IBM Plex Sans',
        description: 'Tech-focused & precise',
        category: 'professional',
        variable: ibmPlexSans.variable,
        className: ibmPlexSans.className,
        previewText: 'The quick brown fox jumps over the lazy dog',
    },
    'work-sans': {
        id: 'work-sans',
        name: 'Work Sans',
        description: 'Modern geometric sans',
        category: 'professional',
        variable: workSans.variable,
        className: workSans.className,
        previewText: 'The quick brown fox jumps over the lazy dog',
    },
    'lora': {
        id: 'lora',
        name: 'Lora',
        description: 'Elegant & readable serif',
        category: 'traditional',
        variable: lora.variable,
        className: lora.className,
        previewText: 'The quick brown fox jumps over the lazy dog',
    },
    'space-grotesk': {
        id: 'space-grotesk',
        name: 'Space Grotesk',
        description: 'Futuristic & distinctive',
        category: 'creative',
        variable: spaceGrotesk.variable,
        className: spaceGrotesk.className,
        previewText: 'The quick brown fox jumps over the lazy dog',
    },
    'libre-baskerville': {
        id: 'libre-baskerville',
        name: 'Libre Baskerville',
        description: 'Traditional & readable',
        category: 'traditional',
        variable: libreBaskerville.variable,
        className: libreBaskerville.className,
        previewText: 'The quick brown fox jumps over the lazy dog',
    },
    'nunito': {
        id: 'nunito',
        name: 'Nunito',
        description: 'Friendly & rounded',
        category: 'creative',
        variable: nunito.variable,
        className: nunito.className,
        previewText: 'The quick brown fox jumps over the lazy dog',
    },
};

// Helper to get all fonts as an array
export function getAllFonts(): FontConfig[] {
    return Object.values(fontRegistry);
}

// Helper to get font by ID
export function getFontById(id: FontId): FontConfig {
    return fontRegistry[id];
}

// Helper to get fonts by category
export function getFontsByCategory(category: FontCategory): FontConfig[] {
    return getAllFonts().filter(font => font.category === category);
}

// Helper to get all font class names (for applying to root)
export function getAllFontClassNames(): string {
    return getAllFonts().map(font => font.className).join(' ');
}

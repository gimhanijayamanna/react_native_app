export const lightTheme = {
    colors: {
        primary: '#A4C639',
        secondary: '#7FA020',
        background: '#FFFFFF',
        card: '#F5F5F5',
        cardDark: '#E8E8E8',
        text: '#1A1A1A',
        textSecondary: '#666666',
        textLight: '#999999',
        border: '#E0E0E0',
        success: '#10B981',
        error: '#EF4444',
        warning: '#F59E0B',
        white: '#FFFFFF',
        black: '#000000',
        grey: '#9CA3AF',
        lightGrey: '#F3F4F6',
        inputBg: '#F8F8F8',
        statusBg: '#F0F7E0',
        statusText: '#7FA020',
    },
};

export const darkTheme = {
    colors: {
        primary: '#A4C639',
        secondary: '#7FA020',
        background: '#0A0A0A',
        card: '#1A1A1A',
        cardDark: '#151515',
        text: '#FFFFFF',
        textSecondary: '#B0B0B0',
        textLight: '#808080',
        border: '#2A2A2A',
        success: '#10B981',
        error: '#EF4444',
        warning: '#F59E0B',
        white: '#FFFFFF',
        black: '#000000',
        grey: '#666666',
        lightGrey: '#2A2A2A',
        inputBg: '#1E1E1E',
        statusBg: '#2A3320',
        statusText: '#A4C639',
    },
};
const commonTheme = {
    spacing: {
        xs: 4,
        sm: 8,
        md: 16,
        lg: 24,
        xl: 32,
        xxl: 48,
    },
    borderRadius: {
        sm: 4,
        md: 8,
        lg: 12,
        xl: 16,
        full: 9999,
    },
    typography: {
        h1: {
            fontSize: 32,
            fontWeight: '700' as const,
            lineHeight: 40,
        },
        h2: {
            fontSize: 24,
            fontWeight: '700' as const,
            lineHeight: 32,
        },
        h3: {
            fontSize: 20,
            fontWeight: '600' as const,
            lineHeight: 28,
        },
        body: {
            fontSize: 16,
            fontWeight: '400' as const,
            lineHeight: 24,
        },
        bodySmall: {
            fontSize: 14,
            fontWeight: '400' as const,
            lineHeight: 20,
        },
        caption: {
            fontSize: 12,
            fontWeight: '400' as const,
            lineHeight: 16,
        },
    },
    shadows: {
        sm: {
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: 0.05,
            shadowRadius: 2,
            elevation: 2,
        },
        md: {
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 4,
        },
        lg: {
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.15,
            shadowRadius: 8,
            elevation: 8,
        },
    },
};

export const theme = { ...darkTheme, ...commonTheme };

export type Theme = typeof theme;
export type ThemeColors = typeof darkTheme.colors;

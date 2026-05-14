export const theme = {
  colors: {
    bg: '#0A0A0A',
    primary: '#00FF7F',
    text: '#FFFFFF',
    muted: '#888888',
    card: '#1A1A1A',
    border: '#2A2A2A',
  },
  fonts: {
    heading: '"Bebas Neue", sans-serif',
    body: '"Pretendard", sans-serif',
  },
  fontSizes: {
    sm: '0.875rem',
    md: '1rem',
    lg: '1.25rem',
    xl: '2rem',
    xxl: '4rem',
  },
  spacing: {
    xs: '8px',
    sm: '16px',
    md: '24px',
    lg: '48px',
    xl: '80px',
  },
} as const;

export type Theme = typeof theme;

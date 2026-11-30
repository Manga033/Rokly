export const Colors = {
  light: {
    text: '#14213D',
    muted: '#5A6275',
    background: '#F4EDE0',
    card: '#FBF8F3',
    border: '#E8E2D7',
    subtle: '#E8E2D7', // background of the "Paid" pill
    primary: '#14213D',
    onPrimary: '#F4EDE0', // text on primary
    overdue: '#FF6B5B',
    onOverdue: '#14213D', // text on overdue
  },
  dark: {
    text: '#F4EDE0',
    muted: '#A3ADC2',
    background: '#0E1729',
    card: '#1B2A4A',
    border: '#2A3B5F',
    subtle: '#2A3B5F',
    primary: '#F4EDE0',
    onPrimary: '#14213D',
    overdue: '#FF6B5B',
    onOverdue: '#0E1729',
  },
} as const;

export const Spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 } as const;
export const FontSize = { small: 13, body: 16, title: 22, hero: 32 } as const;
export const Radius = { sm: 8, md: 12, pill: 999 } as const;

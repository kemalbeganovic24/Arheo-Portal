/** @type {import('tailwindcss').Config} */
const hsl = (v) => `hsl(var(${v}) / <alpha-value>)`;

module.exports = {
    content: ['./public/index.html', './src/**/*.{js,jsx,ts,tsx}'],
    theme: {
        extend: {
            colors: {
                background: hsl('--background'),
                foreground: hsl('--foreground'),
                card: { DEFAULT: hsl('--card'), foreground: hsl('--card-foreground') },
                primary: { DEFAULT: hsl('--primary'), foreground: hsl('--primary-foreground') },
                secondary: { DEFAULT: hsl('--secondary'), foreground: hsl('--secondary-foreground') },
                muted: { DEFAULT: hsl('--muted'), foreground: hsl('--muted-foreground') },
                accent: { DEFAULT: hsl('--accent'), foreground: hsl('--accent-foreground') },
                gold: hsl('--gold'),
                ink: hsl('--ink'),
                border: hsl('--border'),
                input: hsl('--input'),
                ring: hsl('--ring'),
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                serif: ['Lora', 'Georgia', 'serif'],
                mono: ['"Space Mono"', 'ui-monospace', 'monospace'],
            },
            keyframes: {
                'fade-in': { from: { opacity: 0 }, to: { opacity: 1 } },
                'zoom-in': { from: { opacity: 0, transform: 'translate(-50%, -48%) scale(0.96)' }, to: { opacity: 1, transform: 'translate(-50%, -50%) scale(1)' } },
                'ken-burns': { from: { transform: 'scale(1.05)' }, to: { transform: 'scale(1.15) translate(-1%, -1%)' } },
                'pulse-ring': { '0%': { transform: 'scale(0.8)', opacity: 0.8 }, '100%': { transform: 'scale(2.2)', opacity: 0 } },
            },
            animation: {
                'fade-in': 'fade-in 0.25s ease-out',
                'zoom-in': 'zoom-in 0.25s ease-out',
                'ken-burns': 'ken-burns 20s ease-in-out infinite alternate',
                'pulse-ring': 'pulse-ring 1.6s ease-out infinite',
            },
        },
    },
    plugins: [],
};

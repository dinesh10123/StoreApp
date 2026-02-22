/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#4f46e5',
                    hover: '#4338ca',
                    light: '#e0e7ff',
                },
                secondary: {
                    DEFAULT: '#0ea5e9',
                    hover: '#0284c7',
                },
                accent: '#f59e0b',
                success: '#10b981',
                error: '#ef4444',
                warning: '#f59e0b',
                slate: {
                    bg: '#f8fafc',
                    text: '#0f172a',
                    muted: '#475569',
                    dim: '#94a3b8',
                }
            },
            fontFamily: {
                main: ['Inter', 'system-ui', 'sans-serif'],
                display: ['Outfit', 'sans-serif'],
            },
            boxShadow: {
                'premium': '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
            }
        },
    },
    plugins: [],
}

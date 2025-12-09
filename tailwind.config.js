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
                    DEFAULT: '#F06030', // Primary Orange
                    foreground: '#FFFFFF',
                },
                secondary: {
                    DEFAULT: '#F05040', // Secondary Orange
                    foreground: '#FFFFFF',
                },
                accent: {
                    DEFAULT: '#70B040', // Green Accent
                    foreground: '#FFFFFF',
                },
                charcoal: '#222222',
                softgrey: '#E0E0E0',
                background: '#FFFFFF',
                foreground: '#222222',
            },
            fontFamily: {
                sans: ['Poppins', 'Nunito', 'sans-serif'],
            },
            borderRadius: {
                DEFAULT: '0.5rem',
                lg: '0.75rem',
                xl: '1rem',
            },
        },
    },
    plugins: [],
}

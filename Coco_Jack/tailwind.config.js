/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                // Brand Colors - Coco Jack Natural Theme
                primary: {
                    50: '#faf7f4',
                    100: '#f3ede7',
                    200: '#e5d8ca',
                    300: '#d4bda5',
                    400: '#c19d7d',
                    500: '#a87d5c',
                    600: '#8B5A3C',
                    700: '#6B4423',
                    800: '#5A391D',
                    900: '#4A2F18',
                    950: '#2d1b0e',
                },
                chocolate: {
                    50: '#faf7f4',
                    100: '#f3ede7',
                    200: '#e5d8ca',
                    300: '#d4bda5',
                    400: '#b89a7a',
                    500: '#9d7a58',
                    600: '#8B5A3C',
                    700: '#6B4423',
                    800: '#5A391D',
                    900: '#4A2F18',
                    950: '#2d1b0e',
                },
                jackfruit: {
                    50: '#fffbeb',
                    100: '#fef3c7',
                    200: '#fde68a',
                    300: '#fcd34d',
                    400: '#F5C044',
                    500: '#E8A830',
                    600: '#d97706',
                    700: '#b45309',
                    800: '#92400e',
                    900: '#78350f',
                    950: '#451a03',
                },
                fresh: {
                    50: '#f4f9f0',
                    100: '#e6f2dd',
                    200: '#cee5bd',
                    300: '#acd393',
                    400: '#8bc06d',
                    500: '#6B9D4A',
                    600: '#5A8F3C',
                    700: '#477030',
                    800: '#3a5928',
                    900: '#314b23',
                    950: '#182910',
                },
                surface: {
                    50: '#fdfcfb',
                    100: '#f9f6f3',
                    200: '#f3ebe4',
                    300: '#e8d9cc',
                    400: '#d4baa3',
                    500: '#c09e82',
                    600: '#a98366',
                    700: '#8d6b53',
                    800: '#745847',
                    900: '#604a3d',
                    950: '#332620',
                }
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                display: ['Playfair Display', 'Georgia', 'serif'],
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                'hero-pattern': 'linear-gradient(135deg, #5A391D 0%, #6B4423 50%, #8B5A3C 100%)',
            },
            boxShadow: {
                'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
                'glow': '0 0 20px rgba(139, 90, 60, 0.3)',
            },
            animation: {
                'fade-in': 'fadeIn 0.5s ease-out',
                'slide-up': 'slideUp 0.5s ease-out',
                'slide-in-right': 'slideInRight 0.3s ease-out',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { opacity: '0', transform: 'translateY(20px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                slideInRight: {
                    '0%': { transform: 'translateX(100%)' },
                    '100%': { transform: 'translateX(0)' },
                },
            },
        },
    },
    plugins: [],
}

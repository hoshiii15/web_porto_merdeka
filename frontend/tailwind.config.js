/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx}",
        "./components/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    50: '#f5f7f5',
                    100: '#e8ece8',
                    200: '#d1d9d1',
                    300: '#a8b8a8',
                    400: '#8fa18f',
                    500: '#748873',
                    600: '#5d6d5c',
                    700: '#4d5a4c',
                    800: '#414940',
                    900: '#373d36',
                },
                accent: {
                    50: '#faf8f5',
                    100: '#f5f0e8',
                    200: '#ebe0d0',
                    300: '#dfc9ad',
                    400: '#d1a980',
                    500: '#c19464',
                    600: '#b38156',
                    700: '#966847',
                    800: '#7a563e',
                    900: '#644735',
                },
                neutral: {
                    50: '#f8f8f8',
                    100: '#f2f2f2',
                    200: '#e5e0d8',
                    300: '#d4cfc7',
                    400: '#b8b3ab',
                    500: '#9c978f',
                    600: '#7d7973',
                    700: '#63605c',
                    800: '#4f4d4a',
                    900: '#3e3c3a',
                },
            },
        },
    },
    plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                brand: {
                    red: '#c60000',
                    wine: '#9D0208',
                    orange: '#FF9F1C',
                    orangeLight: '#FFBF69',
                    beige: '#FDFBF7',
                    black: '#0F0F0F',
                    gray: '#F3F4F6',
                }
            },
            fontFamily: {
                sans: ['Lato', 'sans-serif'],
                heading: ['Montserrat', 'sans-serif'],
                hero: ['Playfair Display', 'serif'],
            }
        },
    },
    plugins: [],
}

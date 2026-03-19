/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                banner: ['"Montserrat"', 'sans-serif'],
                signature: ['"Great Vibes"', 'cursive'],
            }
        },
    },
    plugins: [],
}

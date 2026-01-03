/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        colors: {
            crm: {
                base: '#1c3d59',    // Dark Blue/Navy (Primary Text/Backgrounds)
                dark: '#59334b',    // Dark Plum/Purple (Secondary Text/Accents)
                accent: '#fbb656',  // Orange/Gold (Highlights/Actions)
                secondary: '#ff8a61', // Coral/Orange
                gold: '#d9a54c',    // Gold/Mustard
                light: '#e9d9d9',   // Pale Pinkish Grey (Backgrounds)
                cream: '#f8f4f4',   // Brighter version for cards/inputs if needed, or reused light
            }
        }
    },
    plugins: [],
}

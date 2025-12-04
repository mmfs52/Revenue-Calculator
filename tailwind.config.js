/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                neonGreen: 'var(--neon-green)',
                deepBlue: 'var(--deep-blue)',
                electricPurple: 'var(--electric-purple)',
            },
        },
    },
    plugins: [],
};

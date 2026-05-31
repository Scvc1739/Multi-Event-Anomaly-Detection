/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "#F8FAFC", // Light gray
                foreground: "#0F172A",
                primary: "#06B6D4", // Cyan
                secondary: "#4F46E5", // Indigo
                accent: "#EF4444", // Red
                card: "#FFFFFF",
                "card-foreground": "#1E293B",
                border: "#E2E8F0",
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
            boxShadow: {
                'soft': '0 10px 40px -10px rgba(0,0,0,0.08)',
                'glow-cyan': '0 0 20px rgba(6, 182, 212, 0.3)',
                'glow-indigo': '0 0 20px rgba(79, 70, 229, 0.3)',
            }
        },
    },
    plugins: [],
}

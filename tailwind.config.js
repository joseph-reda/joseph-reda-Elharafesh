/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./src/**/*.{js,jsx}", "./public/index.html"],
    theme: {
        extend: {
            colors: {
                paper: "#E9E7E0", // ورق جرايد قديم
                sheet: "#F6F5F1", // صفحة فاتحة
                ink: "#17231E", // حبر أخضر غامق
                nile: { DEFAULT: "#0E4A37", dark: "#093526", soft: "#DCE6E0" },
                ochre: { DEFAULT: "#D29A1E", soft: "#F3E3BC" }, // لون غلاف كتاب الهلال
                stamp: "#A3302A", // ختم «اتباع»
                muted: "#5E6B64",
                line: "#CFCBC0",
            },
            fontFamily: {
                display: ['"Aref Ruqaa"', "serif"],
                sans: ['"IBM Plex Sans Arabic"', "Tahoma", "sans-serif"],
            },
            maxWidth: { shelf: "76rem" },
        },
    },
    plugins: [],
};

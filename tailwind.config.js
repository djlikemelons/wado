/** @type {import('tailwindcss').Config} */
// Farben laufen über CSS-Variablen (siehe src/index.css):
// Sumi-Dark ist Standard, :root.washi überschreibt sie für den hellen Modus.
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        grund: 'var(--bg)',
        panel: 'var(--panel)',
        panel2: 'var(--panel2)',
        linie: 'var(--line)',
        tinte: 'var(--text)',
        matt: 'var(--muted)',
        akzent: 'var(--akzent)',
        akzent2: 'var(--akzent2)',
        ok: 'var(--ok)',
        err: 'var(--err)',
        gold: 'var(--gold)',
        ai: 'var(--ai)',
      },
      borderRadius: {
        '3xl': '1.4rem',
      },
    },
  },
  plugins: [],
}

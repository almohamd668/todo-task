/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: 'var(--primary)',
        'primary-strong': 'var(--primary-strong)',
        cyan: 'var(--cyan)',
        'bg-panel': 'var(--bg-panel)',
        'bg-soft': 'var(--bg-soft)',
        'text-main': 'var(--text-main)',
        'text-muted': 'var(--text-muted)',
        'border-soft': 'var(--border-soft)',
        'danger-start': 'var(--danger-start)',
        'danger-end': 'var(--danger-end)'
      }
    }
  },
  plugins: [],
};

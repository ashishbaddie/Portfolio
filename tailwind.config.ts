import type { Config } from 'tailwindcss';
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: { bg: '#080D14', panel: '#101A27', ink: '#EAF2F7', cy: '#5CE1E6', bl: '#477BFF', li: '#C6F36A', mute: '#8CA0B3', line: '#1f2f42' },
    fontFamily: { display: ['var(--font-display)', 'system-ui', 'sans-serif'], sans: ['var(--font-sans)', 'system-ui', 'sans-serif'], mono: ['var(--font-mono)', 'ui-monospace', 'monospace'] },
  } },
  plugins: [],
};
export default config;

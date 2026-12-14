import type { Config } from 'tailwindcss';
export default { content: ['./src/**/*.{ts,tsx}'], theme: { extend: { colors: { ink:'#10101c', grape:'#7c3aed', mango:'#fbbf24' }, fontFamily: { sans:['Arial','sans-serif'] } } }, plugins: [] } satisfies Config;

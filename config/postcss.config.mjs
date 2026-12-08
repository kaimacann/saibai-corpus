/**
 * config/postcss.config.mjs
 * Configures the PostCSS plugins used by Tailwind.
 */
export default { plugins: { tailwindcss: { config: 'config/tailwind.config.mjs' }, autoprefixer: {} } };

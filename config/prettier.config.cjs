/**
 * config/prettier.config.cjs
 * Defines the shared formatting style for this repository.
 */
/**
 * Shared formatting style for this repository.
 */
const cfg = {
	arrowParens: 'avoid',
	jsxSingleQuote: true,
	printWidth: 200,
	proseWrap: 'never',
	singleQuote: true,
	useTabs: true,
	overrides: [{ files: ['**/*.md', '**/*.mdx'], options: { parser: 'mdx', objectWrap: 'collapse' } }],
};
cfg.plugins = [require.resolve('prettier-plugin-astro')];
module.exports = cfg;

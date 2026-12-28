const path = require('path');
const defaultConfig = require('@wordpress/scripts/config/webpack.config');
const ESLintPlugin = require('eslint-webpack-plugin');

const plugins = defaultConfig.plugins.filter(p => {
	if (Object.values(p).length === 2 && Object.values(p)?.[1]['filename'] && Object.values(p)?.[1]['filename'] === '[name]-rtl.css') {
		return false;
	}
	return true;
});

module.exports = {
	...defaultConfig,
	entry: {
		...defaultConfig.entry(),
		'admin/dashboard': './src/admin/dashboard.js',
		'admin/post': './src/admin/post.js',
		'admin/general': './src/admin/general.js'
	},
	plugins: [
		...plugins,
		new ESLintPlugin()
	],
	// bpl-tools sits next to the plugin and has no node_modules of its own after a plain clone: its imports (immer, react-router-dom, …) resolve from this plugin's node_modules
	resolve: {
		...defaultConfig.resolve,
		modules: [path.resolve(__dirname, 'node_modules'), 'node_modules']
	},
	optimization: {}
};
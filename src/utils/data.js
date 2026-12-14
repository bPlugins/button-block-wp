export const prefix = 'btnButton';

export const pricingUrl = typeof btnpricingurl !== 'undefined' ? btnpricingurl : 'https://bplugins.com/products/button-block/pricing/';

// A font picked in a button's Typography loads from Google Fonts only after an administrator turned that on. index.php prints var btnbgooglefonts (true/false) before
// the editor and view scripts, and var btnbgooglefontsurl (where that setting is, for administrators while it is off) before the editor script. Off when they are missing.
// Passed to bpl-tools' setGoogleFonts() in index.js (editor) and view.js (frontend)
export const getGoogleFonts = () => ({
	enabled: 'undefined' !== typeof btnbgooglefonts && true === btnbgooglefonts,
	settingsUrl: 'undefined' !== typeof btnbgooglefontsurl && 'string' === typeof btnbgooglefontsurl ? btnbgooglefontsurl : ''
});
import { __ } from '@wordpress/i18n';
import { gutenbergTabIcon, shortcodeTabIcon, elementorTabIcon, phpTabIcon } from './icons';

// Bundled, so the dashboard loads no image from another server
import logo from '../images/icon.png';
import banner from '../images/banner.png';
import thumbnail from '../images/thumbnail.png';

const slug = 'button-block';

export const dashboardInfo = (info) => {
	const { version, adminUrl = '', startUrl = '', deleteDataOnUninstall = false, uninstallNonce = '', googleFonts = false, googleFontsNonce = '', hideAdminMenu = false, adminMenuNonce = '', currentUser = null } = info;

	return {
		name: `Button Block`,
		displayName: `Button Block - ${__('Design Stylish, Interactive, and Multi-Functional Buttons', 'button-block')}`,
		description: __('Get multi-functional buttons. The Button Block plugin comes up with many useful styling options that make you happy to build responsive, interactive, stylish buttons in a few clicks.', 'button-block'),
		slug,
		version,
		adminUrl,
		currentUser,
		displayOurPlugins: true,
		media: {
			logo,
			banner,
			thumbnail,
			video: 'https://www.youtube.com/watch?v=7AsT69P2bMk',
			isYoutube: true
		},
		pages: {
			org: `https://wordpress.org/plugins/${slug}/`,
			// landing: `https://bplugins.com/products/${slug}/`,
			docs: `https://bplugins.com/docs/${slug}/`,
			pricing: `https://bplugins.com/products/${slug}/pricing/`,
		},
		freemius: {
			product_id: 13491,
			plan_id: 22602,
			public_key: 'pk_8fb5be7805414bb29e5b06c24566a'
		},
		// Settings page: the saved values and the nonces of their AJAX saves
		deleteDataOnUninstall,
		uninstallNonce,
		googleFonts,
		googleFontsNonce,
		hideAdminMenu,
		adminMenuNonce,
		startButton: {
			label: __('Start Now', 'button-block'),
			url: startUrl
		}
	}
}

export const welcomeInfo = (adminUrl) => ({
	keywords: [__('Button', 'button-block'), __('Styling', 'button-block'), __('Animation', 'button-block'), __('Shortcode', 'button-block')],
	keywordsLabel: __('Features', 'button-block'),
	gettingStarted: {
		tabs: [
			{
				key: 'gutenberg',
				label: 'Gutenberg',
				icon: gutenbergTabIcon,
				steps: [
					{
						num: 1,
						title: __('Add the Button Block', 'button-block'),
						body: __('Open the block editor on any post or page. Click the <strong>+</strong> icon in the top-left corner or type <strong>/Button Block</strong> to find and insert the Button Block.', 'button-block'),
						link: { url: `${adminUrl}post-new.php`, label: __('Open Editor', 'button-block') }
					},
					{
						num: 2,
						title: __('Customize Style', 'button-block'),
						body: __('Use the block settings in the sidebar to style your button. You can choose the button type (Flat or 3D) and size, customize alignment, add hover effects, set typography, adjust border-radius, background, and text colors.', 'button-block')
					},
					{
						num: 3,
						title: __('Configure Button Action', 'button-block'),
						body: __('Configure what happens when a user clicks the button. Set the link URL, choose whether it opens in a new tab or triggers a file download. Popups, custom rel attributes and referrer policies are available in Pro.', 'button-block')
					},
					{
						num: 4,
						title: __('Style & Publish', 'button-block'),
						body: __('Use the design controls to customize hover states, custom shadows, and animations. When satisfied, publish or update the page.', 'button-block')
					}
				]
			},
			{
				key: 'shortcode',
				label: __('ShortCode', 'button-block'),
				icon: shortcodeTabIcon,
				steps: [
					{
						num: 1,
						title: __('Open Button Block Generator', 'button-block'),
						body: __('Go to <strong>Button Block &rsaquo; Add New</strong> (or the Button Block CPT list) in your WordPress admin menu to create a reusable button.', 'button-block'),
						link: { url: `${adminUrl}edit.php?post_type=button-block`, label: __('Button Block Generator', 'button-block') }
					},
					{
						num: 2,
						title: __('Configure the Block', 'button-block'),
						body: __('In the editor, design and customize your button using the block options in the sidebar. Give it a title for easy reference and publish it.', 'button-block')
					},
					{
						num: 3,
						title: __('Copy the Shortcode', 'button-block'),
						body: __('After publishing, go to the <strong>Button Block</strong> list table. You will see a <strong>ShortCode</strong> column displaying <code>[btn_block id=POST_ID]</code>. Click it to copy to your clipboard.', 'button-block')
					},
					{
						num: 4,
						title: __('Paste Anywhere', 'button-block'),
						body: __('Paste the copied shortcode (e.g. <code>[btn_block id=123]</code>) into any post, page, widget area, or layout using the <strong>Shortcode</strong> block.', 'button-block')
					}
				]
			},
			{
				key: 'elementor',
				label: 'Elementor',
				icon: elementorTabIcon,
				steps: [
					{
						num: 1,
						title: __('Create a Button Post', 'button-block'),
						body: __('Go to <strong>Button Block &rsaquo; Add New</strong>, design your button, and publish it. Copy the shortcode <code>[btn_block id=YOUR_ID]</code> from the list table.', 'button-block'),
						link: { url: `${adminUrl}edit.php?post_type=button-block`, label: __('Button Block Generator', 'button-block') }
					},
					{
						num: 2,
						title: __('Add Shortcode Widget', 'button-block'),
						body: __('Open the Elementor editor on any page. Search for the <strong>Shortcode</strong> widget and drag it to your desired section/column.', 'button-block')
					},
					{
						num: 3,
						title: __('Enter & Preview', 'button-block'),
						body: __('Paste your shortcode (e.g. <code>[btn_block id=123]</code>) into the Shortcode input box to preview the stylized button live on the canvas.', 'button-block')
					}
				]
			},
			{
				key: 'php',
				label: __('Theme / PHP', 'button-block'),
				icon: phpTabIcon,
				steps: [
					{
						num: 1,
						title: __('Create a Button Post', 'button-block'),
						body: __('Go to <strong>Button Block &rsaquo; Add New</strong>, customize your button, and copy the shortcode <code>[btn_block id=YOUR_ID]</code> from the post list.', 'button-block'),
						link: { url: `${adminUrl}edit.php?post_type=button-block`, label: __('Button Block Generator', 'button-block') }
					},
					{
						num: 2,
						title: __('Open Theme File', 'button-block'),
						body: __('Open the PHP template file in your theme where you want the button to appear (e.g. <code>header.php</code>, <code>footer.php</code>, <code>single.php</code>, or custom template files).', 'button-block')
					},
					{
						num: 3,
						title: __('Render via do_shortcode', 'button-block'),
						body: __('Add <code>&lt;?php echo do_shortcode(\'[btn_block id=YOUR_ID]\'); ?&gt;</code> (replace <em>YOUR_ID</em> with the actual post ID) to render the button.', 'button-block')
					}
				]
			}
		]
	},
	changelogs: [
		{
			version: '1.3.1 - 29 Dec 2026',
			type: 'security',
			list: [
				'<strong>Security:</strong> A button\'s settings now come only from the block itself, so an author can no longer add CSS or change a button\'s styles by typing its HTML by hand.',
				'<strong>Security:</strong> A button saved with Pro no longer renders or prints its popup content, a saved button can\'t render inside itself, and the dashboard\'s settings are encoded so stored text can\'t break out of them.',
				'<strong>Fix:</strong> The block no longer crashes on the Widgets screen or in the Customizer, and the Freemius "confirm your email" notice can be closed again.',
				'<strong>Fix:</strong> Links with more than one query parameter (&) work again, a duplicated button keeps its backslashes, hiding the admin menu no longer blocks the saved buttons\' edit screens, and custom CSS in a saved button ([btn_block]) follows the permissions of the button\'s author, not the page\'s.',
				'<strong>Fix:</strong> The readme marks the Pro controls in the screenshots and the Pro lines in older changelog entries, and hiding the button by device is no longer sold as Pro, since WordPress 7.0 and later have it built in.',
				'<strong>Fix:</strong> Custom CSS keeps child selectors (>) and &, and a button saved in Pro with its icon on the right still shows the icon, and buttons no longer get a stray "align" class.',
				'<strong>Improvement:</strong> Freemius Lite SDK updated to 2.3.5; deleting the plugin removes the opt-in data it stored, and the readme names api.freemius.com, used when another plugin\'s Freemius SDK handles the opt-in.',
				'<strong>Improvement:</strong> Built with bpl-tools 3.2.1, which cleans icons, text and colours more strictly; the upgrade notes show an arrow instead of a crown, and the welcome page has a new illustration made for the plugin.',
				'<strong>Improvement:</strong> Class names, the shortcode copy button and the tooltip animation use the plugin\'s own prefix; unused CSS and an unused source file are removed, and the editor no longer loads the wp-api scripts it doesn\'t use.',
				'<strong>Improvement:</strong> The plugin builds from a plain clone with npm ci and the committed package-lock.json, and the readme lists the exact library versions it bundles.',
				'<strong>Improvement:</strong> Empty en_US translation files, strings no shipped file uses and an unused icon image are no longer shipped.'
			]
		},
		{
			version: '1.3.0 - 19 Dec 2026',
			type: 'update',
			list: [
				'<strong>New:</strong> "Load Google Fonts" setting, off by default. Nothing is loaded from Google until an administrator turns it on.',
				'<strong>Security:</strong> Hardened the [btn_block] shortcode, custom CSS, style values, protected links, the Duplicate action and the "Help & Demos" link.',
				'<strong>Improvement:</strong> All settings live in one option (btnbOptions), and "Hide Button Block from the admin menu" moved to the plugin\'s Settings page.',
				'<strong>Improvement:</strong> "Delete data on uninstall" is off by default, asks you to type DELETE, and keeps your data while Button Block Pro is installed.',
				'<strong>Improvement:</strong> The dashboard uses bundled images and plan data, so it loads nothing from other sites.',
				'<strong>Improvement:</strong> Font Awesome updated to 7.3.1 and AOS to 2.3.4, loaded under the plugin\'s own script and style names.',
				'<strong>Improvement:</strong> Styles and scripts load only where they are needed, the Dashicons rule applies only inside the button, and the block editor no longer carries Pro-only code.',
				'<strong>Improvement:</strong> Removed the Black Friday sale page and banner, and the B Blocks promotion.',
				'<strong>Fix:</strong> Button Block and Button Block Pro can stay active together; the free plugin pauses itself while Pro is active.',
				'<strong>Fix:</strong> Popup is no longer shown as a free feature.',
				'<strong>Fix:</strong> The release zip includes uninstall.php, and the readme lists external services, source code and third-party libraries.'
			]
		},
		{
			version: '1.2.10 - 02 Dec 2026',
			type: 'update',
			list: [
				'<strong>Improvement:</strong> Admin dashboard, menu and notice updates.',
				'<strong>Improvement:</strong> Fix minor issues.'
			]
		},
		{
			version: '1.2.9 - 17 Nov 2026',
			type: 'new',
			list: [
				'<strong>Improvement:</strong> Fix minor issues.'
			]
		},
		{
			version: '1.2.8 - 26 Oct 2026',
			type: 'security',
			list: [
				'<strong>Security:</strong> Fixed a stored XSS where a Contributor could add a custom SVG icon that ran a script for anyone viewing the post (reported by Patchstack). Icons are now sanitized on the server and again in the browser.',
				'<strong>Security:</strong> Every button setting, including the text, tooltip, uploaded icon, custom ID, custom CSS, and style values, is now validated on the server before it reaches the page.',
				'<strong>Security:</strong> Button settings written into the page are now encoded, so saved HTML entities can no longer turn back into live markup in the browser.',
				'<strong>Fix:</strong> The admin dashboard script no longer throws an error when the Freemius opt-in or license screen is shown in its place.',
				'<strong>Fix:</strong> The icon picker, color, typography, and other shared editor controls could not be translated.',
				'<strong>Update:</strong> The editor loads faster. The icon picker\'s icon sets now load the first time it is opened instead of with every editor page.'
			]
		},
		{
			version: '1.2.7 - 30 Sep 2026',
			type: 'fix',
			list: [
				'<strong>Fix:</strong> The "Hide Button Block from admin Menu" setting, some editor controls, and the admin dashboard could not be translated.',
				'<strong>Fix:</strong> A duplicated button is now titled "Title (copy)", with a space, and the suffix can be translated.',
				'<strong>Fix:</strong> An error on the Duplicate link now shows a regular WordPress error page instead of raw code.'
			]
		},
		{
			version: '1.2.6 - 08 Sep 2026',
			type: 'fix',
			list: [
				'<strong>Fix:</strong> Open in new tab opened two tabs instead of one.',
				'<strong>Fix:</strong> Download button opened an extra blank tab alongside the download.',
				'<strong>Fix:</strong> Editor panel strings could not be translated.',
				'<strong>Update:</strong> The shortcode is now shown in the block sidebar while editing a saved button.',
				'<strong>Update:</strong> A button without a link is now a real button element, so it works with the keyboard and screen readers.'
			]
		},
		{
			version: '1.2.5 - 10 Jun 2026',
			type: 'update',
			list: [
				'<strong>Update:</strong> SDK',
				'<strong>Update:</strong> Performance Improvement'
			]
		},
		{
			version: '1.2.4 - 04 Mar 2026',
			type: 'update',
			list: [
				'<strong>Update:</strong> Admin Dashboard - Improved UI with better navigation and clearer feature organization.'
			]
		},
		{
			version: '1.2.3 - 25 Nov 2025',
			type: 'update',
			list: [
				'<strong>Update:</strong> Extend Icons library.',
				'<strong>Update:</strong> Only load libraries when needed.'
			]
		},
		{
			version: '1.2.2 - 21 Jul 2025',
			type: 'fix',
			list: [
				'<strong>Fix:</strong> Popup issue (Pro).'
			]
		},
		{
			version: '1.2.1 - 20 Jul 2025',
			type: 'fix',
			list: [
				'Fix Post Duplicate issue.',
				'Update SDK.'
			]
		},
		{
			version: '1.2.0 - 3 Mar 2025',
			type: 'update',
			list: [
				'URL sanitize.'
			]
		},
		{
			version: '1.1.9 - 21 Feb 2025',
			type: 'update',
			list: [
				'Text sanitize.'
			]
		},
		{
			version: '1.1.8 - 27 Jan 2025',
			type: 'update',
			list: [
				'Update SDK.'
			]
		},
		{
			version: '1.1.7 - 25 Jan 2025',
			type: 'update',
			list: [
				'Fix security issue for button text.'
			]
		},
		{
			version: '1.1.6 - 16 Dec 2024',
			type: 'update',
			list: [
				'Fix security issue for duplicate post.'
			]
		},
		{
			version: '1.1.1 - 3 Feb 2024',
			type: 'update',
			list: [
				'Fix activation issue.'
			]
		},
		{
			version: '1.1.0 - 22 Jan 2024',
			type: 'update',
			list: [
				'General improvements and optimizations.'
			]
		},
		{
			version: '1.0.9 - 21 Dec 2023',
			type: 'update',
			list: [
				'Update SDK'
			]
		},
		{
			version: '1.0.8 - 23 Sep 2023',
			type: 'update',
			list: [
				'Update download option notice.'
			]
		},
		{
			version: '1.0.7 - 20 Sep 2023',
			type: 'update',
			list: [
				'Update SDK and Premium Handling'
			]
		},
		{
			version: '1.0.6 - 17 Sep 2023',
			type: 'update',
			list: [
				'Open the popup by clicking on the button (Pro).',
				'Add rel, and referrer policy attributes (Pro).',
				'Download file name feature (Pro)',
				'Icon and Tooltip Position (Pro)',
				'Hide on Devices (Pro)'
			]
		},
		{
			version: '1.0.5',
			type: 'update',
			list: [
				'Add option for ID and CSS',
				'Not load scripts if block is not used.'
			]
		},
		{
			version: '1.0.4',
			type: 'update',
			list: [
				'Fix editor script load in frontend'
			]
		},
		{
			version: '1.0.3',
			type: 'update',
			list: [
				'Reduce asset load'
			]
		},
		{
			version: '1.0.2',
			type: 'update',
			list: [
				'Upload custom icon feature'
			]
		},
		{
			version: '1.0.1',
			type: 'update',
			list: [
				'Add translate feature.'
			]
		},
		{
			version: '1.0.0',
			type: 'update',
			list: [
				'Initial Release.'
			]
		}
	],
	changelogsLimit: 5,
	changelogsReadMoreLabel: __('View More Changelogs', 'button-block'),
	proFeatures: [
		__('Popup with image, video, docs, or blocks.', 'button-block'),
		__('Protect a button by password, email, or role.', 'button-block'),
		__('Collect and browse captured email leads.', 'button-block'),
		__('Set a custom file name for the download.', 'button-block'),
		__('Add rel and referrer policy attributes.', 'button-block'),
		__('Place the icon and tooltip on any side.', 'button-block')
	]
})

export const demoInfo = {
	allInOneLabel: __('See All Demos', 'button-block'),
	allInOneLink: '',
	demos: [
		{
			icon: `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 448 512'><path d='M0 96C0 60.7 28.7 32 64 32H384c35.3 0 64 28.7 64 64V416c0 35.3-28.7 64-64 64H64c-35.3 0-64-28.7-64-64V96z'/></svg>`,
			title: __('Default', 'button-block'),
			type: 'iframe',
			url: 'https://bblockswp.com/demo/button-block-default'
		},
		{
			title: __('Download Button', 'button-block'),
			icon: `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512'><path d='M288 32c0-17.7-14.3-32-32-32s-32 14.3-32 32V274.7l-73.4-73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l128 128c12.5 12.5 32.8 12.5 45.3 0l128-128c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L288 274.7V32zM64 352c-35.3 0-64 28.7-64 64v32c0 35.3 28.7 64 64 64H448c35.3 0 64-28.7 64-64V416c0-35.3-28.7-64-64-64H346.5l-45.3 45.3c-25 25-65.5 25-90.5 0L165.5 352H64zm368 56a24 24 0 1 1 0 48 24 24 0 1 1 0-48z'/></svg>`,
			type: 'iframe',
			url: 'https://bblockswp.com/demo/button-block-download-button'
		},
		{
			title: __('Tooltip', 'button-block'),
			icon: `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512'><path d='M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM216 336h24V272H216c-13.3 0-24-10.7-24-24s10.7-24 24-24h48c13.3 0 24 10.7 24 24v88h8c13.3 0 24 10.7 24 24s-10.7 24-24 24H216c-13.3 0-24-10.7-24-24s10.7-24 24-24zm40-208a32 32 0 1 1 0 64 32 32 0 1 1 0-64z'/></svg>`,
			type: 'iframe',
			url: 'https://bblockswp.com/demo/button-block-tooltip'
		},
		{
			title: __('Icon', 'button-block'),
			icon: `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 576 512'><path d='M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z'/></svg>`,
			type: 'iframe',
			url: 'https://bblockswp.com/demo/button-block-icon'
		},
		{
			title: __('Customize', 'button-block'),
			icon: `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512'><path d='M0 416c0 17.7 14.3 32 32 32l54.7 0c12.3 28.3 40.5 48 73.3 48s61-19.7 73.3-48L480 448c17.7 0 32-14.3 32-32s-14.3-32-32-32l-246.7 0c-12.3-28.3-40.5-48-73.3-48s-61 19.7-73.3 48L32 384c-17.7 0-32 14.3-32 32zm128 0a32 32 0 1 1 64 0 32 32 0 1 1 -64 0zM320 256a32 32 0 1 1 64 0 32 32 0 1 1 -64 0zm32-80c-32.8 0-61 19.7-73.3 48L32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l246.7 0c12.3 28.3 40.5 48 73.3 48s61-19.7 73.3-48l54.7 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-54.7 0c-12.3-28.3-40.5-48-73.3-48zM192 128a32 32 0 1 1 0-64 32 32 0 1 1 0 64zm73.3-64C253 35.7 224.8 16 192 16s-61 19.7-73.3 48L32 64C14.3 64 0 78.3 0 96s14.3 32 32 32l86.7 0c12.3 28.3 40.5 48 73.3 48s61-19.7 73.3-48L480 128c17.7 0 32-14.3 32-32s-14.3-32-32-32L265.3 64z'/></svg>`,
			type: 'iframe',
			url: 'https://bblockswp.com/demo/button-block-customize'
		},
		{
			title: __('Animations', 'button-block'),
			icon: `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' id='lightning-charge-fill'><path d='M11.251.068a.5.5 0 0 1 .227.58L9.677 6.5H13a.5.5 0 0 1 .364.843l-8 8.5a.5.5 0 0 1-.842-.49L6.323 9.5H3a.5.5 0 0 1-.364-.843l8-8.5a.5.5 0 0 1 .615-.09z'/></svg>`,
			type: 'iframe',
			url: 'https://bblockswp.com/demo/button-block-animations'
		},
		{
			title: __('Popup (Pro)', 'button-block'),
			icon: `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512'><path d='M432 64H208c-8.8 0-16 7.2-16 16V96H128V80c0-44.2 35.8-80 80-80H432c44.2 0 80 35.8 80 80V304c0 44.2-35.8 80-80 80H416V320h16c8.8 0 16-7.2 16-16V80c0-8.8-7.2-16-16-16zM0 192c0-35.3 28.7-64 64-64H320c35.3 0 64 28.7 64 64V448c0 35.3-28.7 64-64 64H64c-35.3 0-64-28.7-64-64V192zm64 32c0 17.7 14.3 32 32 32H288c17.7 0 32-14.3 32-32s-14.3-32-32-32H96c-17.7 0-32 14.3-32 32z'/></svg>`,
			type: 'iframe',
			url: 'https://bblockswp.com/demo/button-block-popup'
		}
	]
}

export const pricingInfo = {
	logo, // Optional
	pluginId: 13491,
	planId: 22602,
	licenses: [
		1,
		3,
		null
	],
	button: {
		label: __('Buy Now ➜', 'button-block')
	},
	featured: {
		selected: 3, // choose from licenses item
		text: __('Best Value', 'button-block')
	}
}

// Free and Pro plans for the Pricing and Feature Comparison pages, bundled so those pages request nothing (WordPress.org guidelines 7 and 9)
export const productInfo = {
	id: 13491,
	plans: [
		{
			id: 22584,
			name: 'free',
			title: 'Free',
			description: null,
			features: [
				{ title: 'Icon with Button Text' },
				{ title: 'Download file on Button click' },
				{ title: 'Make Button different sizes (Small, Medium, Large, Full Width)' },
				{ title: 'Make button 3D with just single click' },
				{ title: 'Lots of animation style with duration.' },
				{ title: 'Display tooltip text on button hover' }
			]
		},
		{
			id: 22602,
			name: 'pro',
			title: 'Pro',
			description: null,
			pricing: [
				{ licenses: 1, lifetime: 29.99 },
				{ licenses: 3, lifetime: 79.99 },
				{ licenses: null, lifetime: 199.99 }
			],
			features: [
				{ title: 'Icon with Button Text' },
				{ title: 'Add rel/relation attribute for the link' },
				{ title: 'Add referrer-policy attribute' },
				{ title: 'Download file on Button click' },
				{ title: 'Download file name (experimental)' },
				{ title: 'Open Popup on Button click' },
				{ title: 'Popup Content like Image, Audio, Video, Block Content, Document ' },
				{ title: 'Make Button different sizes (Small, Medium, Large, Full Width)' },
				{ title: 'Make button 3D with just single click' },
				{ title: 'Lots of animation style with duration.' },
				{ title: 'Display tooltip text on button hover' },
				{ title: 'Different Tooltip position' },
				{ title: 'Security Features: Login, Password , Email Required' },
				{ title: 'Email Lead: Collect email leads using Email Security' }
			]
		}
	]
};


export const settingsInfo = {
	ajaxAction: 'btnSaveUninstallOption',
	cleanupItems: [
		__('All shortcode buttons (button-block post type), unless Button Block Pro is still installed', 'button-block'),
		__('Plugin settings', 'button-block')
	]
}

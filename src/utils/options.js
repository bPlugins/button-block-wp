import { __ } from '@wordpress/i18n';

export const actionTypes = [
	{ label: __('Link', 'button-block'), value: 'link' }
];

export const buttonTypes = [
	{ label: __('Flat', 'button-block'), value: 'flat', icon: __('Flat', 'button-block') },
	{ label: __('3D', 'button-block'), value: '3d', icon: __('3D', 'button-block') }
];

export const buttonSizes = [
	{ label: __('Small', 'button-block'), value: 'small' },
	{ label: __('Medium', 'button-block'), value: 'medium' },
	{ label: __('Large', 'button-block'), value: 'large' },
	{ label: __('X Large', 'button-block'), value: 'x-large' },
];

export const animationTypes = [
	{ label: __('None', 'button-block'), value: '' },
	{ label: __('Fade', 'button-block'), value: 'fade' },
	{ label: __('Fade Up', 'button-block'), value: 'fade-up' },
	{ label: __('Fade Down', 'button-block'), value: 'fade-down' },
	{ label: __('Fade Left', 'button-block'), value: 'fade-left' },
	{ label: __('Fade Right', 'button-block'), value: 'fade-right' },
	{ label: __('Flip Up', 'button-block'), value: 'flip-up' },
	{ label: __('Flip Down', 'button-block'), value: 'flip-down' },
	{ label: __('Flip Left', 'button-block'), value: 'flip-left' },
	{ label: __('Flip Right', 'button-block'), value: 'flip-right' },
	{ label: __('Zoom In', 'button-block'), value: 'zoom-in' },
	{ label: __('Zoom In Up', 'button-block'), value: 'zoom-in-up' },
	{ label: __('Zoom In Down', 'button-block'), value: 'zoom-in-down' },
	{ label: __('Zoom In Left', 'button-block'), value: 'zoom-in-left' },
	{ label: __('Zoom In Right', 'button-block'), value: 'zoom-in-right' }
];

export const tabs = [
	{ name: 'general', title: __('General', 'button-block') },
	{ name: 'style', title: __('Style', 'button-block') }
];
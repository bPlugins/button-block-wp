import { registerBlockType } from '@wordpress/blocks';

import { setGoogleFonts } from '../../bpl-tools/utils/googleFonts';

import './editor.scss';
import metadata from './block.json';
import Edit from './Components/Backend/Edit';
import { buttonIcon } from './utils/icons';
import { getGoogleFonts } from './utils/data';

// Google Fonts stay off until an administrator turns on "Load Google Fonts" (Settings page)
setGoogleFonts(getGoogleFonts());

registerBlockType(metadata, {
	icon: buttonIcon,

	edit: Edit,

	save: () => null
});
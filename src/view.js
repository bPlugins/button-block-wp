import { useEffect, useRef } from 'react';
import { createRoot } from 'react-dom';

import { sanitizeHTML } from '../../bpl-tools/utils/common';
import { setGoogleFonts } from '../../bpl-tools/utils/googleFonts';

import './style.scss';
import Button from './Components/Common/Button';
import Style from './Components/Common/Style';
import { getGoogleFonts } from './utils/data';

// Google Fonts stay off until an administrator turns on "Load Google Fonts" (Settings page)
setGoogleFonts(getGoogleFonts());

// render.php prints the settings in a script tag right inside the block. WordPress removes script tags from the HTML of
// authors without unfiltered_html, so only this block can have written it. An attribute can't be trusted, whatever its
// name: any author can type a div with this block's class and their own data-attributes. Such a div is left alone
const getSettings = el => [...el.children].find(child => 'SCRIPT' === child.tagName && child.classList.contains('btnbAttributes'));

let copies = 0;

document.addEventListener('DOMContentLoaded', () => {
	document.querySelectorAll('.wp-block-btn-button').forEach(buttonEl => {
		const settings = getSettings(buttonEl);
		if (!settings) {
			return;
		}

		let attributes;
		try {
			attributes = JSON.parse(settings.textContent);
		} catch {
			return; // Broken data must not stop the other buttons
		}
		settings.remove();

		// The styles go by id, so it has to be a plain one, and the only one on the page
		const id = /^[a-z][\w-]*$/i.test(buttonEl.id) ? buttonEl.id : 'btnButton';
		if (id !== buttonEl.id || 1 < document.querySelectorAll(`[id="${id}"]`).length) {
			buttonEl.id = `${id}-copy${++copies}`;
		}

		createRoot(buttonEl).render(<>
			<Style attributes={attributes} id={buttonEl.id} />

			<RenderButton {...{ attributes }} />
		</>);
	});
});

const RenderButton = ({ attributes }) => {
	const { text, animationType } = attributes;
	const buttonEl = useRef(null);

	useEffect(() => {
		if (animationType) {
			window['AOS']?.init();
		}
	}, []);

	// The <a> carries href, target and download, so the browser handles the click natively
	return <Button attributes={attributes} ref={buttonEl}>
		{text && <span className='btnText' dangerouslySetInnerHTML={{ __html: sanitizeHTML(text) }} />}
	</Button>
}

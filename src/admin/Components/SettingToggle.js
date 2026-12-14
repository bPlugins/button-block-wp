import { useState, useEffect } from 'react';
import { __ } from '@wordpress/i18n';

import useWPAjax from '../../../../bpl-tools/hooks/useWPAjax';

/**
 * A setting card with one on/off toggle on the Settings page, saved through its own AJAX action
 * (PHP checks the nonce and manage_options: BTNB\Options).
 */
const SettingToggle = ({ title, description, value = false, ajaxAction, nonce, onLabel, offLabel, onHint, offHint, onSaved }) => {
	const [enabled, setEnabled] = useState(!!value);
	const [notice, setNotice] = useState('');

	const { data, saveData, isLoading, error } = useWPAjax(ajaxAction, { nonce }, false);

	useEffect(() => {
		if (data) {
			setEnabled(!!data.enabled);
			setNotice(data.message || '');
			onSaved?.(data);
		}
	}, [data]);

	useEffect(() => {
		if (error) setNotice(__('Failed to save setting.', 'button-block'));
	}, [error]);

	const toggle = () => {
		if (isLoading) return;
		setNotice('');
		saveData({ enabled: String(!enabled) });
	};

	return <section className='settingsCard'>
		<header className='settingsCardHead'>
			<div>
				<h2>{title}</h2>
				<p>{description}</p>
			</div>
		</header>

		<footer className='settingsCardFoot'>
			<div className='toggleRow'>
				<label className='settingsToggle'>
					<input type='checkbox' checked={enabled} onChange={toggle} disabled={isLoading} aria-label={title} />
					<span className='toggleSlider' />
				</label>

				<div className='toggleLabel'>
					<strong>{enabled ? onLabel : offLabel}</strong>
					<span>{notice || (enabled ? onHint : offHint)}</span>
				</div>
			</div>

			{isLoading && <span className='settingsSaving'>{__('Saving…', 'button-block')}</span>}
		</footer>
	</section>;
};
export default SettingToggle;

/**
 * "Load Google Fonts". Off by default: until an administrator turns it on, a font chosen in a button's
 * Typography is never requested from Google (readme: External services).
 */
export const GoogleFontsSetting = ({ googleFonts = false, googleFontsNonce = '' }) => <SettingToggle
	title={__('Load Google Fonts', 'button-block')}
	description={__('When this is on, a font chosen in the Typography settings of a button loads from Google Fonts, in the editor and on your site. The browser of each visitor then requests the font from Google, which receives their IP address. When it is off, nothing is requested from Google and the chosen font shows only if your theme or the visitor\'s device has it.', 'button-block')}
	value={googleFonts}
	ajaxAction='btnbSaveGoogleFonts'
	nonce={googleFontsNonce}
	onLabel={__('Google Fonts are ON', 'button-block')}
	offLabel={__('Google Fonts are OFF', 'button-block')}
	onHint={__('Chosen fonts load from Google', 'button-block')}
	offHint={__('Nothing is loaded from Google', 'button-block')}
/>;

/**
 * "Hide Button Block from the admin menu". The dashboard then sits under Tools, so the page reloads at its new address.
 */
export const AdminMenuSetting = ({ hideAdminMenu = false, adminMenuNonce = '' }) => <SettingToggle
	title={__('Hide Button Block from the admin menu', 'button-block')}
	description={__('Removes the Button Block menu from the admin sidebar. This dashboard then moves to Tools > Button Block, and saved shortcode buttons stay as they are.', 'button-block')}
	value={hideAdminMenu}
	ajaxAction='btnbSaveAdminMenu'
	nonce={adminMenuNonce}
	onLabel={__('Menu hidden', 'button-block')}
	offLabel={__('Menu shown', 'button-block')}
	onHint={__('Button Block is under Tools', 'button-block')}
	offHint={__('Button Block has its own menu', 'button-block')}
	onSaved={({ redirect }) => {
		if (!redirect) return;

		const { location } = window;
		const target = new URL(redirect, location.href);

		// Another page (edit.php ⇄ tools.php) loads by itself; the same page with only the #route changed needs a reload for the menu
		if (target.pathname + target.search !== location.pathname + location.search) {
			location.assign(target.href);
		} else {
			location.reload();
		}
	}}
/>;

import { useEffect, useRef } from 'react';
import { __ } from '@wordpress/i18n';
import { withSelect } from '@wordpress/data';
import { RichText, useBlockProps } from '@wordpress/block-editor';

import useIframeAssetSync from '../../../../bpl-tools/hooks/useIframeAssetSync';

import Button from '../Common/Button';
import Style from '../Common/Style';
import Settings from './Settings/Settings';

const Edit = props => {
	const { attributes, setAttributes, currentPostId } = props;
	const { cPostId, text, animationType, animationDuration } = attributes;
	const blockProps = useBlockProps();

	useIframeAssetSync(['btn-button-editor-style-css', 'btn-button-style-css']);

	const buttonEl = useRef(null);

	useEffect(() => {
		if (currentPostId !== cPostId) {
			setAttributes({ cPostId: currentPostId });
		}
	}, []);

	useEffect(() => {
		window['AOS']?.init();
	}, []);

	useEffect(() => {
		const btnClassList = buttonEl.current?.classList;

		if (btnClassList) {
			btnClassList.remove('aos-init');
			btnClassList.remove('aos-animate');

			setTimeout(() => {
				btnClassList.add('aos-init');
				btnClassList.add('aos-animate');
			}, 500);
		}
	}, [animationType, animationDuration]);

	return <>
		<Settings {...{ attributes, setAttributes, currentPostId }} />

		<div {...blockProps} id={blockProps.id}>
			<Style {...{ attributes, id: blockProps.id }} />

			<Button {...{ attributes, ref: buttonEl, isBackend: true }}>
				<RichText className='btnText' tagName='span' value={text} onChange={val => setAttributes({ text: val })} placeholder={__('Button Text', 'button-block')} allowedFormats={['core/bold', 'core/italic', 'core/link']} inlineToolbar />
			</Button>
		</div>
	</>;
};
// The Widgets screen and the Customizer don't load the post editor's store, so there is no post there
export default withSelect((select) => ({
	currentPostId: select('core/editor')?.getCurrentPostId?.() || 0
}))(Edit);
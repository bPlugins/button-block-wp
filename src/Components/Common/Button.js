import { forwardRef } from 'react';
import { btnProps, isAnchor } from '../../utils/config';
import ButtonIcon from './ButtonIcon';

const Button = ({ attributes, isBackend = false, children }, ref) => {
	// A <button> whenever there is no href to hand the browser, an <a> otherwise
	const Tag = isAnchor(attributes, isBackend) ? 'a' : 'button';

	return <>
		<Tag ref={ref} {...btnProps(attributes, isBackend)}>
			{/* Always before the text: the icon position is a Pro setting, so a button saved in Pro with the icon on the right keeps its icon here */}
			<ButtonIcon attributes={attributes} />

			{children}
		</Tag>
	</>
}
export default forwardRef(Button);

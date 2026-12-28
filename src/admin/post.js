import './post.scss';

window.btnbCopyShortcode = id => {
	var input = document.querySelector('#btnbAdminShortcode-' + id + ' input');
	var tooltip = document.querySelector('#btnbAdminShortcode-' + id + ' .tooltip');
	input.select();
	input.setSelectionRange(0, 30);
	document.execCommand('copy');
	tooltip.innerHTML = wp.i18n.__('Copied Successfully!', 'button-block');
	setTimeout(() => {
		tooltip.innerHTML = wp.i18n.__('Copy To Clipboard', 'button-block');
	}, 1500);
}
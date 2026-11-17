import './post.scss';

document.addEventListener('DOMContentLoaded', () => {
	const banner = document.getElementById('btnBFCMBanner');
	if (!banner) {
		return;
	}

	const storageKey = 'bpl_bfcm_2026_dismissed_button-block';
	try {
		if (window.localStorage.getItem(storageKey) === 'true') {
			banner.remove();
			return;
		}
	} catch (e) {
		// localStorage unavailable
	}

	const dismissBtn = document.getElementById('btnBFCMDismissBtn');
	if (dismissBtn) {
		dismissBtn.addEventListener('click', (e) => {
			e.preventDefault();
			banner.style.opacity = '0';
			setTimeout(() => {
				banner.remove();
			}, 250);

			try {
				window.localStorage.setItem(storageKey, 'true');
			} catch (err) {
				// ignore localStorage error
			}

			const nonce = banner.dataset.nonce;
			if (nonce && window.ajaxurl) {
				const formData = new FormData();
				formData.append('action', 'btn_dismiss_bfcm_banner');
				formData.append('nonce', nonce);
				fetch(window.ajaxurl, {
					method: 'POST',
					body: formData,
				}).catch(() => {
					// ignore network error
				});
			}
		});
	}
});

window.copyBPlAdminShortcode = id => {
	var input = document.querySelector('#bPlAdminShortcode-' + id + ' input');
	var tooltip = document.querySelector('#bPlAdminShortcode-' + id + ' .tooltip');
	input.select();
	input.setSelectionRange(0, 30);
	document.execCommand('copy');
	tooltip.innerHTML = wp.i18n.__('Copied Successfully!', 'button-block');
	setTimeout(() => {
		tooltip.innerHTML = wp.i18n.__('Copy To Clipboard', 'button-block');
	}, 1500);
}
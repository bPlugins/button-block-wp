<?php
/**
 * The plugin's AJAX handlers: nonce and capability checks.
 *
 * @package BTNB
 */

/**
 * Calls each wp_ajax_ handler the way admin-ajax.php does.
 */
class AjaxTest extends WP_Ajax_UnitTestCase {

	/**
	 * Runs an AJAX action and returns the decoded JSON response.
	 *
	 * @param string $action Action name.
	 * @return array
	 */
	private function ajax( $action ) {
		$this->_last_response = '';
		try {
			$this->_handleAjax( $action );
		} catch ( WPAjaxDieContinueException $e ) {
			unset( $e );
		}
		return json_decode( $this->_last_response, true );
	}

	/**
	 * "Delete data on uninstall" is a site setting: a subscriber with a valid nonce is refused.
	 */
	public function test_uninstall_option_needs_manage_options() {
		update_option( BTNB_OPTIONS_KEY, [ 'delete_data_on_uninstall' => false ] );

		$this->_setRole( 'subscriber' );
		$_POST['nonce']   = wp_create_nonce( 'btnSaveUninstallOption' );
		$_POST['enabled'] = 'true';
		$response         = $this->ajax( 'btnSaveUninstallOption' );

		$this->assertFalse( $response['success'] );
		$this->assertFalse( BTNB\Options::getOptions()['delete_data_on_uninstall'], 'The option is unchanged' );
	}

	/**
	 * An administrator saves it, with the nonce.
	 */
	public function test_uninstall_option_saved_by_admin() {
		$this->_setRole( 'administrator' );
		$_POST['nonce']   = wp_create_nonce( 'btnSaveUninstallOption' );
		$_POST['enabled'] = 'true';
		$response         = $this->ajax( 'btnSaveUninstallOption' );

		$this->assertTrue( $response['success'] );
		$this->assertTrue( BTNB\Options::getOptions()['delete_data_on_uninstall'] );
	}

	/**
	 * Without its nonce the request dies before anything is saved.
	 */
	public function test_uninstall_option_needs_the_nonce() {
		update_option( BTNB_OPTIONS_KEY, [ 'delete_data_on_uninstall' => false ] );

		$this->_setRole( 'administrator' );
		$_POST['nonce']   = 'wrong';
		$_POST['enabled'] = 'true';
		$this->expectException( WPAjaxDieStopException::class );
		try {
			$this->_handleAjax( 'btnSaveUninstallOption' );
		} finally {
			$this->assertFalse( BTNB\Options::getOptions()['delete_data_on_uninstall'] );
		}
	}

	/**
	 * Dismissing the sale banner needs its nonce, and only ever records the current user.
	 */
	public function test_banner_dismissal_needs_the_nonce() {
		$this->_setRole( 'subscriber' );
		$user = get_current_user_id();

		$_POST['nonce'] = 'wrong';
		try {
			$this->_handleAjax( 'btn_dismiss_bfcm_banner' );
			$this->fail( 'A wrong nonce must stop the request' );
		} catch ( WPAjaxDieStopException $e ) {
			unset( $e );
		}
		$this->assertFalse( BTNBPlugin::isBFCMPromotionDismissed( $user ) );

		$_POST['nonce'] = wp_create_nonce( 'btn_dismiss_bfcm' );
		$response       = $this->ajax( 'btn_dismiss_bfcm_banner' );
		$this->assertTrue( $response['success'] );
		$this->assertTrue( BTNBPlugin::isBFCMPromotionDismissed( $user ) );
		$this->assertFalse( BTNBPlugin::isBFCMPromotionDismissed( self::factory()->user->create() ), 'Other users still see it' );
	}
}

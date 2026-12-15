<?php
/**
 * btnbOptions: defaults, the one-time migration of the old options, and the Settings page saves.
 *
 * @package BTNB
 */

/**
 * Options and their AJAX saves.
 */
class OptionsTest extends WP_Ajax_UnitTestCase {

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
	 * Google Fonts, data deletion and the hidden menu are all off on a new site.
	 */
	public function test_defaults_are_off() {
		delete_option( BTNB\Options::OPTION );

		$options = BTNB\Options::getOptions();
		$this->assertFalse( $options['deleteDataOnUninstall'] );
		$this->assertFalse( $options['googleFonts'] );
		$this->assertFalse( $options['hideAdminMenu'] );
	}

	/**
	 * The options of earlier versions move into btnbOptions once; the old rows stay for a downgrade.
	 */
	public function test_legacy_options_migrate_once() {
		delete_option( BTNB\Options::OPTION );
		update_option( 'btn_options', [ 'delete_data_on_uninstall' => true, 'bfcm_2026_dismissed' => [ 4, '4', 9 ] ] );
		update_option( 'button_block_option', 'true' );

		$options = BTNB\Options::getOptions();

		$this->assertTrue( $options['deleteDataOnUninstall'] );
		$this->assertTrue( $options['hideAdminMenu'] );
		$this->assertFalse( $options['googleFonts'] );
		$this->assertArrayNotHasKey( 'bfcmDismissed', $options, 'The ended sale banner list is not kept' );
		$this->assertSame( 'true', get_option( 'button_block_option' ), 'button_block_option is kept for a downgrade' );

		// Later reads use btnbOptions only, even when an old row changes
		update_option( 'button_block_option', 'false' );
		$this->assertTrue( BTNB\Options::getOptions()['hideAdminMenu'] );
		$this->assertIsArray( get_option( BTNB\Options::OPTION ) );
	}

	/**
	 * updateOptions() keeps only known keys.
	 */
	public function test_update_ignores_unknown_keys() {
		BTNB\Options::updateOptions( [ 'googleFonts' => true, 'notASetting' => 1 ] );

		$this->assertTrue( BTNB\Options::googleFonts() );
		$this->assertArrayNotHasKey( 'notASetting', get_option( BTNB\Options::OPTION ) );
	}

	/**
	 * Each Settings page toggle needs manage_options and its nonce.
	 */
	public function test_toggles_need_manage_options_and_nonce() {
		$toggles = [
			'btnbSaveGoogleFonts'		=> 'googleFonts',
			'btnbSaveAdminMenu'			=> 'hideAdminMenu',
			'btnSaveUninstallOption'	=> 'deleteDataOnUninstall',
		];

		foreach ( $toggles as $action => $key ) {
			update_option( BTNB\Options::OPTION, BTNB\Options::defaults() );

			$this->_setRole( 'editor' );
			$_POST['nonce']   = wp_create_nonce( $action );
			$_POST['enabled'] = 'true';
			$response         = $this->ajax( $action );
			$this->assertFalse( $response['success'], "$action refuses an editor" );
			$this->assertFalse( BTNB\Options::getOptions()[ $key ], "$action left $key off" );

			$this->_setRole( 'administrator' );
			$_POST['nonce']       = 'wrong';
			$this->_last_response = '';
			try {
				$this->_handleAjax( $action );
				$this->fail( "$action needs its nonce" );
			} catch ( WPAjaxDieStopException | WPAjaxDieContinueException $e ) {
				// check_ajax_referer() ends the request with -1
				$this->assertSame( '-1', $e->getMessage(), "$action refuses a wrong nonce" );
			}
			$this->assertFalse( BTNB\Options::getOptions()[ $key ] );

			$_POST['nonce'] = wp_create_nonce( $action );
			$response       = $this->ajax( $action );
			$this->assertTrue( $response['success'], "$action saves for an administrator" );
			$this->assertTrue( BTNB\Options::getOptions()[ $key ] );
		}
	}

	/**
	 * The dashboard follows the admin menu setting.
	 */
	public function test_dashboard_url_follows_menu_setting() {
		BTNB\Options::updateOptions( [ 'hideAdminMenu' => false ] );
		$this->assertStringContainsString( 'edit.php?post_type=button-block&page=button-block#/settings', BTNB\Options::dashboardUrl( 'settings' ) );

		BTNB\Options::updateOptions( [ 'hideAdminMenu' => true ] );
		$this->assertStringContainsString( 'tools.php?page=button-block#/settings', BTNB\Options::dashboardUrl( 'settings' ) );
	}
}

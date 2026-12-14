<?php
/**
 * Plugin Name: Button Block Pro (CI stub)
 * Description: Stands in for the private Pro plugin in tests/ci/coexist.sh. checks.yml copies it to button-block-pro/index.php (Pro's real main file). Like Pro, it defines btnb_fs() when it loads first, which is how the free plugin detects Pro and stays idle; when the free plugin loaded first, it hands over the way Pro does (btnb_fs()->set_basename()).
 * Version: 0.0.0
 *
 * @package BTNB
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( function_exists( 'btnb_fs' ) ) {
	btnb_fs()->set_basename( true, __FILE__ );
} else {
	/**
	 * The Freemius instance Pro defines; only the calls the free plugin makes on it.
	 *
	 * @return object
	 */
	function btnb_fs() {
		static $btnbFs = null;
		if ( null === $btnbFs ) {
			$btnbFs = new class() {
				/**
				 * Freemius: which copy of the plugin is the active one.
				 *
				 * @param bool   $is_premium Whether the caller is the premium copy.
				 * @param string $file       Main file of the caller.
				 */
				public function set_basename( $is_premium, $file ) {}

				/**
				 * No licence in CI.
				 *
				 * @return bool
				 */
				public function can_use_premium_code() {
					return false;
				}
			};
		}
		return $btnbFs;
	}
}

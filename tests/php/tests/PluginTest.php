<?php
/**
 * Plugin bootstrap: constants, version, the plugin-list link and the "Start Now" page defaults.
 *
 * @package BTNB
 */

/**
 * Loads the plugin the way WordPress does and checks what it hooks in.
 */
class PluginTest extends WP_UnitTestCase {

	/**
	 * Reads the Version header of the main file.
	 *
	 * @return string
	 */
	private function headerVersion() {
		return get_file_data( BTNB_DIR_PATH . 'index.php', [ 'Version' => 'Version' ] )['Version'];
	}

	/**
	 * The constants every other file relies on.
	 */
	public function test_constants() {
		$this->assertTrue( defined( 'BTNB_VERSION' ) );
		$this->assertTrue( defined( 'BTNB_DIR_URL' ) );
		$this->assertTrue( defined( 'BTNB_DIR_PATH' ) );
		$this->assertSame( 'btnbOptions', BTNB\Options::OPTION, 'Every setting is in one option' );
		$this->assertFalse( defined( 'BTNB_HAS_PRO' ), 'The free plugin never claims Pro' );
		$this->assertFileExists( BTNB_DIR_PATH . 'build/block.json' );
		$this->assertFileExists( BTNB_DIR_PATH . 'build/render.php' );
		$this->assertTrue( class_exists( 'BTNBPlugin' ) );
	}

	/**
	 * BTNB_VERSION cache-busts the assets: outside WP_DEBUG it is the Version header.
	 * (The test suite runs with WP_DEBUG on, so the literal in the define is read.)
	 */
	public function test_version_constant_matches_header() {
		$main = file_get_contents( BTNB_DIR_PATH . 'index.php' ); // phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents

		$this->assertSame( 1, preg_match( "/define\(\s*'BTNB_VERSION'[^;]*'(\d+\.\d+\.\d+)'\s*\)/", $main, $m ), 'BTNB_VERSION holds a version literal' );
		$this->assertSame( $this->headerVersion(), $m[1] );
		if ( ! WP_DEBUG ) {
			$this->assertSame( $this->headerVersion(), BTNB_VERSION );
		}
	}

	/**
	 * WordPress.org reads the readme, the plugin list reads the header: they must agree.
	 */
	public function test_version_header_matches_readme_stable_tag() {
		$readme = file_get_contents( BTNB_DIR_PATH . 'readme.txt' ); // phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents

		$this->assertSame( 1, preg_match( '/^Stable tag:\s*(\S+)/mi', $readme, $m ) );
		$this->assertSame( $m[1], $this->headerVersion() );
	}

	/**
	 * "Help & Demos" is added to this plugin's row only.
	 */
	public function test_plugin_action_link() {
		$basename = plugin_basename( BTNB_DIR_PATH . 'index.php' );
		$links    = apply_filters( 'plugin_action_links', [], $basename );

		$this->assertArrayHasKey( 'help-and-demos', $links );
		$this->assertStringContainsString( 'page=button-block', $links['help-and-demos'] );
		$this->assertSame( [], apply_filters( 'plugin_action_links', [], 'other/other.php' ), 'Only this plugin gets the link' );
	}

	/**
	 * The dashboard's "Start Now" link pre-fills a new page, but only with its own nonce.
	 */
	public function test_new_page_defaults_need_the_nonce() {
		$page = (object) [ 'post_type' => 'page' ];

		$_GET['title']   = 'Hello';
		$_GET['content'] = '<!-- wp:btn/button /--><script>alert(1)</script>';
		$_GET['nonce']   = 'wrong';
		$this->assertSame( '', apply_filters( 'default_title', '', $page ), 'A wrong nonce leaves the title alone' );
		$this->assertSame( '', apply_filters( 'default_content', '', $page ), 'A wrong nonce leaves the content alone' );

		wp_set_current_user( self::factory()->user->create( [ 'role' => 'editor' ] ) );
		$_GET['nonce'] = wp_create_nonce( 'btnCreatePage' );
		$this->assertSame( 'Hello', apply_filters( 'default_title', '', $page ) );
		$content = apply_filters( 'default_content', '', $page );
		$this->assertStringContainsString( '<!-- wp:btn/button /-->', $content );
		$this->assertStringNotContainsString( '<script', $content, 'The content goes through wp_kses_post' );

		$this->assertSame( '', apply_filters( 'default_title', '', (object) [ 'post_type' => 'post' ] ), 'Pages only' );

		unset( $_GET['title'], $_GET['content'], $_GET['nonce'] );
	}
}

<?php
/**
 * Saved buttons: the button-block post type, the [btn_block] shortcode and "Duplicate".
 *
 * @package BTNB
 */

/**
 * A button saved once is placed anywhere with [btn_block id="…"].
 */
class ShortcodeTest extends WP_UnitTestCase {

	/**
	 * Creates a saved button.
	 *
	 * @param string $status Post status.
	 * @return int
	 */
	private function button( $status = 'publish' ) {
		return self::factory()->post->create(
			[
				'post_type'    => 'button-block',
				'post_status'  => $status,
				'post_content' => '<!-- wp:btn/button {"text":"Saved CI button"} /-->',
			]
		);
	}

	/**
	 * The post type and the shortcode are registered.
	 */
	public function test_post_type_and_shortcode_registered() {
		$this->assertTrue( post_type_exists( 'button-block' ) );
		$this->assertFalse( get_post_type_object( 'button-block' )->public, 'Saved buttons have no public URL' );
		$this->assertTrue( shortcode_exists( 'btn_block' ) );
	}

	/**
	 * A published button renders through render.php; a missing id renders nothing.
	 */
	public function test_shortcode_renders_published_button() {
		$html = do_shortcode( '[btn_block id="' . $this->button() . '"]' );

		$this->assertStringContainsString( 'wp-block-btn-button', $html );
		$this->assertStringContainsString( 'Saved CI button', html_entity_decode( $html, ENT_QUOTES ) );
		$this->assertSame( '', do_shortcode( '[btn_block id="999999"]' ) );
		$this->assertSame( '', do_shortcode( '[btn_block]' ) );
	}

	/**
	 * Drafts and private buttons stay hidden from visitors who cannot edit them.
	 */
	public function test_unpublished_buttons_stay_hidden() {
		$draft   = $this->button( 'draft' );
		$private = $this->button( 'private' );

		wp_set_current_user( 0 );
		$this->assertSame( '', do_shortcode( '[btn_block id="' . $draft . '"]' ) );
		$this->assertSame( '', do_shortcode( '[btn_block id="' . $private . '"]' ) );

		wp_set_current_user( self::factory()->user->create( [ 'role' => 'administrator' ] ) );
		$this->assertStringContainsString( 'wp-block-btn-button', do_shortcode( '[btn_block id="' . $draft . '"]' ) );
	}

	/**
	 * "Duplicate" needs its nonce (tied to the button) and a user who may edit posts.
	 */
	public function test_duplicate_needs_nonce_and_capability() {
		$id = $this->button();

		wp_set_current_user( self::factory()->user->create( [ 'role' => 'subscriber' ] ) );
		$_GET['post']     = (string) $id;
		$_GET['_wpnonce'] = 'wrong';
		try {
			do_action( 'admin_action_btnDuplicatePost' );
			$this->fail( 'A wrong nonce must stop the request' );
		} catch ( WPDieException $e ) {
			$this->assertStringContainsString( 'Invalid request', $e->getMessage() );
		}

		$_GET['_wpnonce'] = wp_create_nonce( 'btnDuplicatePost_' . $id );
		try {
			do_action( 'admin_action_btnDuplicatePost' );
			$this->fail( 'A subscriber must not duplicate posts' );
		} catch ( WPDieException $e ) {
			$this->assertStringContainsString( 'Permission denied', $e->getMessage() );
		}

		$this->assertCount( 1, get_posts( [ 'post_type' => 'button-block', 'post_status' => 'any', 'fields' => 'ids' ] ), 'Nothing was copied' );
		unset( $_GET['post'], $_GET['_wpnonce'] );
	}

	/**
	 * The shortcode shows only a saved button's Button block: never another post type's content,
	 * and never another block saved before the button.
	 */
	public function test_shortcode_renders_only_the_button_block() {
		$post = self::factory()->post->create( [ 'post_content' => '<!-- wp:paragraph --><p>CI-OTHER-POST</p><!-- /wp:paragraph -->', 'post_status' => 'publish' ] );
		$this->assertSame( '', do_shortcode( '[btn_block id="' . $post . '"]' ), 'A post of another type renders nothing' );

		$button = self::factory()->post->create( [
			'post_type'		=> 'button-block',
			'post_status'	=> 'publish',
			'post_content'	=> "<!-- wp:paragraph --><p>CI-EXTRA-BLOCK</p><!-- /wp:paragraph -->\n<!-- wp:btn/button {\"text\":\"CI second block\"} /-->",
		] );
		$html = do_shortcode( '[btn_block id="' . $button . '"]' );
		$this->assertStringContainsString( 'CI second block', html_entity_decode( $html, ENT_QUOTES ) );
		$this->assertStringNotContainsString( 'CI-EXTRA-BLOCK', $html );
	}
}

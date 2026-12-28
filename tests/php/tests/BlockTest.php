<?php
/**
 * The btn/button block: registration and the server-rendered wrapper.
 *
 * @package BTNB
 */

/**
 * The button is drawn by the front-end script; the server prints the wrapper and the attributes
 * the script reads. Those attributes come from the block comment, where KSES never looks, so
 * BTNB\Functions::sanitizeAttributes() cleans them first. That output is pinned here.
 */
class BlockTest extends WP_UnitTestCase {

	/**
	 * Renders one button block and returns its HTML.
	 *
	 * @param array $attrs Block attributes.
	 * @return string
	 */
	private function render( $attrs = [] ) {
		// An empty array would serialise as "[]", which is not valid block markup.
		$json = $attrs ? serialize_block_attributes( $attrs ) . ' ' : '';

		return do_blocks( '<!-- wp:btn/button ' . $json . '/-->' );
	}

	/**
	 * The settings render.php prints in a JSON script tag (class "btnbAttributes") inside the block.
	 *
	 * @param string $html HTML.
	 * @return string The JSON as printed.
	 */
	private function settingsJson( $html ) {
		$found = preg_match_all( '#<script\b[^>]*\bclass="btnbAttributes"[^>]*>(.*?)</script>#s', $html, $m );
		$this->assertSame( 1, $found, 'The settings script is printed once' );
		$this->assertStringContainsString( 'type="application/json"', $m[0][0] );
		return $m[1][0];
	}

	/**
	 * Reads the settings JSON.
	 *
	 * @param string $html HTML.
	 * @return array
	 */
	private function dataAttributes( $html ) {
		$attributes = json_decode( $this->settingsJson( $html ), true );
		$this->assertIsArray( $attributes, 'The settings are valid JSON' );
		return $attributes;
	}

	/**
	 * One dynamic block, rendered by render.php, with the attributes from block.json.
	 */
	public function test_block_is_registered() {
		$json  = json_decode( file_get_contents( BTNB_DIR_PATH . 'build/block.json' ), true ); // phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents
		$block = WP_Block_Type_Registry::get_instance()->get_registered( $json['name'] );

		$this->assertSame( 'btn/button', $json['name'] );
		$this->assertInstanceOf( WP_Block_Type::class, $block );
		$this->assertTrue( $block->is_dynamic(), 'btn/button renders through render.php' );
		foreach ( [ 'text', 'url', 'icon', 'popup', 'securityPassword' ] as $attr ) {
			$this->assertArrayHasKey( $attr, $block->attributes, $attr );
		}
	}

	/**
	 * Default attributes: the wrapper, a unique id and the defaults the script reads.
	 */
	public function test_renders_wrapper_with_default_attributes() {
		$html = $this->render();

		$this->assertStringContainsString( 'wp-block-btn-button', $html );
		$this->assertMatchesRegularExpression( "/id='btnButton-\d+'/", $html );

		$attributes = $this->dataAttributes( $html );
		$this->assertSame( 'Button', $attributes['text'] );
		$this->assertSame( 'link', $attributes['actionType'] );
		$this->assertSame( '', $attributes['url'] );
	}

	/**
	 * Two buttons on one page never share an id.
	 */
	public function test_ids_are_unique() {
		preg_match_all( "/id='(btnButton-\d+)'/", $this->render() . $this->render(), $m );

		$this->assertCount( 2, $m[1] );
		$this->assertNotSame( $m[1][0], $m[1][1] );
	}

	/**
	 * The protection password is checked on the server; it never reaches the page.
	 */
	public function test_password_is_never_printed() {
		$html = $this->render( [ 'security' => 'password', 'securityPassword' => 'S3cret-CI-pass' ] );

		$this->assertStringNotContainsString( 'S3cret-CI-pass', $html );
		$this->assertArrayNotHasKey( 'securityPassword', $this->dataAttributes( $html ) );
	}

	/**
	 * A Contributor can save any attribute value. Nothing in the JSON can close the script tag or
	 * open a tag, javascript: links are dropped, and markup in the text and icon is cleaned.
	 */
	public function test_attributes_are_sanitized_and_escaped() {
		$html = $this->render(
			[
				'text'    => '"><script>alert(1)</script><b>Go</b>',
				'tooltip' => "'><img src=x onerror=alert(2)>",
				'url'     => 'javascript:alert(3)',
				'addID'   => '"><script>alert(4)</script>',
				'icon'    => [ 'svg' => '<svg viewBox="0 0 1 1" onload="alert(5)"><script>alert(6)</script><path d="M0 0"/></svg>' ],
				'upIcon'  => [ 'url' => 'javascript:alert(7)' ],
				'colors'  => [ 'color' => 'red;}</style><script>alert(8)</script>' ],
			]
		);

		// The settings script is the only script tag, and its JSON holds no "<" that could close it or open a tag
		$this->assertSame( 1, substr_count( $html, '<script' ), 'Only the settings script tag' );
		$this->assertStringNotContainsString( '<', $this->settingsJson( $html ) );
		$this->assertStringNotContainsString( '<img', $html );
		$this->assertStringNotContainsString( 'javascript:', $html );

		$attributes = $this->dataAttributes( $html );
		$this->assertStringNotContainsString( '<script', $attributes['text'] );
		$this->assertStringContainsString( '<b>Go</b>', $attributes['text'], 'Bold text stays' );
		$this->assertStringNotContainsString( '<img', $attributes['tooltip'] );
		$this->assertSame( '', $attributes['url'] );
		$this->assertSame( '', $attributes['upIcon']['url'] );
		$this->assertStringNotContainsString( '<', $attributes['addID'] );
		$this->assertStringNotContainsString( 'onload', $attributes['icon']['svg'] );
		$this->assertStringNotContainsString( 'script', $attributes['icon']['svg'] );
		$this->assertStringContainsString( '<path', $attributes['icon']['svg'], 'The harmless part of the SVG stays' );
		$this->assertStringNotContainsString( '<', $attributes['colors']['color'] );
		$this->assertStringNotContainsString( '}', $attributes['colors']['color'] );
	}

	/**
	 * An icon that is not SVG markup (entity-encoded HTML, an <img>) is dropped, and attributes the
	 * block does not register never reach the page.
	 */
	public function test_non_svg_icon_and_unknown_attributes_are_dropped() {
		$html = $this->render(
			[
				'icon'      => [ 'svg' => '<img src=x onerror=alert(1)>' ],
				'notOurKey' => 'ci-unknown-value',
			]
		);

		$attributes = $this->dataAttributes( $html );
		$this->assertSame( '', $attributes['icon']['svg'] );
		$this->assertArrayNotHasKey( 'notOurKey', $attributes );
		$this->assertStringNotContainsString( 'ci-unknown-value', $html );
	}

	/**
	 * A content popup renders its blocks; for an author without unfiltered_html the result goes
	 * through KSES. Other popup types only ever hold a URL.
	 */
	public function test_popup_content_is_filtered_for_contributors() {
		$contributor = self::factory()->user->create( [ 'role' => 'contributor' ] );
		$postId      = self::factory()->post->create( [ 'post_author' => $contributor ] );

		$popup = BTNB\Functions::sanitizePopup(
			[
				'type'    => 'content',
				'content' => '<!-- wp:paragraph --><p>Hi</p><!-- /wp:paragraph --><script>alert(1)</script>',
			],
			$postId
		);
		$this->assertStringContainsString( '>Hi</p>', $popup['content'], 'The paragraph block is rendered' );
		$this->assertStringNotContainsString( '<script', $popup['content'] );

		$popup = BTNB\Functions::sanitizePopup( [ 'type' => 'iframe', 'content' => 'javascript:alert(1)' ], $postId );
		$this->assertSame( '', $popup['content'] );

		$popup = BTNB\Functions::sanitizePopup( [ 'type' => 'evil' ], $postId );
		$this->assertSame( 'image', $popup['type'], 'Unknown popup types fall back to image' );
	}
}

<?php declare(strict_types=1);
namespace DoubleYoupi\Modules\MediaLibrary;

use DoubleYoupi\Core\ModuleRegistry;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * SchemeAccent — the library takes the colour of the user's admin colour scheme.
 *
 * Without Refined Admin Dashboard, the library has no accent setting: its
 * stylesheets carry the Double Youpï violet. A user who picked a colour
 * scheme in their profile (Blue, Coffee, Midnight…) gets the library in that
 * scheme's colour instead, the one WordPress itself gives the block editor
 * (`--wp-admin-theme-color`, base-styles/admin-schemes.css). With the default
 * scheme, the violet stays. With Refined Admin Dashboard, its own accent wins
 * (`Admin\Brand`) and nothing is printed here. No setting.
 *
 * The tokens are the contract `Admin\Brand` already fills: `--dy-accent*`
 * everywhere, `--accent*` on the library page and its media windows,
 * `--dya-accent*` on the Double Youpï pages and the feedback tab. Selectors
 * are one class deeper than the stylesheets' own declarations.
 */
final class SchemeAccent {

	/**
	 * WordPress's colour per core scheme (`--wp-admin-theme-color`).
	 * A scheme added by another plugin is not listed: the violet stays.
	 */
	private const SCHEMES = [
		'light'     => '#007cba',
		'modern'    => '#3858e9',
		'blue'      => '#437aa8',
		'coffee'    => '#916745',
		'ectoplasm' => '#646c3e',
		'midnight'  => '#cf4339',
		'ocean'     => '#567958',
		'sunrise'   => '#ad631e',
	];

	public function boot(): void {
		add_action( 'admin_head', [ $this, 'print_tokens' ], 99 );
	}

	/**
	 * The accent for a scheme, or '' to keep the violet.
	 *
	 * "Fresh" was the default until WordPress 7, and the profile form saves
	 * the scheme on every save: on an older site, "fresh" rarely means a
	 * choice. "Modern" is the default from WordPress 7 on, and a real choice
	 * before it.
	 */
	public static function accent_for( string $scheme, string $wp_version ): string {
		if ( '' === $scheme || 'fresh' === $scheme ) {
			return '';
		}
		if ( 'modern' === $scheme && version_compare( $wp_version, '7.0-alpha', '>=' ) ) {
			return '';
		}
		return self::SCHEMES[ $scheme ] ?? '';
	}

	public function print_tokens(): void {
		if ( ModuleRegistry::has( 'admin' ) ) {
			return;
		}
		$accent = self::accent_for( (string) get_user_option( 'admin_color' ), (string) get_bloginfo( 'version' ) );
		if ( '' === $accent ) {
			return;
		}

		wp_register_style( 'doubleyoupi-ml-scheme-accent', false, [], DOUBLEYOUPI_VERSION );
		wp_add_inline_style( 'doubleyoupi-ml-scheme-accent', self::css( $accent ) );
		wp_print_styles( 'doubleyoupi-ml-scheme-accent' );
	}

	/** CSS for one accent (a value of SCHEMES, never user input). */
	public static function css( string $accent ): string {
		$hex = sanitize_hex_color( $accent );
		if ( ! $hex ) {
			return '';
		}
		$rgb   = implode( ',', array_map( 'hexdec', str_split( ltrim( $hex, '#' ), 2 ) ) );
		$hover = sprintf( 'color-mix(in srgb,%s 86%%,#fff)', $hex );

		$css  = sprintf(
			'body.dy-media-library,body.dy-media-library.dy-shell{--dy-accent:%1$s;--dy-accent-rgb:%2$s;--dy-accent-hover:%3$s;'
			. '--dya-accent:%1$s;--dya-accent-rgb:%2$s;--dya-accent-soft:rgba(%2$s,.16);'
			. '--dya-accent-text:oklch(from %1$s max(l,.72) min(c,.15) h);}',
			$hex,
			$rgb,
			$hover
		);
		$css .= sprintf(
			'body.dy-media-library.dy-ml-light,body.dy-media-library.dy-shell.dy-ml-light{--dya-accent-soft:rgba(%2$s,.08);'
			. '--dya-accent-text:oklch(from %1$s min(l,.5) c h);}',
			$hex,
			$rgb
		);
		$css .= sprintf(
			'body.dy-media-library.upload-php,body.dy-media-library .media-modal.dy-ml-modal{--accent:%1$s;--accent-rgb:%2$s;}',
			$hex,
			$rgb
		);
		return $css;
	}
}

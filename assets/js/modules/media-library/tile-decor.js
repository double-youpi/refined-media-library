/* global wp, jQuery, doubleyoupiMediaFolders */
/*
 * Media tiles (RML 0.3.29): what a tile shows beyond WordPress's template.
 *
 * - A file without a preview (ZIP, CSV, MP3 without a cover…) becomes a solid
 *   block tinted by its type: the extension large, its nature small, a faint
 *   pictogram, the name at the bottom. Before, a small grey icon floated on a
 *   transparency checkerboard under the photos' dark veil.
 * - A file with a preview (a PDF's first page, an audio cover, both made by
 *   WordPress) keeps it and gets its extension as a label.
 * - In the subfolders view, a tile from a subfolder names its folder.
 * - The veil under the title follows what is really behind it: light veil and
 *   dark title over a light area, dark veil and light title over a dark one.
 *   Measured on the thumbnail already loaded, reduced to 24 × 6 pixels; the
 *   part of the title zone the image does not cover counts as the tile's own
 *   ground (a wide image sits centred on the checkerboard).
 *
 * Patches the prototype's render, like duplicate-badge.js, so every grid and
 * media window inherits it. The styles are scoped to the Media screen and our
 * own media windows: elsewhere, the added nodes stay hidden.
 */
( function ( $ ) {
	'use strict';

	if ( ! window.wp || ! wp.media || ! wp.media.view || ! wp.media.view.Attachment ) {
		return;
	}

	var cfg  = window.doubleyoupiMediaFolders || {};
	var i18n = cfg.i18n || {};

	var ICONS = {
		doc: '<path d="M6 2h8l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z"/><path d="M14 2v5h5M8 12h8M8 16h8M8 8h3"/>',
		sheet: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/>',
		slides: '<rect x="2" y="4" width="20" height="14" rx="2"/><path d="M12 18v3M8 21h8M7 13l3-3 3 2 4-4"/>',
		zip: '<path d="M21 8v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8"/><rect x="2" y="3" width="20" height="5" rx="1"/><path d="M10 12h4"/>',
		audio: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
		video: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m10 9 5 3-5 3Z"/>'
	};

	var EXT_KIND = {
		pdf: 'pdf',
		doc: 'doc', docx: 'doc', odt: 'doc', rtf: 'doc', pages: 'doc',
		xls: 'sheet', xlsx: 'sheet', ods: 'sheet', csv: 'sheet', numbers: 'sheet',
		ppt: 'slides', pptx: 'slides', odp: 'slides', key: 'slides',
		txt: 'text', md: 'text', json: 'text', xml: 'text',
		zip: 'archive', rar: 'archive', '7z': 'archive', tar: 'archive', gz: 'archive'
	};

	// colour, label key, pictogram
	var KINDS = {
		pdf:     [ '#e5484d', 'kindPdf', 'doc' ],
		doc:     [ '#3e63dd', 'kindDoc', 'doc' ],
		sheet:   [ '#30a46c', 'kindSheet', 'sheet' ],
		slides:  [ '#f76b15', 'kindSlides', 'slides' ],
		text:    [ '#3e63dd', 'kindText', 'doc' ],
		archive: [ '#f5a524', 'kindArchive', 'zip' ],
		audio:   [ '#8e4ec6', 'kindAudio', 'audio' ],
		video:   [ '#0091ff', 'kindVideo', 'video' ],
		file:    [ '#8a8b92', 'kindFile', 'doc' ]
	};

	function kindOf( model ) {
		var type = model.get( 'type' );
		if ( 'audio' === type ) { return 'audio'; }
		if ( 'video' === type ) { return 'video'; }
		return EXT_KIND[ extOf( model ) ] || 'file';
	}

	function extOf( model ) {
		var name = String( model.get( 'filename' ) || model.get( 'url' ) || '' ).split( '?' )[ 0 ];
		var dot  = name.lastIndexOf( '.' );
		return dot > -1 ? name.slice( dot + 1 ).toLowerCase() : '';
	}

	function themeKey() {
		var b = document.body.classList;
		return b.contains( 'dy-ml-light' ) || b.contains( 'dy-theme-light' ) ? 'light' : 'dark';
	}

	// ── The veil under the title ────────────────────────────────────────────
	var veilCache = {};

	function rgb( s ) {
		var m = String( s ).match( /[\d.]+/g ) || [ 0, 0, 0 ];
		return [ +m[ 0 ], +m[ 1 ], +m[ 2 ] ];
	}
	function lum( c ) {
		return ( 0.2126 * c[ 0 ] + 0.7152 * c[ 1 ] + 0.0722 * c[ 2 ] ) / 255;
	}

	// The tile's own ground: its colour and, if any, the checkerboard's.
	function groundOf( thumb ) {
		var cs   = getComputedStyle( thumb );
		var cols = [ rgb( cs.backgroundColor ) ];
		( cs.backgroundImage.match( /rgba?\([^)]*\)/g ) || [] ).forEach( function ( c ) { cols.push( rgb( c ) ); } );
		cols = cols.filter( function ( c ) { return c[ 0 ] + c[ 1 ] + c[ 2 ] > 0; } );
		if ( ! cols.length ) { return [ 0, 0, 0 ]; }
		return [ 0, 1, 2 ].map( function ( k ) {
			return cols.reduce( function ( t, c ) { return t + c[ k ]; }, 0 ) / cols.length;
		} );
	}

	function measureVeil( view, img, caption ) {
		var li    = view.el;
		var key   = view.model.id + '|' + img.currentSrc + '|' + themeKey();
		if ( veilCache[ key ] ) { return applyVeil( li, veilCache[ key ] ); }
		var thumb = li.querySelector( '.thumbnail' );
		var pr    = li.querySelector( '.attachment-preview' ).getBoundingClientRect();
		var ir    = img.getBoundingClientRect();
		if ( ! pr.height || ! ir.height || ! img.naturalHeight ) { return false; }

		var capH   = caption ? caption.getBoundingClientRect().height : ( parseFloat( getComputedStyle( li, '::after' ).height ) || 40 );
		var top    = Math.max( pr.bottom - capH, ir.top );
		var bottom = Math.min( pr.bottom, ir.bottom );
		var share  = Math.max( 0, bottom - top ) / capH;
		var ground = groundOf( thumb );
		var imgL   = 0;

		if ( share > 0 ) {
			var c = document.createElement( 'canvas' );
			c.width  = 24;
			c.height = 6;
			var x  = c.getContext( '2d' );
			var sy = ( top - ir.top ) / ir.height * img.naturalHeight;
			var sh = Math.max( 1, ( bottom - top ) / ir.height * img.naturalHeight );
			var d;
			try {
				x.drawImage( img, 0, sy, img.naturalWidth, sh, 0, 0, 24, 6 );
				d = x.getImageData( 0, 0, 24, 6 ).data;
			} catch ( e ) {
				return true; // served from another domain: the theme's veil stays
			}
			var t = 0;
			for ( var i = 0; i < d.length; i += 4 ) {
				var a = d[ i + 3 ] / 255;
				t += lum( [ 0, 1, 2 ].map( function ( k ) { return d[ i + k ] * a + ground[ k ] * ( 1 - a ); } ) );
			}
			imgL = t / ( d.length / 4 );
		}

		var tone = ( share * imgL + ( 1 - share ) * lum( ground ) ) > 0.55 ? 'light' : 'dark';
		veilCache[ key ] = tone;
		return applyVeil( li, tone );
	}

	function applyVeil( li, tone ) {
		li.classList.toggle( 'dy-veil-light', 'light' === tone );
		li.classList.toggle( 'dy-veil-dark', 'dark' === tone );
		return true;
	}

	// The tile is drawn before it is in the page: measure once it has a size.
	function whenLaidOut( view, img, caption, tries ) {
		tries = tries || 0;
		if ( tries > 40 ) { return; } // a tile that never shows: nothing to measure
		window.requestAnimationFrame( function () {
			if ( ! img.complete || ! img.naturalWidth || ! measureVeil( view, img, caption ) ) {
				window.setTimeout( function () { whenLaidOut( view, img, caption, tries + 1 ); }, tries < 5 ? 60 : 250 );
			}
		} );
	}

	// ── Render ──────────────────────────────────────────────────────────────
	var proto          = wp.media.view.Attachment.prototype;
	var originalRender = proto.render;

	proto.render = function () {
		var result = originalRender.apply( this, arguments );
		if ( ! this.model ) { return result; }

		var model   = this.model;
		var $el     = this.$el;
		var isImage = 'image' === model.get( 'type' );
		var $thumb  = this.$( '.thumbnail' );

		$el.removeClass( 'dy-tile-file dy-tile-preview dy-veil-light dy-veil-dark' );
		this.$( '.dy-file, .dy-tile-ext, .dy-from' ).remove();

		if ( ! isImage && $thumb.length ) {
			var kind    = KINDS[ kindOf( model ) ];
			var ext     = extOf( model );
			var preview = this.$( '.thumbnail img' ).not( '.icon' );
			$el[ 0 ].style.setProperty( '--dyf', kind[ 0 ] );

			if ( preview.length ) {
				$el.addClass( 'dy-tile-preview' );
				if ( ext ) {
					$thumb.append( $( '<span class="dy-tile-ext"></span>' ).text( ext.toUpperCase() ) );
				}
			} else {
				$el.addClass( 'dy-tile-file' );
				var $block = $( '<div class="dy-file" aria-hidden="true"></div>' );
				$block.append( '<svg class="dy-file__pic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">' + ICONS[ kind[ 2 ] ] + '</svg>' );
				$block.append( $( '<span class="dy-file__kind"></span>' ).text( i18n[ kind[ 1 ] ] || '' ) );
				$block.append( $( '<span class="dy-file__ext"></span>' ).text( ext ? ext.toUpperCase() : '' ) );
				$thumb.prepend( $block );
			}
		}

		// Subfolders view: name the folder a tile comes from.
		var state  = window.doubleyoupiMediaState || {};
		var folder = +model.get( 'doubleyoupi_folder' ) || 0;
		if ( state.deepView && state.currentFolder > 0 && folder && folder !== state.currentFolder ) {
			var f = ( state.folders || [] ).filter( function ( x ) { return x.id === folder; } )[ 0 ];
			if ( f ) {
				this.$( '.attachment-preview' ).append(
					$( '<span class="dy-from"></span>' )
						.append( '<svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6Z"/></svg>' )
						.append( document.createTextNode( f.name ) )
				);
			}
		}

		// The veil, for images and files with a preview.
		var img = isImage ? this.$( '.thumbnail img' )[ 0 ] : this.$( '.thumbnail img' ).not( '.icon' )[ 0 ];
		if ( img ) {
			var caption = isImage ? null : this.$( '.filename' )[ 0 ];
			if ( img.complete ) {
				whenLaidOut( this, img, caption );
			} else {
				var view = this;
				img.addEventListener( 'load', function () { whenLaidOut( view, img, caption ); }, { once: true } );
			}
		}

		return result;
	};
}( jQuery ) );

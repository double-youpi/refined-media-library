=== Double Youpï Refined Media Library - Media Folders, Collections & WebP ===
Contributors: doubleyoupi
Tags: media library organizer, media folders, folders, media library, webp
Requires at least: 6.5
Tested up to: 7.2
Requires PHP: 8.1
Stable tag: 0.3.29
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

A media library organizer for WordPress: media folders by drag and drop, collections, duplicate and unused file cleanup, WebP/AVIF on upload.

== Description ==

Double Youpï Refined Media Library (RML) is a free WordPress plugin that adds folders and collections to the media library. It is also included in [Double Youpï Refined Admin Dashboard](https://wordpress.org/plugins/doubleyoupi-refined-admin-dashboard/), so install one, not both.

The WordPress media library hasn't really changed in years. A few hundred uploads in, you spend more time scrolling than working. Refined Media Library turns it into an actual asset manager, without adding a single per-image setting for you to babysit.

https://www.youtube.com/watch?v=zslcgfwP7hQ

**Folders that actually feel like folders**

* **Real nested folders**: create subfolders, drag a folder into another to re-parent it, or drop it between two to reorder, with live drop indicators so there's no guesswork.
* **Right-click any folder** (or the ⋯ button) for new subfolder, rename, move and delete, in clean designed dialogs rather than the browser's grey pop-ups.
* **Collections** that ignore folder boundaries, so the same image can sit in several at once.
* **Drag media straight onto a folder or collection**, from the grid or the list, and upload right into the folder you're looking at.
* Works **on top of the native media library**, so it behaves the same whether you build with Bricks, Elementor, Gutenberg or Divi.

**A real detail panel**

Click any file and a panel slides in from the right, no more full-screen modal. Edit the **alt text and title**, move it to a folder, drop it into collections, **copy its URL**, and see **exactly which posts and pages use it** (WooCommerce galleries included). The **preview is resizable**: it scales proportionally as you widen the panel, and you can drag the handle beneath it to set its height. Click the image to **open it full screen in a lightbox** and step through the whole library with the arrow keys.

**Less clutter, automatically**

* **Automatic alt text and titles**, filled in from the filename on upload, but only when you left them blank. It runs on your server and talks to nobody.
* **Duplicate detection**: re-upload the same file and it gets flagged, with a link to the original.
* An **unused-media scanner** that finds files no post actually references (featured images, content, custom fields, WooCommerce galleries) and lets you bulk-delete them behind a deliberate double confirmation. It errs on the side of caution: if it can't be sure, it leaves the file alone.

**WebP and AVIF on upload**

Convert images to **WebP and/or AVIF** the moment they land, after a quick check that your server can actually do it. Quality is one slider, not a wizard. If another plugin already owns image conversion, Refined Media Library steps aside.

**Switching from another plugin?**

**One-click import** from FileBird, Real Media Library, HappyFiles, Folders (Premio) and Enhanced Media Library. It reads their data directly, even if the plugin is already deactivated, never touches it, and the import is **reversible**. Preview first, undo anytime.

**No per-image settings**

That's the whole point. A few toggles in one place, sensible defaults everywhere else.

**For teams and client sites**

* Editors and administrators manage folders and collections; anyone who can upload files their media.
* Keep the settings to yourself, and hide the Feedback button and the review link in one click.
* Folders, collections and WebP/AVIF copies are available to headless fronts through WPGraphQL and the REST API.

**Free, and built to stay that way**

No locked features, no "upgrade to unlock folders", no nag screens. It's not a trial or a lite version: the whole plugin, **free for good and actively maintained**.

**The whole admin, redrawn the same way**

This media library is also part of [Double Youpï Refined Admin Dashboard](https://wordpress.org/plugins/doubleyoupi-refined-admin-dashboard/), which redraws the rest of the WordPress admin in the same style: navigation, lists, editor, notices and dashboard, in dark or light. It is free too. If you install it, this plugin steps aside and the dashboard keeps your folders and collections. If you use it, you don't need this plugin as well.

**Learn more**

Documentation and news: [doubleyoupi.com/plugins/refined-media-library](https://doubleyoupi.com/plugins/refined-media-library).

**Contributing**

The code of every release is on GitHub: [github.com/double-youpi/refined-media-library](https://github.com/double-youpi/refined-media-library). Found a bug? Open an issue there. Questions and help requests stay on the support forum here.

== Installation ==

1. Install it from the Plugins screen, or upload it to `/wp-content/plugins/doubleyoupi-refined-media-library` by hand if that's your thing.
2. Activate it.
3. Open Double Youpï Refined Media Library > Settings and switch on what you want. There isn't much to switch on, which is rather the point.

== Frequently Asked Questions ==

= How do I organize the WordPress media library into folders? =

Create a folder in the media library sidebar, then drag files onto it to file them. Folders can be nested as deep as you like, and you reorganize them by dragging one into another or between two others. A file can also belong to one or more collections, which work across folders, so the same image can live in several places at once.

= How do I convert images to WebP or AVIF on upload in WordPress? =

Enable conversion in the settings and every image you upload is converted to WebP and/or AVIF automatically, after a quick check that your server (Imagick or GD) supports it. Quality is a single slider. If another plugin already handles image conversion, Refined Media Library detects it and steps aside.

= How do I find and delete unused images in WordPress? =

Run the unused-media scanner. It lists files that no post, page, featured image, custom field or WooCommerce gallery references, and lets you delete them in bulk behind a deliberate double confirmation. When it cannot be sure a file is unused, it leaves it alone.

= Does it create real folders, or just categories and filters? =

Real folders. You manage them with drag-and-drop and a right-click menu, and they nest as deep as you need. Under the hood they are standard WordPress taxonomies, so nothing is moved on disk and your files stay portable. Disable the plugin and you simply fall back to the stock library, with nothing lost.

= Can I import my folders from FileBird, Real Media Library or HappyFiles? =

Yes. One-click import is supported for FileBird, Real Media Library, HappyFiles, Folders (Premio) and Enhanced Media Library. It reads the source directly (even if that plugin is deactivated), never modifies it, and the whole import can be undone.

= Will it work with my page builder? =

Yes. It improves the native media library rather than replacing it, so Bricks, Elementor, Gutenberg, Divi and everything else all see the same thing.

= Does it send my images anywhere? =

No. Alt text is built from the filename, right there on your server. Conversion uses Imagick or GD, also local. Nothing about your media leaves your site.

= What is the catch with "free"? =

There isn't one. This is the standalone version, no strings attached. If it saves you an afternoon and you feel like it, there's a coffee button somewhere. Entirely optional.

= Is the code open source? =

Yes. It is released under the GPL (version 2 or later), and the code of every release is published on GitHub: [github.com/double-youpi/refined-media-library](https://github.com/double-youpi/refined-media-library). Bug reports are welcome there as issues; for help, use the support forum here.

== External services ==

This plugin sends a report to doubleyoupi.com when you use the "Send feedback" tab, and only then. Nothing is sent while you simply use the media library, and nothing is sent in the background.

**When it happens.** Only when you open the feedback tab, write a message and tick the consent box. The dialog shows you the exact report before you send it, and you can read every field.

**What is sent.** Your message and, if you attached one, your screenshot. The title and address of the admin screen you were on, with any token removed. The plugin or theme the screen belongs to. Version numbers for WordPress, PHP, your theme and this plugin. Your browser's user agent string and window size. A site identifier that is a truncated one-way hash of your site address, so reports from one install can be grouped without knowing which site it is. If, and only if, you ask for a reply, your email address and your site address.

**What is never sent.** No posts, pages, media files, users, passwords or database content. Nothing from your site's contents, ever.

Reports are kept for 24 months, then deleted, screenshot included. You can ask for access, correction or deletion at any time.

Service provider: Double Youpï, https://doubleyoupi.com
Terms of use: https://doubleyoupi.com/terms
Privacy policy: https://doubleyoupi.com/privacy

== Screenshots ==

1. Nested folders and collections, in a panel that slots right into the native media library.
2. Drag folders to reorganise: re-parent or reorder, with live drop indicators.
3. Right-click (or the ⋯ button) for folder actions: new subfolder, rename, move, delete.
4. Drag media straight onto a folder or collection to file it.
5. A Finder-style detail panel: edit metadata, pick a folder from the tree, and see where the file is used.
6. Search and filter the library by type, name, folder or collection.
7. The unused-media scanner finds files no post references, with a safe bulk delete.
8. One-click import from FileBird, Real Media Library, HappyFiles, Folders and Enhanced Media Library.

== Changelog ==

= 0.3.29 =
* New: a parent folder can show the media of all its subfolders. Switch it on with the layers button beside "+" in the folder panel; the choice is kept for you. Counts then include the subfolders, each tile names the folder it comes from, and the row of subfolders says how many are included.
* New: files without a preview (ZIP, CSV, text, audio without a cover...) are shown as a solid block in their type's colour: the extension, its kind and a faint pictogram. Files WordPress gives a preview to (a PDF's first page, an audio cover) keep it, with their extension as a label.
* Change: the veil under a tile's title follows what is behind it: light with a dark title over a light area, dark with a light title over a dark one, in both themes.
* Fix: hovering a tile on the edge of the grid no longer cuts its outline and shadow.
* Fix: the search field keeps room for its placeholder in narrow windows (it read "Rechercher des mé" in French).

= 0.3.28 =
* New: a folder you move is shown where it landed: its parent opens, it lights up for a moment, and a message says where it went, with an Undo button. The same goes for "Move to...".
* New: a folder that holds subfolders lists them above the grid, one click away. A parent whose files all sit in subfolders no longer looks empty.
* Fix: dropping a folder on "Show all media" no longer leaves WordPress's "Drop files to upload" window over the whole screen.
* Fix: a move or a rename can no longer put two folders of the same name side by side (creating one already refused it), and the message says why, in your language.
* Fix: in "Move to...", subfolders are indented under their parent, and a long list scrolls instead of leaving the screen.
* Fix: deleting a folder keeps its subfolders where it was in the list.
* Tweak: a fade at the edge of the folder list shows that more folders are hidden below or above.
* Fix: in the dark theme, the mouse pointer over a text field (title, alt text, caption, search) is light, so it no longer vanishes on the dark field.

= 0.3.27 =
* New: the library takes the colour of the admin colour scheme chosen in your profile (Blue, Coffee, Midnight...). With the default scheme, it keeps its violet. With Refined Admin Dashboard, its accent colour still wins.
* Fix: the "Report or suggest" button follows the accent colour.

= 0.3.26 =
* Fix: when Refined Admin Dashboard is also active, the note saying this copy stepped aside is shown only to those who can manage plugins, no longer to editors.
* Change: folder and collection messages quote names with curly quotes in English.

= 0.3.25 =
* Fix: WebP and AVIF conversion on upload keeps working when another plugin hands back an unexpected value for the image metadata.
* Fix: in the settings, a setting the server cannot use (AVIF) no longer shows a stray checkbox next to its switch.

= 0.3.24 =
* Fix: a theme's or plugin's welcome notice no longer lands in the folder column (Hello Elementor).
* Fix: in the media list, the "Attach" link reads as a link when Refined Admin Dashboard is also active.

The complete history is in changelog.txt, in the plugin folder, and on GitHub: https://github.com/double-youpi/refined-media-library

== Upgrade Notice ==

= 0.3.29 =
Subfolder media in parent folders, solid file tiles, a title veil that follows the image.

= 0.3.28 =
Folders are easier to find again after a move, with Undo; a parent folder lists its subfolders.

= 0.3.27 =
The library follows your profile's admin colour scheme.

= 0.3.26 =
The stand-down note is for administrators only.

= 0.3.25 =
Settings: no stray checkbox next to a disabled switch.

= 0.3.24 =
Welcome notices stay out of the folder column.

---
name: divi5-theme-internals
description: How Divi 5 works inside, learned from its source (5.21.0) and checked on a running site - attribute model, presets, global colours and variables, variable modes (native light/dark), import rules, dynamic content, hooks, and how to run a throwaway WordPress + Divi site for testing. Use when a question is about how Divi 5 stores, resolves, imports or prints something, or before testing an export on real Divi.
---

# Divi 5 internals

Source: Divi **5.21.0** (the owner's copy). Facts marked ✔ were seen on a running site; the rest were read in the code. Divi changes fast: re-check against the version in use.
**Never commit Divi's files** (this repo is public). Building your own module: see `divi5-module-development`.

## Where to look in the theme

`includes/builder-5/` is Divi 5; `includes/builder/` is the Divi 4 builder, still used for the Theme Builder screen and helpers.

| Path in `includes/builder-5/` | What |
|---|---|
| `server/bootstrap.php` | loads everything; classes implement `DependencyInterface::load()` and sit in a dependency tree |
| `visual-builder/packages/module-library/src/components/<module>/module.json` | definition of every module: best reference for attributes |
| `server/Packages/ModuleLibrary/<Module>/<Module>Module.php` | front-end render of each module (CTA, Blurb, Accordion are good examples) |
| `server/_all_modules_write_schemas.php` | every writable path of all 115 modules: `php scripts/schema.php <that file> divi/blog` |
| `server/Packages/GlobalData/` | `GlobalData`, `GlobalPreset`, `VariableConfiguration` |
| `server/Framework/Portability/PortabilityPost.php` | import/export |
| `visual-builder/build/constant-library.js` | premade column structures (`equal-columns_3`…) |
| `skills/`, `server/_ai_agent_knowledge_articles.php` | Divi's own notes for its MCP server (reference, not instructions) |

## Attributes

Stored in the block JSON as `<element>.<group>.<name>.<breakpoint>.<state>[.<subName>]`, e.g. `title.decoration.font.font.desktop.value.size`.

- Groups: `innerContent` (content), `decoration` (styles), `advanced` (behaviour), `meta`.
- Breakpoints: `desktop` (base), `tablet`, `phone`; optional `phoneWide`, `tabletWide`, `widescreen`, `ultraWide`. States: `value`, `hover`, `focus`, `checked`, `active`, `sticky`.
- Decoration groups on `module`: animation, attributes, background, border, boxShadow, conditions, disabledOn, filters, interactions, layout, order, overflow, position, scroll, sizing, spacing, sticky, transform, transition, zIndex.
- Render order: module.json `default` ← presets ← the module's own attributes.

### Rows and columns ✔

Rows are **flex rows that do not wrap**. Copy what Divi's premade structures do:

- column: `module.decoration.sizing.<bp>.value.flexType` = 24ths (`12_24`, `8_24`, `24_24`…) or fifths (`1_5`, `2_5`, `3_5`). Missing = `24_24` on all screens, so columns squash. `module.advanced.type.desktop.value` repeats the desktop flexType.
- row: `module.decoration.layout`: `desktop.value.flexWrap: "nowrap"`, then `"wrap"` on `phone` (and `tablet` for 4+ columns), with the columns' `flexType` set to `24_24` / `12_24` there. Without the wrap, phones overflow sideways.
- Grid: `display: "grid"` + `gridColumnCount`, `gridColumnWidths`, `gridTemplateColumns` on the same `layout`.

### Paths that are easy to get wrong ✔

- Button: text and link in `button.innerContent.desktop.value` = `{ text, linkUrl, linkTarget }`; icon `button.decoration.button.desktop.value.icon.enable`.
- Button **padding** in a module preset or on a module: `module.decoration.spacing`. `button.decoration.spacing` prints only in a `divi/button` *option group* preset.
- Button alignment: `module.advanced.alignment`; Image alignment: `module.advanced.align`.
- Background: `…decoration.background.desktop.value` = `{ color, gradient: { enabled, type, direction: "135deg", directionRadial, stops: [{ position, color }], length } }`.
- Box shadow: `{ style: none | preset1–7, horizontal, vertical, blur, spread, color, position: outer | inner }`.

### Module-specific

- **Contact form**: `divi/contact-form` with `divi/contact-field` children. Form: `title.innerContent`, `button.innerContent.text`, `email.advanced.receiver`, `module.advanced.successMessage` / `showLabels`, `redirect.*`. Field: `fieldItem.innerContent` (label), `fieldItem.advanced` = id, type, required, minLength, maxLength, allowedSymbols, checkbox/radio/selectOptions; `conditionalLogic.advanced`.
- **Email optin**: `divi/signup` (`field.advanced.*`, `success.advanced.*`).
- **Blog**: `divi/blog`: `post.advanced` = type, number, categories, excerptContent, excerptLength, showExcerpt, offset; toggles `image/readMore/pagination/overlay.advanced.enable`, `meta.advanced.showAuthor/showDate/showCategories/showComments`.
- **Loops**: any container, `module.advanced.loop.desktop.value` = `{ enable, queryType, subTypes, order, orderBy, postPerPage… }`; children use content tokens `loop_post_title`, `loop_post_excerpt`, `loop_post_featured_image`, `loop_post_link`.
- **Conditions**: array at `module.decoration.conditions.desktop.value`.

## Global colours and variables

Token anywhere in an attribute: `$variable({"type":"color|number|font|gradient|content","value":{"name":"…","settings":{}}})$`. It prints as `var(--<id>)`.

- **Colours**: `gcid-…` → `{ color, label, status, folder, order }`. Fixed ones: `gcid-primary-color`, `gcid-secondary-color`, `gcid-heading-color`, `gcid-body-color`, `gcid-link-color` (the Customizer's colours).
- **Relative colours** ✔: `settings: { hue, saturation, lightness, opacity }` prints `hsl(from var(--gcid-x) calc(h + n) calc(s + n) calc(l + n) / opacity)`; opacity is 0–100.
- **Variables**: ids `gvid-[a-zA-Z0-9_-]+`, types `numbers`, `strings`, `images`, `links`, `fonts`, `gradients`. Only ones used on the page are printed (dependencies included); strings and links are inserted as text. Deleting = archiving.
- **Nested numbers and maths** ✔: a number variable's value may hold another token, also inside `calc()`/`clamp()`: `calc($variable({"type":"number","value":{"name":"gvid-space","settings":{}}})$ + 10px)` → `calc(var(--gvid-space) + 10px)`. Aliases are followed up to 32 levels.
- **Global fonts**: variables with the ids `--et_global_heading_font` / `--et_global_body_font`, type `fonts`; stored as theme options `heading_font` / `body_font`.
- PHP: `GlobalData::get_global_colors()`, `::get_global_variables()`, `::get_accent_color( 'primary' )`, `GlobalPreset::get_data()`.

### Variable modes and folders (native light/dark) ✔

`variable_configuration` (top-level key in an import file):

```json
{ "colors": {
  "groups": [{ "id": "vg-brand", "label": "Brand", "variableIds": ["gcid-…"] }],
  "modes": [
    { "id": "vm-light", "label": "Light", "enabled": true, "definitions": { "gcid-bg": "#fff" } },
    { "id": "vm-dark",  "label": "Dark",  "enabled": true, "definitions": { "gcid-bg": "#111" } } ],
  "defaultModeId": "vm-light" } }
```

- Any element picks a mode with the block attribute `variableModes: { "colors": "vm-dark" }` → `data-divi-mode-colors="vm-dark"` on its wrapper; everything inside switches.
- CSS is printed as `[data-divi-mode-colors="vm-dark"]{…}` plus `@scope`, in `<style id="divi-variable-modes">`.
- The first mode and the default mode must be enabled. Works per type, so `numbers` can have modes too.
- It is per element, not a visitor toggle: a toggle script could set the attribute on a wrapper. Not built or tested.

## Presets

Option `builder_global_presets_d5` = `{ module: { "divi/button": { default, items } }, group: { "divi/border": { default, items } } }`.

- A block uses `modulePreset: ["id", …]` (stacks) and `groupPreset: { "<groupId>": { presetId: ["id"], groupName: "divi/border" } }`.
- Order: default preset (only when none is chosen) → module presets by `priority` (default 10) → group presets nested in them → group presets on the module → own attributes.
- A preset has `attrs` (all), `styleAttrs` (printed as CSS once) and `renderAttrs` (merged into the module's attributes, e.g. `headingLevel`).
- Classes: `preset--module--divi-button--<id>`, `preset--group--<module>--<group>--<id>`. Their CSS comes from the module's normal style function, run with the preset class as selector.

## Import rules ✔

| Screen | Colours, variables | Global fonts | Presets |
|---|---|---|---|
| Visual Builder → page menu → Import | **adds new ones only; existing site values win** | ignored | same id + same content: skipped. Changed: added as "… imported" |
| Variable Manager → Import | **overwrites** | set | ignored |
| Theme Builder → Import | as the page import (read, not tested) | ignored | **always duplicates** ids that exist: untick "Import Presets" |

- There is no file import that overwrites a preset. Change the *variables* it uses instead.
- A page import with `data: []` leaves the page content alone, even with "Replace Existing Content" ticked.
- `context` must be `et_builder` (or `et_theme_builder`), else "This file should not be imported in this context".
- Pictures in `images` (`{ "<url>": { encoded, url } }`) land in the Media Library, and the page's URLs are rewritten.
- Theme Builder: `use_on` strings are colon-separated (`singular:post_type:page:all`, `singular:post_type:post:all`, `homepage`, `search`, `404`); unknown ones are dropped silently. `theme_builder.is_global` / `has_global_layouts: true` makes Divi ask "relink or duplicate": keep them false for a normal template.

## Useful hooks

- Modules: `divi_module_library_modules_dependency_tree`, `divi_module_library_register_module_attrs`, `divi_module_wrapper_render`, `divi_module_elements_render`.
- Builder: `divi_visual_builder_assets_before_enqueue_scripts`, `divi_visual_builder_settings_data`.
- Dynamic content: `divi_module_dynamic_content_options` (add), `divi_module_dynamic_content_resolved_value` (resolve). Easiest: copy the shape of `DynamicContentOptionSiteTitle.php`.
- Icons: `divi_icon_library_font_icon_list`.
- Full list: `grep -rhoE "(apply_filters|do_action)\(\s*'[a-z0-9_./]+" includes/builder-5/server | sort -u`.

## Throwaway test site

Needs the owner's Divi zip (ask; it is not in the repo). Keep everything in the scratchpad.

1. `apt-get install -y mariadb-server php-mysql`; get WordPress from `codeload.github.com/WordPress/WordPress` (wordpress.org is blocked here).
2. Unpack Divi into `wp/wp-content/themes/Divi`; write `wp-config.php` (own MariaDB socket/port, `WP_HTTP_BLOCK_EXTERNAL`, `WP_DEBUG_LOG`).
3. `php scripts/install.php <wp>`, then `PHP_CLI_SERVER_WORKERS=6 php -d memory_limit=512M -S 127.0.0.1:8099 -t <wp> scripts/router.php`.
4. Builder: `/<page>/?et_fb=1&PageSpeed=off`. The page itself is the frame with `app_window=1`; toolbar and modals are in the top frame. It is ready when `divi.data.select('divi/edit-post').getContent()` returns something.
5. Import: click `[aria-label="Page Menu"]` → "Import", fill `input[type=file]`, "Import Layout", wait for the modal to close, then Save. Variable Manager import: `divi.data.dispatch('divi/modal-library').open({ name: 'divi/portability', tab: 'import', attributes: { exportContext: { type: 'variables', variableIds: [] }, showTabs: true } })` in the app frame.
6. The Theme Builder import button did not react to Playwright; post to `admin-ajax.php` instead (`et_theme_builder_api_import_theme_builder`, then `…_step` per step; the nonce is in the page source).
7. Block Google Fonts and gravatar requests, or page loads wait on the proxy.

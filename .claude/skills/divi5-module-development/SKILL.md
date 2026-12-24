---
name: divi5-module-development
description: How to build a WordPress plugin with custom Divi 5 modules - module.json, PHP render and styles, Visual Builder script, presets, variables, hover and responsive support - with a small example plugin that was tested on Divi 5.21. Use when creating, extending or debugging a Divi 5 module or a plugin that adds things to Divi 5.
---

# Building Divi 5 modules

Start from `example-plugin/` (module `d5ex/notice`: title, rich text, button). It was tested on Divi 5.21.0 on the front end and in the Visual Builder: editing panel, presets, nested number variables, relative colours, hover, phone styles, custom button link. No build step is needed. How Divi stores and prints things: `divi5-theme-internals`.

To use it: copy the folder, then rename `d5ex`, `D5EX_`, `D5Example`, `D5ex` and `notice` everywhere (JSON, PHP, JS, CSS). **The `divi/` namespace is reserved**: registering with it throws in the builder.

## The four parts

1. **`module.json`**: the single definition. PHP and JS both read it.
2. **PHP class**: registers the block and renders the front end.
3. **JS**: registers the same module in the builder and draws it there.
4. **CSS**: the static look.

PHP and JS must output the same HTML, classes and styles, or the builder and the site look different.

### module.json

- `name`, `title`, `titles`, `moduleIcon` (`divi/module-cta`…), `category` (`module`, `child-module`, `fullwidth-module`), `moduleClassName`, `moduleOrderClassName`.
- `attributes`: `module` plus one entry per element. An element has `selector` (`{{selector}} .my-title`), `elementType` (`heading`, `content`, `button`, `image`…), `tagName`, `attributes.class`, `inlineEditor` (`plainText`/`richText`), `default`, and `settings`.
- `settings.decoration: { "font": {}, "border": {} }` is enough to get Divi's full standard panels, including hover, responsive, variables and presets. Leave the object empty unless you need to change fields.
- `settings.innerContent` places a field in a content group: `groupType: "group-item"` for one field, `"into-multiple-groups"` when one attribute feeds several (button text + link).
- `settings.groups` declares your own content groups (`contentText`, `contentLink`); `"content": "auto"` etc. creates the panels.
- `customCssFields`: the fields in Advanced → CSS.
- `default` = values Divi merges in. **`defaultPrintedStyle` = values your own CSS file already prints**: Divi shows them in the panel but never outputs them. If the CSS file does not contain them, they have no effect.

### PHP

- Register on `divi_module_library_modules_dependency_tree`, and `require` the class **inside** that hook: Divi's classes do not exist when plugins load. Without Divi the hook never fires, so the plugin is harmless.
- `ModuleRegistration::register_module( $folder, [ 'render_callback' => … ] )`; the folder must contain `module.json`.
- `$attrs` in the callback already contains defaults and preset render attributes. Never read presets yourself.
- `$elements->render( [ 'attrName' => 'title' ] )` prints an element with dynamic content, multi-view and escaping. An empty value prints nothing.
- Wrap everything in `Module::render( … )`: it adds order class, preset classes, animations, link, visibility.
- `module_styles` runs per module **and per preset**. Always go through `$elements->style()`; hand-written CSS from `$attrs` breaks presets. `CssStyle::style()` handles the custom CSS fields.
- Extra CSS from your own option: `advancedStyles` in `styleProps` with `componentName: 'divi/common'` and a declaration function (see `CTAModule.php`).
- Escape any HTML you build yourself (`HTMLUtility::render`, `esc_html`, `esc_url`).

### Visual Builder

- Register the script with `PackageBuildManager::register_package_build()` on `divi_visual_builder_assets_before_enqueue_scripts`. `enqueue_app_window: true` = the page frame (modules go there), `top_window` = the toolbar frame.
- Dependencies are handles: `divi-module-library`, `divi-vendor-wp-hooks`… Globals: `window.divi.<package>` (`module`, `moduleLibrary`, `moduleUtils`, `data`, `globalData`…), `window.vendor.React`, `window.vendor.wp.hooks`.
- `data_app_window` is printed as `window.<PascalCase name + Data>`; the example uses it to pass `module.json`, so there is one source.
- Call `registerModule( metadata, { renderers: { edit, styles }, placeholderContent } )` inside the action `divi.moduleLibrary.registerModuleLibraryStore.after`.
- `edit` gets `{ attrs, elements, id, name, childrenIds… }`; return `ModuleContainer` with `elements.styleComponents`, `elements.render`. Pass the same styles component to `renderers.styles`, or presets have no CSS in the builder.
- `placeholderContent` = what a newly added module contains.
- Read `window.divi` from the **app frame** when debugging; the top frame has almost nothing.

## Parent and child modules

- Parent: `childrenName: ["d5ex/item"]`; render `$child_modules_content` in PHP and `ChildModulesContainer` with `childrenIds` in JS. `childrenName: []` accepts any normal module.
- Child: `category: "child-module"`, `parentName`. Parent defaults for children live under the parent's `children` attribute. Follow `Accordion` + `AccordionItem`. (Read in the source; the example has no children.)

## Checklist before calling a module done

- [ ] Same HTML and look on the front end and in the builder
- [ ] Preset with colour, font and spacing applies in both
- [ ] A variable, a nested variable and a relative colour resolve
- [ ] Hover, tablet and phone values print; no sideways scroll at 390px
- [ ] Empty fields print no empty tags; text with `<` and quotes is safe
- [ ] Two copies on one page keep separate styles
- [ ] No PHP warnings (`WP_DEBUG_LOG`) or console errors; site still works with Divi switched off
- [ ] Interactive modules: keyboard, focus and reduced motion work

Test on the throwaway site from `divi5-theme-internals`.

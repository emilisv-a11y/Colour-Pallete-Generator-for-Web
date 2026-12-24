<?php
/**
 * Plugin Name: D5 Example Module
 * Description: Smallest complete Divi 5 module: title, text, button, presets, variables, hover and responsive.
 * Version: 1.0.0
 * Requires PHP: 7.4
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'D5EX_PATH', plugin_dir_path( __FILE__ ) );
define( 'D5EX_URL', plugin_dir_url( __FILE__ ) );
define( 'D5EX_VERSION', '1.0.0' );

// Front end + REST: register the module. The hook only fires when Divi 5 is active,
// so the class (which uses Divi classes) is loaded here and not earlier.
add_action(
	'divi_module_library_modules_dependency_tree',
	function ( $dependency_tree ) {
		require_once D5EX_PATH . 'modules/notice/NoticeModule.php';
		$dependency_tree->add_dependency( new \D5Example\NoticeModule() );
	}
);

// Visual Builder: register the script that draws the module in the builder.
add_action(
	'divi_visual_builder_assets_before_enqueue_scripts',
	function () {
		if ( ! function_exists( 'et_core_is_fb_enabled' ) || ! et_core_is_fb_enabled() || ! et_builder_d5_enabled() ) {
			return;
		}
		\ET\Builder\VisualBuilder\Assets\PackageBuildManager::register_package_build(
			[
				'name'    => 'd5ex-visual-builder',
				'version' => D5EX_VERSION,
				'script'  => [
					'src'                => D5EX_URL . 'js/visual-builder.js',
					'deps'               => [ 'divi-module-library', 'divi-vendor-wp-hooks' ],
					'enqueue_top_window' => false,
					'enqueue_app_window' => true,
					// Printed before the script as window.<PascalCase(name)>Data.
					'data_app_window'    => [
						'noticeMetadata' => json_decode( file_get_contents( D5EX_PATH . 'modules/notice/module.json' ), true ),
					],
				],
				'style'   => [
					'src'                => D5EX_URL . 'css/notice.css',
					'deps'               => [],
					'enqueue_top_window' => false,
					'enqueue_app_window' => true,
				],
			]
		);
	}
);

// Front end: the module's static stylesheet (the builder gets it through `style` above).
add_action(
	'wp_enqueue_scripts',
	function () {
		wp_enqueue_style( 'd5ex-notice', D5EX_URL . 'css/notice.css', [], D5EX_VERSION );
	}
);

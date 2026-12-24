<?php
namespace D5Example;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use ET\Builder\Framework\DependencyManagement\Interfaces\DependencyInterface;
use ET\Builder\FrontEnd\BlockParser\BlockParserStore;
use ET\Builder\FrontEnd\Module\Style;
use ET\Builder\Packages\Module\Layout\Components\ModuleElements\ModuleElements;
use ET\Builder\Packages\Module\Module;
use ET\Builder\Packages\Module\Options\Css\CssStyle;
use ET\Builder\Packages\Module\Options\Element\ElementClassnames;
use ET\Builder\Packages\Module\Options\Text\TextClassnames;
use ET\Builder\Packages\ModuleLibrary\ModuleRegistration;

class NoticeModule implements DependencyInterface {

	public function load() {
		ModuleRegistration::register_module( __DIR__, [ 'render_callback' => [ self::class, 'render_callback' ] ] );
	}

	// $attrs already contains defaults and preset render attrs.
	public static function render_callback( array $attrs, string $content, \WP_Block $block, ModuleElements $elements ): string {
		$parsed = $block->parsed_block;
		$parent = BlockParserStore::get_parent( $parsed['id'], $parsed['storeInstance'] );

		return Module::render(
			[
				'orderIndex'          => $parsed['orderIndex'],
				'storeInstance'       => $parsed['storeInstance'],
				'id'                  => $parsed['id'],
				'name'                => $block->block_type->name,
				'moduleCategory'      => $block->block_type->category,
				'attrs'               => $attrs,
				'elements'            => $elements,
				'classnamesFunction'  => [ self::class, 'module_classnames' ],
				'stylesComponent'     => [ self::class, 'module_styles' ],
				'scriptDataComponent' => [ self::class, 'module_script_data' ],
				'parentAttrs'         => $parent->attrs ?? [],
				'parentId'            => $parent->id ?? '',
				'parentName'          => $parent->blockName ?? '',
				'children'            => $elements->style_components( [ 'attrName' => 'module' ] )
					. $elements->render( [ 'attrName' => 'title' ] )
					. $elements->render( [ 'attrName' => 'content' ] )
					. $elements->render( [ 'attrName' => 'button' ] ),
			]
		);
	}

	public static function module_classnames( array $args ): void {
		$args['classnamesInstance']->add( TextClassnames::text_options_classnames( $args['attrs']['module']['advanced']['text'] ?? [] ), true );
		$args['classnamesInstance']->add(
			ElementClassnames::classnames(
				[ 'attrs' => array_merge( $args['attrs']['module']['decoration'] ?? [], [ 'link' => $args['attrs']['module']['advanced']['link'] ?? [] ] ) ]
			)
		);
	}

	public static function module_script_data( array $args ): void {
		$args['elements']->script_data( [ 'attrName' => 'module' ] );
	}

	// Runs once per module instance, and again for each preset (with the preset class as the selector).
	public static function module_styles( array $args ): void {
		$elements = $args['elements'];

		Style::add(
			[
				'id'            => $args['id'],
				'name'          => $args['name'],
				'orderIndex'    => $args['orderIndex'],
				'storeInstance' => $args['storeInstance'],
				'styles'        => [
					$elements->style(
						[
							'attrName'   => 'module',
							'styleProps' => [ 'disabledOn' => [ 'disabledModuleVisibility' => $args['settings']['disabledModuleVisibility'] ?? null ] ],
						]
					),
					$elements->style( [ 'attrName' => 'title' ] ),
					$elements->style( [ 'attrName' => 'content' ] ),
					$elements->style( [ 'attrName' => 'button' ] ),
					CssStyle::style(
						[
							'selector'  => $args['orderClass'],
							'attr'      => $args['attrs']['css'] ?? [],
							'cssFields' => \WP_Block_Type_Registry::get_instance()->get_registered( 'd5ex/notice' )->customCssFields,
						]
					),
				],
			]
		);
	}
}

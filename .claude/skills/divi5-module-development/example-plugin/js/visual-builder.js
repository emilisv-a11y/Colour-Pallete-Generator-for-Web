( function () {
	const { createElement: h } = window.vendor.React;
	const { addAction } = window.vendor.wp.hooks;
	const { registerModule } = window.divi.moduleLibrary;
	const { ModuleContainer, StyleContainer, CssStyle, elementClassnames, textOptionsClassnames } = window.divi.module;
	const metadata = window.D5exVisualBuilderData.noticeMetadata; // from `data_app_window` in the plugin file

	const Styles = ( { attrs, elements, settings, orderClass, mode, state, noStyleTag } ) =>
		h( StyleContainer, { mode, state, noStyleTag },
			elements.style( { attrName: 'module', styleProps: { disabledOn: { disabledModuleVisibility: settings?.disabledModuleVisibility } } } ),
			elements.style( { attrName: 'title' } ),
			elements.style( { attrName: 'content' } ),
			elements.style( { attrName: 'button' } ),
			h( CssStyle, { selector: orderClass, attr: attrs.css, cssFields: metadata.customCssFields } )
		);

	const ScriptData = ( { elements } ) => elements.scriptData( { attrName: 'module' } );

	const classnames = ( { classnamesInstance, attrs } ) => {
		classnamesInstance.add( textOptionsClassnames( attrs?.module?.advanced?.text ) );
		classnamesInstance.add( elementClassnames( { attrs: { ...( attrs?.module?.decoration ?? {} ), link: attrs?.module?.advanced?.link } } ) );
	};

	const Edit = ( { attrs, elements, id, name } ) =>
		h( ModuleContainer,
			{ attrs, elements, id, name, stylesComponent: Styles, scriptDataComponent: ScriptData, classnamesFunction: classnames },
			elements.styleComponents( { attrName: 'module' } ),
			elements.render( { attrName: 'title' } ),
			elements.render( { attrName: 'content' } ),
			elements.render( { attrName: 'button' } )
		);

	addAction( 'divi.moduleLibrary.registerModuleLibraryStore.after', 'd5ex', () => {
		registerModule( metadata, {
			renderers: { edit: Edit, styles: Styles },
			placeholderContent: {
				title: { innerContent: { desktop: { value: 'Your title goes here' } } },
				content: { innerContent: { desktop: { value: '<p>Your text goes here.</p>' } } },
				button: { innerContent: { desktop: { value: { text: 'Read more' } } } },
			},
		} );
	} );
}() );

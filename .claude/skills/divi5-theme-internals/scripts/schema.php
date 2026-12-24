<?php
// Print every writable attribute path of Divi 5 modules, with its sub-fields.
// Usage: php schema.php <Divi>/includes/builder-5/server/_all_modules_write_schemas.php divi/button divi/blog
define( 'ABSPATH', '/' );
$schemas = require $argv[1];
foreach ( array_slice( $argv, 2 ) as $name ) {
	$module = json_decode( $schemas['modules'][ $name ], true );
	echo "\n## $name\n";
	foreach ( $module['fields'] as $path => $field ) {
		$key        = is_array( $field ) ? ( $field['definitionKey'] ?? '' ) : $field;
		$definition = json_decode( $schemas['definitions'][ $key ] ?? '{}', true );
		echo $path, ' [', $definition['writeMode'] ?? '?', '] ', implode( ',', array_keys( $definition['subFields'] ?? [] ) ), "\n";
	}
}

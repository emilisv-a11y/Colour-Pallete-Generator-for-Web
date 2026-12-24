<?php
// Install a throwaway WordPress with Divi active. Usage: php install.php <wordpress folder>
// Local test only: the login is admin / admin.
$_SERVER += [ 'HTTP_HOST' => 'localhost:8099', 'REQUEST_URI' => '/', 'SERVER_NAME' => 'localhost', 'REQUEST_METHOD' => 'GET' ];
define( 'WP_INSTALLING', true );
require $argv[1] . '/wp-load.php';
require ABSPATH . 'wp-admin/includes/upgrade.php';
wp_install( 'Divi test', 'admin', 'admin@example.test', false, '', 'admin' );
update_option( 'siteurl', 'http://localhost:8099' );
update_option( 'home', 'http://localhost:8099' );
update_option( 'permalink_structure', '/%postname%/' );
switch_theme( 'Divi' );
echo get_option( 'stylesheet' ), "\n";

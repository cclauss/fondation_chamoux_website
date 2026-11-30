<?php
/**
 * The base configuration for WordPress
 *
 * The wp-config.php creation script uses this file during the
 * installation. You don't have to use the web site, you can
 * copy this file to "wp-config.php" and fill in the values.
 *
 * This file contains the following configurations:
 *
 * * MySQL settings
 * * Secret keys
 * * Database table prefix
 * * ABSPATH
 *
 * @link https://codex.wordpress.org/Editing_wp-config.php
 *
 * @package WordPress
 */
// ** MySQL settings - You can get this info from your web host ** //
/** The name of the database for WordPress */
define( 'WPCACHEHOME', '/home/clients/3a84c197a3484424cd2f4b49b51629a9/web/wp-content/plugins/wp-super-cache/' );
define('WP_CACHE', true);
define('DB_NAME', 'q126i_WP319628');
/** MySQL database username */
define('DB_USER', 'q126i_WP319628');
/** MySQL database password */
define('DB_PASSWORD', '1y5wCKgFT4');
/** MySQL hostname */
define('DB_HOST', 'q126i.myd.infomaniak.com');
/** Database Charset to use in creating database tables. */
define('DB_CHARSET', 'utf8');
/** The Database Collate type. Don't change this if in doubt. */
define('DB_COLLATE', '');
/**#@+
 * Authentication Unique Keys and Salts.
 *
 * Change these to different unique phrases!
 * You can generate these using the {@link https://api.wordpress.org/secret-key/1.1/salt/ WordPress.org secret-key service}
 * You can change these at any point in time to invalidate all existing cookies. This will force all users to have to log in again.
 *
 * @since 2.6.0
 */
define('AUTH_KEY',         '8Y^Vx.P<q:V}eiN@Nm`gOh/S.VqIu-~*-x,?bQxdYN-(y{hYt,?ytgOs;%ip%Bk5');
define('SECURE_AUTH_KEY',  '9|?NF&.Y^?1x,)7*o&SvhXqYiq8vB4/%eRD(*=bOhCWqe.#Qr?*tc`?FR^lZTuqk');
define('LOGGED_IN_KEY',    'a**<rAtDr(jy~2R&GsM`C,HEpj`=bqyWL~7YISv_IfRE&+l-DZ?e.TSa5;^Di)n7');
define('NONCE_KEY',        'J{*ow03Q#s3J-t`Suy-sYc~uoN?%#&=km|1%PFO*IT8DB#@Rq/|#r2wK}eOX.`el');
define('AUTH_SALT',        'S^}6@-BGT:/32oXkQL(ZElmDCrq%Bp}*lO9;VM?wob!c%C/w>v*qX3|4)CDgwf6B');
define('SECURE_AUTH_SALT', 'd+&H,./Tw`|6I5y>pmTq10mM!j)Q@?m|V}Ua!2u94qd0abh~Ww6Jo=PhzrBYQiBD');
define('LOGGED_IN_SALT',   '@sLrWyW|De8z=sPl&t%<_#7#*I5sH5V,SvHid>{LUsI9U<9qcgo*J@Ca>wEn@8Fe');
define('NONCE_SALT',       '-|T_2b(N-Dq9nV0|GZKtaHEvNWu*|hOA&2#xpdjFk6_IBnt,eq/UpJfGR^^V>XW%');
/**#@-*/
/**
 * WordPress Database Table prefix.
 *
 * You can have multiple installations in one database if you give each
 * a unique prefix. Only numbers, letters, and underscores please!
 */
$table_prefix  = 'wp_319628_';
/**
 * WordPress Localized Language, defaults to English.
 *
 * Change this to localize WordPress. A corresponding MO file for the chosen
 * language must be installed to wp-content/languages. For example, install
 * de_DE.mo to wp-content/languages and set WPLANG to 'de_DE' to enable German
 * language support.
 */
//define('WPLANG', 'en_US');
/**
 * For developers: WordPress debugging mode.
 *
 * Change this to true to enable the display of notices during development.
 * It is strongly recommended that plugin and theme developers use WP_DEBUG
 * in their development environments.
 *
 * For information on other constants that can be used for debugging,
 * visit the Codex.
 *
 * @link https://codex.wordpress.org/Debugging_in_WordPress
 */
define('WP_DEBUG',          false);
define('WP_DEBUG_LOG',      false);
define('WP_DEBUG_DISPLAY',  false);
/* That's all, stop editing! Happy blogging. */
/** Absolute path to the WordPress directory. */
if ( !defined('ABSPATH') )
	define('ABSPATH', dirname(__FILE__) . '/');
/** Sets up WordPress vars and included files. */
require_once(ABSPATH . 'wp-settings.php');

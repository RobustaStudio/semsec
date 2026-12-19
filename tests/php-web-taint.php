<?php

function fetch_filtered() {
    $u = filter_var($_GET['u'], FILTER_VALIDATE_URL);
    // ruleid: robusta-php-ssrf-taint
    return file_get_contents($u);
}

function fetch_checked() {
    $u = filter_var($_GET['u'], FILTER_VALIDATE_URL);
    $host = parse_url($u, PHP_URL_HOST);
    if (!in_array($host, ALLOWED, true)) {
        exit;
    }
    // ok: robusta-php-ssrf-taint
    return file_get_contents($u);
}

function page() {
    $p = realpath($_GET['p']);
    // ruleid: robusta-php-lfi-taint
    include($p);
}

function page_checked() {
    $p = realpath($_GET['p']);
    if (strpos($p, '/srv/pages/') !== 0) {
        exit;
    }
    // ok: robusta-php-lfi-taint
    include($p);
}

function page_checked_inline() {
    $p = realpath($_GET['p']);
    if (!str_starts_with($p, '/srv/pages/')) exit;
    // ok: robusta-php-lfi-taint
    include($p);
}

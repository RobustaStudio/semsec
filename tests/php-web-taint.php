<?php

// Parsing / resolving is not sanitizing (issue #11)

function fetch_validated_syntax() {
    $url = filter_var($_GET['url'], FILTER_VALIDATE_URL);
    // ruleid: robusta-php-ssrf-taint
    return file_get_contents($url);
}

function fetch_wp_checked() {
    $target = $_GET['target'];
    if (!wp_http_validate_url($target)) {
        return null;
    }
    // ok: robusta-php-ssrf-taint
    return file_get_contents($target);
}

function fetch_allowlisted() {
    $next = $_GET['next'];
    if (!is_allowed_url($next)) {
        return null;
    }
    // ok: robusta-php-ssrf-taint
    return file_get_contents($next);
}

function render_realpath() {
    $file = realpath('/var/www/templates/' . $_GET['page']);
    // ruleid: robusta-php-lfi-taint
    include($file);
}

function render_allowlist() {
    $tpl = $_GET['tpl'];
    if (!in_array($tpl, ['home.php', 'about.php'], true)) {
        return;
    }
    // ok: robusta-php-lfi-taint
    include($tpl);
}

function render_prefix_checked() {
    $real = realpath('/var/www/templates/' . $_GET['view']);
    if (!str_starts_with($real, '/var/www/templates/')) {
        return;
    }
    // ok: robusta-php-lfi-taint
    include($real);
}

function render_basename() {
    // ok: robusta-php-lfi-taint
    include('/var/www/templates/' . basename($_GET['name']));
}

<?php
/**
 * Plugin Name: YAH Nested Button
 * Description: Mengganti <button> di dalam <a> pada halaman kampanye DonasiAja menjadi <span>. Tautan, teks, dan tampilannya tetap sama.
 * Version: 1.0.0
 * Author: Yayasan Aksara Alhidayah Indonesia
 */

if (!defined('ABSPATH')) {
    exit;
}

function yah_nested_button_fix($html)
{
    if (!is_string($html)) {
        return $html;
    }
    $out = preg_replace(
        '~(<a\b[^>]*>\s*)<button\b([^>]*)>((?:(?!</?(?:a|button)\b).)*)</button>~is',
        '$1<span data-yah-btn$2>$3</span>',
        $html,
        -1,
        $count
    );
    if ($out === null || $count === 0) {
        return $html;
    }
    // Gaya bawaan <button> yang tidak dimiliki <span>. :where() membuat kelas DonasiAja tetap menang.
    $style = '<style>:where([data-yah-btn]){display:inline-block;box-sizing:border-box;text-align:center;line-height:normal;letter-spacing:normal;font:400 13.3333px Arial}</style>';
    return preg_replace('~</head>~i', $style . '$0', $out, 1) ?? $html;
}

// DonasiAja memakai template sendiri, jadi HTML akhirnya yang diubah. Dimulai di
// "init" supaya salinan cache LiteSpeed ikut memuat perbaikannya.
add_action('init', function () {
    $path = (string) parse_url($_SERVER['REQUEST_URI'] ?? '', PHP_URL_PATH);
    if (preg_match('~^/campaign/[^/]+/?$~', $path) === 1) {
        ob_start('yah_nested_button_fix');
    }
}, 0);

<?php
/**
 * Plugin Name: YAH Campaign Noindex
 * Description: Menambahkan meta robots noindex pada varian landing page kampanye (uji iklan). Halaman tetap bisa dibuka dan menerima donasi.
 * Version: 1.0.0
 * Author: Yayasan Aksara Alhidayah Indonesia
 */

if (!defined('ABSPATH')) {
    exit;
}

// Slug kampanye (bagian setelah /campaign/) yang tidak boleh diindeks Google.
// Hapus satu baris jika kampanyenya menjadi kampanye utama.
const YAH_NOINDEX_SLUGS = [
    'alhidayah-tunaikan-fidyah-sesuai-syariat',
    'bayar-fidyah-puasa-yang-ditinggalkan',
    'bayar-kafarat-jima',
    'bayar-kafarat-jima-raih-ampunan',
    'bayar-kafarat-jima-tebus-kesalahan',
    'fidya-puasa-sesuai-syariat',
    'jangan-abaikan-kewajiban-kafarat-jima',
    'jangan-menunda-kafarat-ikhtiarkan-penunaiannya',
    'kafarat-jima-ikhtiar-taubat-sesuai-syariat',
    'kafarat-sumpah',
    'kafarat-sumpah-hapus-dosa',
    'melanggar-sumpah-tunaikan-kafarat',
    'perbaiki-diri-tunaikan-kafarat-jima',
    'tunaikan-fidyah-salurkan-kebaikan',
    'tunaikan-fidyah-untuk-yatim-dhuafa',
    'tunaikan-kafarat-jima-tebus-kesalahan',
    'tunaikan-kafarat-sebelum-terlambat',
    'tunaikan-kafarat-sumpah',
    'tunaikan-kafarat-sumpah-bersama-alhidayah',
    'tunaikan-kafarat-sumpah-sesuai-syariat',
    'tunaikan-kewajiban-tanpa-menunda-kebaikan',
    'tunaikan-utang-puasa-dengan-berbagi',
    'tuntaskan-hutang-puasa-dengan-fidyah',
];

function yah_noindex_is_variant(string $uri): bool
{
    $path = (string) parse_url($uri, PHP_URL_PATH);
    return preg_match('~^/campaign/([^/]+)~', $path, $m) === 1
        && in_array($m[1], YAH_NOINDEX_SLUGS, true);
}

function yah_noindex_add_meta($html)
{
    if (!is_string($html) || preg_match('~<meta[^>]+name=["\']robots["\'][^>]*noindex~i', $html)) {
        return $html;
    }
    return preg_replace('~<head\b[^>]*>~i', "$0\n\t<meta name=\"robots\" content=\"noindex, follow\">", $html, 1) ?? $html;
}

// DonasiAja memakai template sendiri tanpa wp_head(), jadi tag disisipkan ke HTML
// akhirnya. Dimulai di "init" supaya salinan cache LiteSpeed ikut memuat tag ini.
add_action('init', function () {
    if (yah_noindex_is_variant($_SERVER['REQUEST_URI'] ?? '')) {
        ob_start('yah_noindex_add_meta');
    }
}, 0);

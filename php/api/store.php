<?php
// Enquiries are one JSON line each, inside a .php file that exits immediately,
// so opening it in a browser shows nothing, even where .htaccess is ignored.
const STORE = __DIR__ . '/storage/enquiries.php';
const GUARD = "<?php exit; ?>\n";

function save_enquiry(array $row): bool {
    $h = @fopen(STORE, 'c+');
    if (!$h || !flock($h, LOCK_EX)) return false;
    if (fstat($h)['size'] === 0) fwrite($h, GUARD);
    fseek($h, 0, SEEK_END);
    $ok = fwrite($h, json_encode($row, JSON_UNESCAPED_UNICODE) . "\n") !== false;
    flock($h, LOCK_UN);
    fclose($h);
    return $ok;
}

function read_enquiries(): array {
    if (!is_file(STORE)) return [];
    $lines = array_slice(file(STORE, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES), 1);
    return array_reverse(array_values(array_filter(array_map(fn($l) => json_decode($l, true), $lines))));
}

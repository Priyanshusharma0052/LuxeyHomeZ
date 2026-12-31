<?php
$config = require __DIR__ . '/config.php';
require __DIR__ . '/store.php';

function reply(int $code, array $body): never {
    http_response_code($code);
    header('Content-Type: application/json');
    echo json_encode($body);
    exit;
}

if ($config['allow_origin'] !== '') {
    header('Access-Control-Allow-Origin: ' . $config['allow_origin']);
    header('Access-Control-Allow-Headers: Content-Type');
}
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') reply(204, []);
if ($_SERVER['REQUEST_METHOD'] !== 'POST') reply(405, ['ok' => false, 'error' => 'Use the enquiry form.']);
// Requiring JSON stops other websites from posting with a plain HTML form.
if (!str_starts_with($_SERVER['CONTENT_TYPE'] ?? '', 'application/json')) reply(415, ['ok' => false, 'error' => 'Use the enquiry form.']);

$in = json_decode(file_get_contents('php://input', false, null, 0, 10000), true);
if (!is_array($in)) reply(400, ['ok' => false, 'error' => 'Could not read the form.']);
$field = fn(string $k, int $max) => is_string($in[$k] ?? null) ? mb_substr(trim($in[$k]), 0, $max) : '';

if ($field('website', 100) !== '') reply(200, ['ok' => true]); // hidden field: only bots fill it

$row = [
    'at' => (new DateTime('now', new DateTimeZone('Asia/Kolkata')))->format('Y-m-d H:i'),
    'name' => $field('name', 80),
    'phone' => $field('phone', 15),
    'date' => $field('date', 10),
    'message' => $field('message', 1000),
];
if ($row['name'] === '') reply(422, ['ok' => false, 'error' => 'Enter your name.']);
if (!preg_match('/^[0-9+ \-]{8,15}$/', $row['phone'])) reply(422, ['ok' => false, 'error' => 'Enter a valid phone number.']);

// At most one enquiry every 20 seconds from one address.
$stamp = sys_get_temp_dir() . '/lhz_' . hash('sha256', __DIR__ . ($_SERVER['REMOTE_ADDR'] ?? ''));
if (is_file($stamp) && time() - filemtime($stamp) < 20) reply(429, ['ok' => false, 'error' => 'Please wait a few seconds and try again.']);

if (!save_enquiry($row)) reply(500, ['ok' => false, 'error' => 'Could not save your enquiry. Please call us.']);
touch($stamp);

if (filter_var($config['notify_email'], FILTER_VALIDATE_EMAIL)) {
    $text = "Name: {$row['name']}\nPhone: {$row['phone']}\nVisit date: {$row['date']}\n\n{$row['message']}";
    @mail($config['notify_email'], 'New website enquiry', $text, 'Content-Type: text/plain; charset=UTF-8');
}
reply(200, ['ok' => true]);

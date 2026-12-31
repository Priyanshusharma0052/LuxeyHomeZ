<?php
$config = require __DIR__ . '/config.php';
require __DIR__ . '/store.php';
session_set_cookie_params(['httponly' => true, 'samesite' => 'Strict', 'secure' => !empty($_SERVER['HTTPS'])]);
session_start();
header('Cache-Control: no-store');
header('X-Frame-Options: DENY');
$e = fn($s) => htmlspecialchars((string) $s, ENT_QUOTES, 'UTF-8');
$password = $config['admin_password'];
$enabled = strlen($password) >= 10;
$error = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (isset($_POST['logout'])) {
        $_SESSION = [];
    } elseif ($enabled && is_string($_POST['password'] ?? null) && hash_equals($password, $_POST['password'])) {
        session_regenerate_id(true);
        $_SESSION['in'] = true;
    } else {
        sleep(2); // slow down guessing
        $error = 'Wrong password.';
    }
}
$in = $enabled && !empty($_SESSION['in']);
?><!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">
<title>Enquiries | LuxeyHomeZ</title>
<style>body{font:16px system-ui;background:#f8f9fb;color:#111827;max-width:900px;margin:32px auto;padding:0 16px}article,form.login{background:#fff;border:1px solid #dfe3ec;border-radius:12px;padding:16px;margin-bottom:12px}input,button{font:inherit;padding:9px 12px}p{white-space:pre-wrap}</style></head>
<body><h1>Enquiries</h1>
<?php if (!$enabled): ?>
  <p>Admin is switched off. Set a password of at least 10 characters in api/config.php.</p>
<?php elseif (!$in): ?>
  <form class="login" method="post"><label>Password <input type="password" name="password" required></label> <button>Sign in</button> <?= $e($error) ?></form>
<?php else: $rows = read_enquiries(); ?>
  <form method="post"><button name="logout" value="1">Sign out</button></form>
  <p><?= count($rows) ?> received</p>
  <?php foreach ($rows as $r): ?>
    <article><strong><?= $e($r['name']) ?></strong> · <?= $e($r['phone']) ?> · <?= $e($r['at']) ?><?php if ($r['date']): ?> · visit <?= $e($r['date']) ?><?php endif ?><p><?= $e($r['message']) ?></p></article>
  <?php endforeach ?>
<?php endif ?>
</body></html>

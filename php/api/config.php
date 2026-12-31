<?php
// Settings for the PHP part of the site.
return [
    // Password for /api/admin.php. At least 10 characters. Empty = admin is switched off.
    'admin_password' => '',
    // Also email each enquiry here (needs mail() to work on your host). Empty = off.
    'notify_email' => '',
    // Only for local development, e.g. 'http://localhost:3000'. Keep empty on the live site.
    'allow_origin' => '',
];

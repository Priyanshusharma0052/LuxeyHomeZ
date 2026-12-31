LuxeyHomeZ: Next.js website + PHP enquiry backend

Folders
  upload/   ready-built site. Put its CONTENTS in your host's public_html.
  web/      Next.js source (pages, components, design, animations)
  php/api/  PHP source (enquiry.php, admin.php, config.php)

PUT IT ONLINE (PHP 8.1 or newer, no Node needed on the server)
  1. Upload everything inside upload/ to public_html (include .htaccess).
     The site must sit at the top of a domain or subdomain, not in a subfolder.
  2. Edit api/config.php on the server: set admin_password (10+ characters).
     Optionally set notify_email.
  3. Make api/storage writable by PHP.
  4. Send a test enquiry, then read it at yourdomain/api/admin.php
  5. Check yourdomain/api/storage/enquiries.php shows a blank page.
  Use HTTPS. When updating the site later, do not delete api/storage.

CHANGE CONTENT
  web/lib/data.js holds contact details, properties, projects, services, FAQ.
  Then rebuild:  cd web && npm install && npm run build
  The new site is in web/out/ (upload it, keeping your server's api/config.php).

WORK ON IT LOCALLY
  Terminal 1:  php -S localhost:8000 -t php
  Terminal 2:  cd web && npm install && npm run dev
  In php/api/config.php set allow_origin to http://localhost:3000 while testing,
  and empty it again before you build for the live site.

BEFORE LAUNCH
  Add your contact details, replace the 12 sample properties,
  and have the Privacy and Terms pages reviewed.

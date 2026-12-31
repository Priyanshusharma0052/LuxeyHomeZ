import { cpSync } from 'node:fs';
// Put the PHP API beside the built pages. Saved enquiries are never copied.
cpSync('../php/api', 'out/api', { recursive: true, filter: (f) => !f.endsWith('enquiries.php') });
console.log('PHP API copied to out/api');

import fs from 'node:fs';
import path from 'node:path';
const [app, list, to] = process.argv.slice(2);
const m = JSON.parse(fs.readFileSync(list, 'utf8'));
for (const [p, f] of Object.entries(m.files)) {
  fs.mkdirSync(path.dirname(path.join(to, p)), { recursive: true });
  fs.copyFileSync(path.join(app, 'files', f.sha), path.join(to, p));
}

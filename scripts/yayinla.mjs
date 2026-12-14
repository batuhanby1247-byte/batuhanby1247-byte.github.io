// Siteyi derler ve dist/ klasörünü gh-pages dalına gönderir.
// Kullanım: npm run yayinla
import { execSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const calistir = (komut, cwd) => execSync(komut, { cwd, stdio: 'inherit' });
const oku = (komut) => execSync(komut).toString().trim();

const adres = oku('git remote get-url origin');
const ad = oku('git config user.name');
const eposta = oku('git config user.email');

calistir('npx astro build');
writeFileSync('dist/.nojekyll', '');

const git = `git -c user.name="${ad}" -c user.email="${eposta}" -c commit.gpgsign=false`;
calistir('git init -q -b gh-pages', 'dist');
calistir('git add -A', 'dist');
calistir(`${git} commit -q -m "Yayın ${new Date().toISOString().slice(0, 16)}"`, 'dist');
calistir(`git push -q --force "${adres}" gh-pages`, 'dist');

console.log('\nYayınlandı: https://batuhanby1247-byte.github.io (1-2 dakika içinde güncellenir)');

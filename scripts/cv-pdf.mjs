// Imprime cv/cv.html en PDF avec Chrome (ou Edge) :
//   - public/Issam_Yayaoui_CV.pdf : version publique (alias e-mail, pas de téléphone)
//   - cv/prive/Issam_Yayaoui_CV.pdf : version à envoyer directement, si cv/prive.json existe
//     ({ "contact": "06 .. · adresse@.. · Béziers" }) ; ce fichier et ce dossier ne sont pas commités.
// Lancer : npm run cv:pdf
import { existsSync } from 'node:fs';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const chrome = [
	process.env.CHROME,
	'C:/Program Files/Google/Chrome/Application/chrome.exe',
	'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
	'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
	'/usr/bin/google-chrome',
	'/usr/bin/chromium',
].find((p) => p && existsSync(p));
if (!chrome) throw new Error('Chrome introuvable : définir CHROME=chemin/du/navigateur');

const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const template = await readFile('cv/cv.html', 'utf8');
const targets = [['issam@yayaoui.com · issam.yayaoui.com · Béziers', 'public/Issam_Yayaoui_CV.pdf']];
if (existsSync('cv/prive.json')) {
	const { contact } = JSON.parse(await readFile('cv/prive.json', 'utf8'));
	await mkdir('cv/prive', { recursive: true });
	targets.push([contact, 'cv/prive/Issam_Yayaoui_CV.pdf']);
}

// Profil jetable : Chrome sans interface ne s'accroche jamais à un navigateur ouvert.
const work = await mkdtemp(join(tmpdir(), 'cv-issam-'));
try {
	for (const [contact, out] of targets) {
		const page = join(work, 'cv.html');
		await writeFile(page, template.replace('{{CONTACT}}', escape(contact)));
		await promisify(execFile)(chrome, [
			'--headless=new',
			`--user-data-dir=${join(work, 'profil')}`,
			'--no-first-run',
			'--disable-gpu',
			'--no-pdf-header-footer',
			`--print-to-pdf=${resolve(out)}`,
			pathToFileURL(page).href,
		]);
		console.log('écrit', out);
	}
} finally {
	await rm(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}

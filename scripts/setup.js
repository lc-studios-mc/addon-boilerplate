import { execSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import { readFileSync, unlinkSync, writeFileSync } from "node:fs";
import { createInterface } from "node:readline/promises";

/** @param {string} question */
async function readLine(question) {
	const rl = createInterface({ input: process.stdin, output: process.stdout });
	try {
		return (await rl.question(question)).trim();
	} finally {
		rl.close();
	}
}

/** @param {string} question */
async function ask(question) {
	while (true) {
		const answer = await readLine(question);
		if (answer) return answer;
		console.log("Please enter a value.");
	}
}

/**
 * @param {string} question
 * @param {boolean} defaultYes
 */
async function confirm(question, defaultYes) {
	while (true) {
		const answer =
			(await readLine(`${question} ${defaultYes ? "[Y/n]" : "[y/N]"} `)) ||
			(defaultYes ? "y" : "n");
		if (/^(y|yes|n|no)$/i.test(answer)) return /^y/i.test(answer);
		console.log("Please answer y or n.");
	}
}

const slug = await ask("Project slug (lowercase, hyphenated, e.g. my-addon): ");
const title = await ask("Pack name (e.g. My Add-On): ");
const desc = await ask("Pack description: ");

console.log(`
Continuing will update these files:
- package.json
- packs/bp/manifest.json
- packs/rp/manifest.json

It will also run these commands:
- npm install
- npm run format
`);

if (!(await confirm("Continue?", true))) process.exit();

/**
 * @param {string} relativePath
 * @param {(data: any) => void} update
 */
function updateJson(relativePath, update) {
	const path = new URL(relativePath, import.meta.url);
	const data = JSON.parse(readFileSync(path, "utf8"));
	update(data);
	writeFileSync(path, JSON.stringify(data, null, "\t") + "\n");
}

const rpUuid = randomUUID();

updateJson("../package.json", (pkg) => (pkg.name = slug));

console.log("Updated package.json");

updateJson("../packs/bp/manifest.json", (m) => {
	m.header.name = title;
	m.header.description = desc;
	m.header.uuid = randomUUID();
	for (const module of m.modules) module.uuid = randomUUID();
	m.dependencies.push({ uuid: rpUuid, version: [0, 1, 0] });
});

console.log("Updated BP manifest.json");

updateJson("../packs/rp/manifest.json", (m) => {
	m.header.name = title;
	m.header.description = desc;
	m.header.uuid = rpUuid;
	for (const module of m.modules) module.uuid = randomUUID();
});

console.log("Updated RP manifest.json");

const root = new URL("..", import.meta.url);
for (const command of ["npm install", "npm run format"]) {
	console.log(command);
	execSync(command, { cwd: root, stdio: "inherit" });
}

if (await confirm("Delete setup.js?", true)) {
	unlinkSync(new URL(import.meta.url));
	console.log("Deleted setup.js");
}

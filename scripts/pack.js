import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { zipSync } from "fflate";
import packageConfig from "../package.json" with { type: "json" };
import bpManifest from "../packs/bp/manifest.json" with { type: "json" };

/** @type {Record<string, Uint8Array>} */
const files = {};

/**
 * @param {string} sourceDir
 * @param {string} archiveDir
 */
function addPack(sourceDir, archiveDir) {
	for (const entry of readdirSync(sourceDir, { recursive: true, withFileTypes: true })) {
		if (!entry.isFile()) continue;
		const path = join(entry.parentPath, entry.name);
		// Zip paths always use forward slashes
		const archivePath = relative(sourceDir, path).replaceAll(sep, "/");
		files[`${archiveDir}/${archivePath}`] = readFileSync(path);
	}
}

addPack("packs/bp", `${packageConfig.name}-bp`);
addPack("packs/rp", `${packageConfig.name}-rp`);

const version = bpManifest.header.version.join(".");
const outputPath = join("dist", `${packageConfig.name}-${version}.mcaddon`);

mkdirSync("dist", { recursive: true });
writeFileSync(outputPath, zipSync(files));
console.log(`Created '${outputPath}'`);

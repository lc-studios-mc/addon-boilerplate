import { lstatSync, readlinkSync, symlinkSync, unlinkSync } from "node:fs";
import { join, resolve } from "node:path";
import packageConfig from "../package.json" with { type: "json" };

const envVarName = "COM_MOJANG";
const envVarValue = process.env[envVarName];

if (envVarValue === undefined || envVarValue.trim() === "") {
	console.error(`Set env var COM_MOJANG to the path of the com.mojang directory`);
	process.exit(1);
}

const comMojang = resolve(envVarValue);
const bpLinkPath = join(comMojang, "development_behavior_packs", `${packageConfig.name}-bp`);
const rpLinkPath = join(comMojang, "development_resource_packs", `${packageConfig.name}-rp`);
const bpLinkTarget = resolve("packs/bp");
const rpLinkTarget = resolve("packs/rp");

/**
 * @param {string} tag
 * @param {string} linkPath
 * @param {string} linkTarget
 * @returns true on success (including "nothing to do"), false if something is in the way.
 */
function createLink(tag, linkPath, linkTarget) {
	const stat = lstatSync(linkPath, { throwIfNoEntry: false });

	if (!stat) {
		symlinkSync(linkTarget, linkPath, "junction");
		console.log(`[${tag}] Created symlink: '${linkPath}' -> '${linkTarget}'`);
		return true;
	}

	if (!stat.isSymbolicLink()) {
		console.error(`[${tag}] Path is blocked: '${linkPath}'`);
		return false;
	}

	if (resolve(readlinkSync(linkPath)) === linkTarget) {
		console.log(`[${tag}] Symlink already exists and is valid`);
		return true;
	}

	unlinkSync(linkPath);
	symlinkSync(linkTarget, linkPath, "junction");
	console.log(`[${tag}] Updated symlink: '${linkPath}' -> '${linkTarget}'`);
	return true;
}

/**
 * @param {string} tag
 * @param {string} linkPath
 * @returns true on success (including "already gone"), false if something is in the way.
 */
function removeLink(tag, linkPath) {
	const stat = lstatSync(linkPath, { throwIfNoEntry: false });

	if (!stat) {
		console.log(`[${tag}] Symlink does not exist (or already removed): '${linkPath}'`);
		return true;
	}

	if (!stat.isSymbolicLink()) {
		console.error(`[${tag}] Something non-symlink exists: '${linkPath}'`);
		return false;
	}

	unlinkSync(linkPath);
	console.log(`[${tag}] Removed symlink: '${linkPath}'`);
	return true;
}

let errored = false;

const removeMode = process.argv[2] === "remove";
if (removeMode) {
	console.log("Removing symlinks...");

	if (!removeLink("BP", bpLinkPath)) {
		errored = true;
	}
	if (!removeLink("RP", rpLinkPath)) {
		errored = true;
	}

	process.exit(errored ? 1 : 0);
}

console.log("Creating symlinks...");

if (!createLink("BP", bpLinkPath, bpLinkTarget)) {
	errored = true;
}
if (!createLink("RP", rpLinkPath, rpLinkTarget)) {
	errored = true;
}

process.exit(errored ? 1 : 0);

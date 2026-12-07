import { readFileSync, writeFileSync, unlinkSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const file = new URL("../index.html", import.meta.url);
const html = readFileSync(file, "utf8");

function fail(message) {
  console.error(`VALIDATION FAILED: ${message}`);
  process.exit(1);
}

if (!/^<!doctype html>/i.test(html.trimStart())) fail("Missing HTML5 doctype.");
if (!/<html\b[^>]*\blang=["'][^"']+["']/i.test(html)) fail("The html element must declare a language.");
if (!/<title>[^<]+<\/title>/i.test(html)) fail("Missing page title.");
if (/window\.__CF\$cv\$params|cdn-cgi\/challenge-platform/i.test(html)) {
  fail("A Cloudflare challenge bootstrap was found in the app. Remove injected hosting code.");
}

const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)];
if (scripts.length === 0) fail("No script blocks found.");

const appScripts = [];
let jsonCount = 0;

for (const [, rawAttributes, body] of scripts) {
  const typeMatch = rawAttributes.match(/\btype=["']([^"']+)["']/i);
  const type = typeMatch?.[1]?.toLowerCase();

  if (/\bsrc\s*=/i.test(rawAttributes)) {
    fail("The app should remain self-contained; an external script src was found.");
  }

  if (type === "application/json") {
    try {
      JSON.parse(body);
      jsonCount += 1;
    } catch (error) {
      fail(`Invalid embedded JSON (${error.message}).`);
    }
  } else if (!type || type === "text/javascript" || type === "application/javascript") {
    if (body.trim()) appScripts.push(body);
  }
}

if (jsonCount < 4) fail(`Expected embedded data JSON blocks; found ${jsonCount}.`);
if (appScripts.length !== 1) fail(`Expected one application JavaScript block; found ${appScripts.length}.`);

const tempFile = join(tmpdir(), `wortgarten-check-${process.pid}.js`);
try {
  writeFileSync(tempFile, appScripts[0], "utf8");
  const result = spawnSync(process.execPath, ["--check", tempFile], { encoding: "utf8" });
  if (result.status !== 0) {
    console.error(result.stderr || result.stdout);
    fail("Application JavaScript syntax check failed.");
  }
} finally {
  try { unlinkSync(tempFile); } catch {}
}

console.log(`OK: HTML shell, ${jsonCount} embedded JSON payloads, and application JavaScript syntax.`);

import { cpSync, mkdirSync, rmSync, watch } from "node:fs";

const SOURCE = "extension";
const STATIC = ["popup.html", "popup.css", "icons", "_locales"];
const ENTRIES = ["background", "content", "popup"];
const DEV = process.argv.includes("--dev");

// Public half of the key that pins the Chromium extension ID to dbdjncakghcibcnjhldjijmljdhbhjcd,
// which the helper allows by exact origin. Unpacked loading needs no private key.
const CHROMIUM_KEY =
  "MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAs7U8iG6i4DiYsfGNMjnNkp7EnbMyVtdHz0CCLR+6qAmze+OrQeVwbjB/k3m9QFLkVnauGqqpkaqVgxKwcw7CUe9uSDwfMot4ju/2OBzPxVHea+Gj13AlQMWA2YkxHrfwpQm6nQUwCk8d/YdGQYx+dd51k0iebu6AzaVrue1ebM8y6k20MyiDkefE6vNfLfC50wePshEoU20UN/Hvdl1cNYtymFhhYicfyBPXef5DXPMNeJp7M8zxkUl8L/c6Wt62ot/wwe+B+DLhgGpLb9BMANwvzZ61AMVnF6hACGhMTq/AF0XrD2yFT3Hh6iRIgIizG6AyZoQFJIjClG0akOdohQIDAQAB";

type Manifest = Record<string, unknown>;

const TARGETS: Record<string, { out: string; manifest: (base: Manifest) => Manifest }> = {
  safari: { out: "extension/dist", manifest: (base) => base },
  chromium: {
    out: "extension/dist-chromium",
    manifest: ({ browser_specific_settings: _, ...base }) => ({ ...base, key: CHROMIUM_KEY }),
  },
};

async function buildAll(): Promise<void> {
  const base: Manifest = await Bun.file(`${SOURCE}/manifest.json`).json();
  for (const { out, manifest } of Object.values(TARGETS)) {
    rmSync(out, { recursive: true, force: true });
    mkdirSync(out, { recursive: true });
    for (const name of STATIC) cpSync(`${SOURCE}/${name}`, `${out}/${name}`, { recursive: true });
    await Bun.write(`${out}/manifest.json`, `${JSON.stringify(manifest(base), null, 2)}\n`);
    await Bun.build({
      entrypoints: ENTRIES.map((name) => `${SOURCE}/src/${name}.ts`),
      outdir: out,
      format: "iife",
      target: "browser",
      minify: !DEV,
      sourcemap: DEV ? "linked" : "none",
    });
  }
}

await buildAll();

if (DEV) {
  // Copying the static folders fires events on them, so only the TypeScript sources are watched;
  // restart after editing static files.
  let queue = Promise.resolve();
  watch(`${SOURCE}/src`, { recursive: true }, (_, file) => {
    queue = queue.then(buildAll).then(
      () => console.log(`rebuilt (${file})`),
      (error: unknown) => console.error(error),
    );
  });
}

import { cpSync, mkdirSync, rmSync, watch } from "node:fs";

const SOURCE = "extension";
const STATIC = ["popup.html", "popup.css", "icons", "_locales"];
const ENTRIES = ["background", "content", "popup"];
const DEV = process.argv.includes("--dev");

type Manifest = Record<string, unknown>;

const TARGETS: Record<string, { out: string; manifest: (base: Manifest) => Manifest }> = {
  safari: { out: "extension/dist", manifest: (base) => base },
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

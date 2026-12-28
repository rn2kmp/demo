import { cp, mkdir, stat } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";

const [publicDirectory, wasmDirectory] = process.argv.slice(2);
if (!publicDirectory) throw new Error("Specify a directory for the Compose resources.");

const require = createRequire(resolve("package.json"));
const manifest = require.resolve("react-native-shared/package.json");
const kotlinFiles = join(dirname(manifest), "web", "kotlin");

const resourceTree = join(kotlinFiles, "composeResources");
if (await stat(resourceTree).catch(error => {
  if (error.code === "ENOENT") return null;
  throw error;
})) {
  await cp(resourceTree, join(publicDirectory, "composeResources"), { recursive: true });
}

// Vite discovers the WASM through import.meta.url. Metro bundles the JS and leaves the WASM
// URL relative to its emitted scripts, so the Expo export needs the file in that directory.
if (wasmDirectory) {
  await mkdir(wasmDirectory, { recursive: true });
  await cp(join(kotlinFiles, "skiko.wasm"), join(wasmDirectory, "skiko.wasm"));
}

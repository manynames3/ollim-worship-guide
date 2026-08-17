import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const projectRoot = fileURLToPath(new URL("../", import.meta.url));
const clientDir = fileURLToPath(new URL("../dist/client/", import.meta.url));
const pagesDir = fileURLToPath(new URL("../dist/pages/", import.meta.url));
const serverDir = fileURLToPath(new URL("../dist/server/", import.meta.url));
const workerDeployConfig = fileURLToPath(
  new URL("../.wrangler/deploy/config.json", import.meta.url),
);

await rm(pagesDir, { force: true, recursive: true });
await mkdir(pagesDir, { recursive: true });
await cp(clientDir, pagesDir, { recursive: true });
await cp(serverDir, `${pagesDir}/server`, { recursive: true });

await writeFile(
  `${pagesDir}/_worker.js`,
  `import app from "./server/index.js";

export default {
  async fetch(request, env, context) {
    if (request.method === "GET" || request.method === "HEAD") {
      const assetResponse = await env.ASSETS.fetch(request);

      if (assetResponse.status !== 404) {
        return assetResponse;
      }
    }

    return app.fetch(request, env, context);
  },
};
`,
  "utf8",
);

// Vinext emits a Worker-specific deploy pointer that conflicts with the
// separate Pages configuration. The server bundle has already been copied into
// dist/pages/server, so the pointer can be discarded before invoking Pages
// tooling.
await rm(workerDeployConfig, { force: true });

console.log(`Prepared Cloudflare Pages output in ${pagesDir.replace(`${projectRoot}/`, "")}`);

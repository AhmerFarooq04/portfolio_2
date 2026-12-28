import { copyFileSync, cpSync, mkdtempSync, readdirSync, renameSync, rmSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { basename, join, sep } from "node:path";
import { fileURLToPath } from "node:url";

// A sibling of app/ can resolve the repository's npm dependencies on both platforms.
const root = fileURLToPath(new URL("../", import.meta.url));
const work = mkdtempSync(join(root, ".backup-"));
const inputs = [
  "app", "components", "config", "constants", "hooks", "lib", "public", "types",
  "package.json", "next.config.mjs", "postcss.config.mjs", "tailwind.config.ts", "tsconfig.json",
];

try {
  for (const input of inputs) {
    cpSync(join(root, input), join(work, input), {
      recursive: true,
      filter: path => path !== join(root, "app/api/space-image") &&
        !/^(\.env|\.git$|\.next$|node_modules$|out$)|\.(key|pem|tsbuildinfo)$/i.test(basename(path)),
    });
  }

  const env = { ...process.env, CLOUDFLARE_BACKUP: "true" };
  for (const key of Object.keys(env)) {
    if (/unsplash|^NEXT_PUBLIC_/i.test(key)) delete env[key];
  }
  const result = spawnSync(process.execPath, [join(root, "node_modules/next/dist/bin/next"), "build"], {
    cwd: work, env, stdio: "inherit",
  });
  if (result.error) throw result.error;
  if (result.status !== 0) {
    process.exitCode = result.status ?? 1;
  } else {
    // Next 16.2 requests dotted prefetch URLs for exported nested route segments.
    const exported = join(work, "out");
    for (const file of readdirSync(exported, { recursive: true })) {
      const parts = file.split(sep);
      const start = parts.findIndex(part => part.startsWith("__next."));
      if (start >= 0 && start < parts.length - 1 && file.endsWith(".txt")) {
        const alias = join(exported, ...parts.slice(0, start), parts.slice(start).join("."));
        copyFileSync(join(exported, file), alias);
      }
    }
    const output = join(root, "out");
    rmSync(output, { recursive: true, force: true });
    renameSync(exported, output);
  }
} finally {
  rmSync(work, { recursive: true, force: true, maxRetries: 3 });
}

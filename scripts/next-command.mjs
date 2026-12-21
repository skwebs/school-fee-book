import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const [command, ...forwardedArgs] = process.argv.slice(2);
const supportedCommands = new Set(["dev", "build"]);

if (!command || !supportedCommands.has(command)) {
  console.error(
    "Usage: node scripts/next-command.mjs <dev|build> [Next.js options]",
  );
  process.exit(1);
}

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const projectRoot = resolve(scriptDirectory, "..");
const nextCliPath = resolve(
  projectRoot,
  "node_modules",
  "next",
  "dist",
  "bin",
  "next",
);

if (!existsSync(nextCliPath)) {
  console.error(
    "Next.js CLI was not found. Run npm install from the project root first.",
  );
  process.exit(1);
}

const isTermux =
  Boolean(process.env.TERMUX_VERSION) ||
  (process.env.PREFIX ?? "").includes("/com.termux/files/usr") ||
  (process.env.HOME ?? "").includes("/com.termux/files/home");

const requestedBundler = (process.env.NEXT_BUNDLER ?? "auto").toLowerCase();
const supportedBundlers = new Set(["auto", "webpack", "turbopack"]);

if (!supportedBundlers.has(requestedBundler)) {
  console.error(
    'Invalid NEXT_BUNDLER value. Use "auto", "webpack", or "turbopack".',
  );
  process.exit(1);
}

const selectedBundler =
  requestedBundler === "auto"
    ? isTermux
      ? "webpack"
      : "turbopack"
    : requestedBundler;

const nextArgs = [
  nextCliPath,
  command,
  selectedBundler === "webpack" ? "--webpack" : "--turbopack",
  ...forwardedArgs,
];

console.log(
  `[next] Platform: ${isTermux ? "Termux / Android" : process.platform + " / " + process.arch}`,
);
console.log(`[next] Bundler: ${selectedBundler}`);

const child = spawn(process.execPath, nextArgs, {
  cwd: projectRoot,
  env: process.env,
  stdio: "inherit",
});

child.on("error", (error) => {
  console.error("[next] Failed to start Next.js:", error);
  process.exitCode = 1;
});

child.on("close", (code, signal) => {
  if (signal) {
    console.error(`[next] Next.js was terminated by signal ${signal}.`);
  }

  process.exitCode = signal ? 1 : (code ?? 1);
});

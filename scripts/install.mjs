import { spawnSync } from "node:child_process";

const npmCommand = process.env.npm_command;

// Keep normal `npm install` fast and avoid recursive installs.
if (npmCommand === "install") {
  process.exit(0);
}

const command = process.platform === "win32" ? "npm.cmd" : "npm";
const result = spawnSync(command, ["install", "--ignore-scripts"], {
  shell: process.platform === "win32",
  stdio: "inherit",
});

if (result.error) {
  throw result.error;
}

process.exit(result.status ?? 0);

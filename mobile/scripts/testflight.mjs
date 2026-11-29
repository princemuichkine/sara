import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const appRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const eas = path.join(appRoot, "node_modules", "eas-cli", "bin", "run");

function loadEnv(file) {
  if (!existsSync(file)) return;
  for (const line of readFileSync(file, "utf8").split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq < 1) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!process.env[key]) process.env[key] = value;
  }
}

loadEnv(path.join(appRoot, ".env"));
loadEnv(path.join(appRoot, ".env.local"));

const required = [
  ["EXPO_TOKEN", "Expo access token. Nomad does not commit one. Create it at https://expo.dev/accounts/lomiafrica/settings/access-tokens (or the account in EXPO_OWNER)."],
  ["APPLE_TEAM_ID", "Apple Developer Team ID. Nomad's native project uses QKMJV6597D (apps/ios/project.yml, DEVELOPMENT_TEAM)."],
  ["ASC_API_KEY_ID", "App Store Connect API key id. Nomad's eas.json submit.store.ios.ascApiKeyId is VY4NYZKML7."],
  ["ASC_API_KEY_ISSUER_ID", "App Store Connect issuer id. Nomad's eas.json uses 8368987c-32b2-43d6-82f1-2d0b57e1d131."],
  ["ASC_API_KEY_PATH", "Path to the .p8. Nomad points at ./.local/AuthKey_VY4NYZKML7.p8, which is gitignored and is not in the Nomad repo."],
  ["ASC_APP_ID", "Numeric Apple ID of the Sara record in App Store Connect. Create a new app. Nomad's 6814215629 is the Nomad listing (africa.lomi.pos) and must not be reused."],
];

const missing = required.filter(([key]) => !process.env[key]?.trim());
if (missing.length > 0) {
  console.error("TestFlight needs these values in mobile/.env.local (or the environment):\n");
  for (const [key, why] of missing) console.error(`${key}\n  ${why}\n`);
  process.exit(1);
}

const keyPath = path.resolve(appRoot, process.env.ASC_API_KEY_PATH);
if (!existsSync(keyPath)) {
  console.error(`App Store Connect API key file not found: ${keyPath}`);
  process.exit(1);
}
process.env.ASC_API_KEY_PATH = keyPath;
process.env.EXPO_APPLE_TEAM_ID = process.env.APPLE_TEAM_ID;
process.env.EXPO_ASC_KEY_ID = process.env.ASC_API_KEY_ID;
process.env.EXPO_ASC_ISSUER_ID = process.env.ASC_API_KEY_ISSUER_ID;
process.env.EXPO_ASC_API_KEY_PATH = keyPath;
process.env.EXPO_ASC_APP_ID = process.env.ASC_APP_ID;
process.env.EXPO_APPLE_TEAM_TYPE = process.env.EXPO_APPLE_TEAM_TYPE || "COMPANY";
process.env.EXPO_NO_CAPABILITY_SYNC = "1";
process.env.CI = process.env.CI || "1";

if (process.env.ASC_APP_ID === "6814215629") {
  console.error("ASC_APP_ID 6814215629 is the Nomad app. Create a Sara app in App Store Connect and use that numeric id.");
  process.exit(1);
}
if ((process.env.IOS_BUNDLE_ID || "mr.sara.app") === "africa.lomi.pos") {
  console.error("IOS_BUNDLE_ID africa.lomi.pos is Nomad. Sara uses mr.sara.app unless you register a different id.");
  process.exit(1);
}

function easBin() {
  if (existsSync(eas)) return [process.execPath, [eas]];
  return ["npx", ["--yes", "eas-cli@16"]];
}

function run(args) {
  const [cmd, prefix] = easBin();
  const result = spawnSync(cmd, [...prefix, ...args], {
    cwd: appRoot,
    stdio: "inherit",
    env: process.env,
  });
  if (result.status !== 0) process.exit(result.status ?? 1);
}

const appJson = readFileSync(path.join(appRoot, "app.json"), "utf8");
if (!appJson.includes('"projectId"')) {
  run(["init", "--non-interactive"]);
}

run([
  "build",
  "--platform",
  "ios",
  "--profile",
  "production",
  "--auto-submit",
  "--non-interactive",
]);

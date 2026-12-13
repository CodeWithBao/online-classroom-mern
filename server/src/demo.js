import { randomBytes } from "node:crypto";
import { lstat, mkdir, realpath } from "node:fs/promises";
import { dirname, isAbsolute, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";

process.env.JWT_SECRET ||= randomBytes(48).toString("hex");

const serverDirectory = dirname(fileURLToPath(import.meta.url));
const dataDirectory = resolve(serverDirectory, "../.data");
const configuredPath = process.env.DEMO_DB_PATH || "mongodb";
const dbPath = resolve(dataDirectory, configuredPath);
const relativePath = relative(dataDirectory, dbPath);

if (
  isAbsolute(configuredPath) ||
  configuredPath === "." ||
  configuredPath === ".." ||
  configuredPath.includes("/") ||
  configuredPath.includes("\\") ||
  relativePath === ".." ||
  relativePath.startsWith(`..${sep}`)
) {
  throw new Error(
    "DEMO_DB_PATH must point to a directory inside server/.data.",
  );
}

try {
  const dataStats = await lstat(dataDirectory);
  if (dataStats.isSymbolicLink()) {
    throw new Error("server/.data must not be a symbolic link.");
  }
} catch (error) {
  if (error.code !== "ENOENT") throw error;
  await mkdir(dataDirectory, { recursive: true });
}

try {
  const dbStats = await lstat(dbPath);
  if (dbStats.isSymbolicLink()) {
    throw new Error("DEMO_DB_PATH must not be a symbolic link.");
  }
} catch (error) {
  if (error.code !== "ENOENT") throw error;
  await mkdir(dbPath, { recursive: true });
}

const realDataDirectory = await realpath(dataDirectory);
const realDbPath = await realpath(dbPath);
const realRelativePath = relative(realDataDirectory, realDbPath);
if (
  realRelativePath === ".." ||
  realRelativePath.startsWith(`..${sep}`) ||
  isAbsolute(realRelativePath)
) {
  throw new Error(
    "DEMO_DB_PATH must resolve to a directory inside server/.data.",
  );
}

const lockPath = join(realDbPath, "mongod.lock");
try {
  // A clean MongoDB shutdown leaves an empty lock file. MongoDB still
  // acquires its own exclusive lock when opening the directory.
  const lock = await lstat(lockPath);
  if (!lock.isFile() || lock.size > 0)
    throw new Error(
      `The demo database has a MongoDB lock file at ${lockPath}. Confirm no MongoDB process is using this directory, then choose another DEMO_DB_PATH under server/.data or resolve the stale lock manually. The lock and database files were not changed.`,
    );
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}

let mongo;
try {
  mongo = await MongoMemoryServer.create({
    instance: {
      args: process.platform === "linux" ? ["--nounixsocket"] : [],
      dbPath,
      storageEngine: "wiredTiger",
      dbName: "classroom",
    },
  });
} catch (error) {
  const message = error?.message || String(error);

  if (/DBPathInUse|lock file.*being used/i.test(message)) {
    throw new Error(
      `The demo database is already in use at ${dbPath}. Stop the existing demo process before reusing this directory, or set DEMO_DB_PATH to a new directory under server/.data. Existing files were not changed.`,
      { cause: error },
    );
  } else if (
    /code 62|exit code 62|data files? .*incompatible|incompatible.*data files?|UPGRADE PROBLEM|featureCompatibilityVersion|WiredTiger.*(unsupported|incompatible)/i.test(
      message,
    )
  ) {
    throw new Error(
      `MongoDB cannot open the existing demo data at ${dbPath} with this binary. The data was not removed. To start with a separate empty demo database, set DEMO_DB_PATH to a new directory under server/.data after confirming the original data should be preserved.`,
      { cause: error },
    );
  } else {
    throw error;
  }
}

const { config } = await import("./config.js");
const { default: app } = await import("./app.js");
const { seed } = await import("./seed.js");

await mongoose.connect(mongo.getUri(), { dbName: "classroom" });
await seed();

const server = app.listen(config.port, () =>
  console.log(
    `Demo ready: http://localhost:${config.port}\nadmin@classroom.local / teacher@classroom.local / student@classroom.local\nPassword: Classroom@123`,
  ),
);

let stopping = false;
async function close() {
  if (stopping) return;
  stopping = true;
  server.close(async () => {
    await mongoose.disconnect();
    await mongo.stop({ doCleanup: false, force: false });
    process.exit(0);
  });
}

process.on("SIGINT", close);
process.on("SIGTERM", close);

import type { NextConfig } from "next";
import { basename, dirname, resolve } from "node:path";

const preview = process.env.ROOTBYYASH_LOCAL_PREVIEW === "1";
const cwd = process.cwd();

if (preview && (process.env.CI || process.env.GITHUB_ACTIONS ||
    basename(dirname(cwd)) !== ".local-preview" || !basename(cwd).startsWith("build-"))) {
  throw new Error("Local preview builds must run through npm run preview:build outside CI.");
}

const devHostname = process.env.NODE_ENV === "development"
  ? process.env.ROOTBYYASH_DEV_HOSTNAME?.trim()
  : undefined;

if (devHostname && !/^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)*$/i.test(devHostname)) {
  throw new Error("ROOTBYYASH_DEV_HOSTNAME must be one hostname or IPv4 address, without a scheme, port, or wildcard.");
}

const nextConfig: NextConfig = {
  ...(preview && { turbopack: { root: resolve(cwd, "../..") } }),
  ...(devHostname && { allowedDevOrigins: [devHostname.toLowerCase()] }),
  output: "export",
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
};

export default nextConfig;

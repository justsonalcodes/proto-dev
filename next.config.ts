import type { NextConfig } from "next";
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";

// This app lives inside a monorepo where a parent-level lockfile exists.
// Pin Turbopack's root to this project so Next.js doesn't infer the wrong
// workspace root (silences the "multiple lockfiles" build warning).
const projectRoot = dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  turbopack: {
    root: projectRoot,
  },
};

export default nextConfig;

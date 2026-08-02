import { defineConfig } from "prisma/config";

// Replaces the deprecated `package.json#prisma` block. The database URL is not
// configured here on purpose: it lives in the datasource block of the schema,
// so the CLI and the server always agree on which file they are talking to.
export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    // Prisma spawns this without the workspace bin directory on PATH, so the
    // binary is resolved through pnpm rather than by bare name.
    seed: "pnpm exec tsx prisma/seed.ts",
  },
});

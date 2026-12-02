import { defineConfig } from 'tsup';
import path from 'path';

export default defineConfig({
  entry: ['index.ts'],
  format: ['esm'],
  target: 'node18',
  outDir: 'dist',
  clean: true,
  // @prisma/client is resolved from the root node_modules at runtime
  // (where prisma generate places the generated client)
  external: ['@prisma/client'],
  // CommonJS dependencies bundled into this ESM output (gray-matter, which
  // the skill catalog uses to read frontmatter) call require() for Node
  // built-ins; give them a real require.
  banner: {
    js: "import { createRequire as __quiverCreateRequire } from 'module'; const require = __quiverCreateRequire(import.meta.url);",
  },
  esbuildOptions(options) {
    // Resolve @/ path alias to the repo root so imports from lib/db/* work
    options.alias = {
      '@': path.join(process.cwd(), '..'),
    };
  },
});

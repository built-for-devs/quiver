/** @type {import('next').NextConfig} */
const nextConfig = {
  // The Docker image sets NEXT_OUTPUT=standalone to ship a self-contained
  // server (.next/standalone/server.js). It stays off everywhere else: Vercel
  // ignores the folder and Netlify's adapter turns it on by itself.
  ...(process.env.NEXT_OUTPUT === 'standalone' ? { output: 'standalone' } : {}),
  experimental: {
    // The vendored Artemis catalog (/skills) is read at runtime with fs, and
    // some routes reach it through a computed path the file tracer cannot
    // follow. List every route that serves it so deployments ship it;
    // scripts/check-skills-traced.mjs fails the build when one traces none.
    outputFileTracingIncludes: {
      '/api/mcp': ['./skills/**/*'],
      '/api/skills': ['./skills/**/*'],
      '/api/skills/[id]': ['./skills/**/*'],
      '/api/skills/[id]/toggle': ['./skills/**/*'],
      '/api/skills/install': ['./skills/**/*'],
      '/api/settings/skills': ['./skills/**/*'],
      '/api/sessions/stream': ['./skills/**/*'],
      '/api/sessions/skills': ['./skills/**/*'],
    },
  },
  webpack(config) {
    // mcp/tools/*.ts files use ESM-style .js imports (e.g. '../lib/response.js')
    // which TypeScript resolves to the .ts source. Next.js webpack needs the same
    // alias so it can follow the import chain from app/api/mcp/route.ts.
    config.resolve.extensionAlias = {
      ...config.resolve.extensionAlias,
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
    };
    return config;
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          { key: 'X-DNS-Prefetch-Control', value: 'on' },
        ],
      },
    ];
  },
};

export default nextConfig;

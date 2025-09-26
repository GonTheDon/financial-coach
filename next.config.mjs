import { createRequire } from 'module';
const require = createRequire(import.meta.url);

const nextConfig = {
  experimental: {
    serverActions: {
      allowedOrigins: ['*']
    }
  },
  eslint: {
    dirs: ['app', 'components', 'lib', 'hooks', 'tests']
  },
  typescript: {
    ignoreBuildErrors: false
  }
};

export default nextConfig;

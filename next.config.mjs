import { createRequire } from 'module';

const require = createRequire(import.meta.url);

/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        domains: ['localhost', '192.168.12.158'],
    },
};

export default nextConfig;

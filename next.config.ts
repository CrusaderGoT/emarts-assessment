import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    /* config options here */
    reactCompiler: true,
    images: {
        unoptimized: true, // to allow external images (not set in allowed) in production
    },
};

export default nextConfig;

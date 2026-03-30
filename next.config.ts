import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 1. إعدادات Webpack (ضرورية جداً لنجاح رفع الموقع Production Build)
  webpack: (config) => {
    config.module.rules.push({
      test: /\.(glsl|vs|fs|vert|frag)$/,
      type: "asset/source",
    });
    return config;
  },

  // 2. إعدادات Next.js التجريبية (Turbopack + React Compiler)
  experimental: {
    reactCompiler: true,
    turbo: {
      rules: {
        "*.{glsl,vs,fs,vert,frag}": {
          loaders: ["raw-loader"],
          as: "*.js",
        },
      },
    },
  },
};

export default nextConfig;
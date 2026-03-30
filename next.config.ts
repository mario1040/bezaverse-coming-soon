import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // السطر ده هو سر النجاح
  images: {
    unoptimized: true, // عشان كلوفلير يعرض الصور بدون مشاكل
  },
  turbopack: {
    rules: {
      "*.{glsl,vs,fs,vert,frag}": {
        loaders: ["raw-loader"],
        as: "*.js",
      },
    },
  },
  reactCompiler: true,
};

export default nextConfig;
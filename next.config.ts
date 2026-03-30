import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // أضف السطر ده عشان كلاودفلير يرفع الملفات كـ Static
  output: 'export', 
  
  // السطر ده مهم عشان لو فيه صور مستخدمة بـ next/image
  images: {
    unoptimized: true,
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
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "framerusercontent.com" },
      { protocol: "https", hostname: "**.framerusercontent.com" },
      { protocol: "https", hostname: "i.vimeocdn.com" },
      { protocol: "https", hostname: "embed-ssl.wistia.com" },
      { protocol: "https", hostname: "fast.wistia.com" },
      { protocol: "https", hostname: "embedwistia-a.akamaihd.net" },
    ],
  },
};

export default nextConfig;

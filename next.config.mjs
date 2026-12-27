/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async headers() {
    const cache = [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=2592000" }];
    return ["/me/:path*", "/case/:path*", "/covers/:path*", "/logos/:path*", "/fonts/:path*"].map((source) => ({ source, headers: cache }))
      // the screen boards are always checked first: a kept copy, or a kept error, would show in place of the screens
      .concat({ source: "/case/:dir/:file(.+\\.html)", headers: [{ key: "Cache-Control", value: "public, max-age=0, must-revalidate" }] });
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "picsum.photos" }
    ]
  }
};

export default nextConfig;

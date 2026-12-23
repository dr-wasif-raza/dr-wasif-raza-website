import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  // Patient Stories was removed (NMC advertising guidelines, 6 Oct 2026: no testimonials).
  async redirects() {
    return [{ source: "/patient-stories", destination: "/about-dr-wasif-raza", permanent: false }];
  },
};

export default nextConfig;

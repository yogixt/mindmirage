import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hide the Next.js dev-tools badge on localhost (production never shows it)
  devIndicators: false,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "d8j0ntlcm91z4.cloudfront.net" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  async redirects() {
    return [
      // Canonical domain: send www.mindmirageindia.com → mindmirageindia.com
      // so OAuth callback URIs always match the authorized redirect URI.
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.mindmirageindia.com",
          },
        ],
        destination: "https://mindmirageindia.com/:path*",
        permanent: true,
      },
      // Revisions v2 (Dec 2026): the brief's URLs point at the existing pages,
      // which keep their ranked URLs.
      { source: "/offerings", destination: "/programs", permanent: true },
      { source: "/about", destination: "/about-us", permanent: true },
      { source: "/reach-us", destination: "/contact", permanent: true },
      { source: "/brahmavadini", destination: "/vageshwari", permanent: true },
      { source: "/yoga-sutras", destination: "/programs/sankhya-darshan", permanent: true },
      // Collaboration removed; Publications takes its place.
      { source: "/collaboration", destination: "/publications", permanent: true },
      // Blog renamed to Articles.
      { source: "/blog", destination: "/articles", permanent: true },
      { source: "/blog/:slug", destination: "/articles/:slug", permanent: true },
      // Ashtanga Hridayam Series 03 retired; the recorded course replaces it.
      { source: "/ashtanga-hridayam", destination: "/programs/ayurveda", permanent: true },
      // Western Philosophy 1-on-1 retired.
      { source: "/programs/1on1-western-philosophy", destination: "/programs", permanent: true },
      // Counselling merged into Consultation.
      {
        source: "/counselling/:path*",
        destination: "/consultation",
        permanent: true,
      },
      // Yoga Sūtras merged into the Sānkhya Darśan + Yoga Sūtras course.
      {
        source: "/programs/yoga-sutras",
        destination: "/programs/sankhya-darshan",
        permanent: true,
      },
      // 1-on-1 Guided Meditation retired — replaced by the 3-level Meditation course.
      {
        source: "/programs/1on1-guided-meditation",
        destination: "/programs/meditation",
        permanent: true,
      },
      // 1-on-1 Āyurveda retired — replaced by the Ayurveda (Aṣṭāṅga Hṛdayam) course.
      {
        source: "/programs/1on1-ayurveda",
        destination: "/programs/ayurveda",
        permanent: true,
      },
      // Contemplation 1-on-1 retired.
      {
        source: "/programs/1on1-contemplation",
        destination: "/programs",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

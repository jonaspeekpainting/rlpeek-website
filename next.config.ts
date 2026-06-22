import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  experimental: {
    optimizePackageImports: ["@mantine/core", "@mantine/hooks", "@tabler/icons-react"],
  },
  async redirects() {
    // Application-level fallback. Primary redirect is in Amplify customRules.
    const wwwRedirect = {
      source: "/:path*",
      has: [{ type: "host" as const, value: "rlpeekpainting.com" }],
      destination: "https://www.rlpeekpainting.com/:path*",
      permanent: true,
    };

    // Stale/off-topic blog articles removed from the content library.
    const staleArticleRedirects = [
      "paint-color-trends-for-2018",
      "coastal-color-fading-how-salt-air-impacts-exterior-paint-and-what-you-can-do-about-it",
      "tips-for-your-little-interior-painting-artist",
      "color-analysis-what-works-best-for-selling-your-home",
      "how-to-prepare-for-your-professional-interior-painting",
      "3-signs-its-time-to-update-your-exterior-paint-this-spring",
      "during-remodeling-when-do-you-paint-and-other-important-question",
      "not-all-painting-contractors-are-the-same-watching-for-red-flags",
      "how-to-choose-the-colors-for-your-interior-painting-project",
      "why-you-should-use-a-professional-painting-company",
      "5-tips-for-the-perfect-interior-paint-job",
    ].map((slug) => ({
      source: `/home-painting-tips/${slug}`,
      destination: "/home-painting-tips",
      permanent: true,
    }));

    const localServiceRedirects = [
      { source: "/painting-estimate", destination: "/contact-us", permanent: true },
      { source: "/interior-painting", destination: "/services/interior-services/painting", permanent: true },
      { source: "/exterior-painting", destination: "/services/exterior-services/painting", permanent: true },
    ];

    const parkCityAreaRedirect = {
      source: "/house-painting-in-park-city-ut",
      destination: "/service-areas/park-city-ut-painting",
      permanent: true,
    };

    return [wwwRedirect, parkCityAreaRedirect, ...localServiceRedirects, ...staleArticleRedirects];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-DNS-Prefetch-Control",
            value: "on",
          },
        ],
      },
      {
        source: "/_next/static/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "rl-peek-public-resources.s3.us-east-1.amazonaws.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "www.rlpeekpainting.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;

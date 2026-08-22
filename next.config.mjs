/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        // Replace with your Supabase project ref once you have it,
        // e.g. abcdefghijk.supabase.co
        hostname: "**.supabase.co",
      },
    ],
  },
};

export default nextConfig;

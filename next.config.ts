import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Ship the knowledge base file with the serverless function on Vercel.
  outputFileTracingIncludes: { "/api/chat": ["./knowledge/**/*"] },
};

export default nextConfig;

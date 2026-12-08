import type { NextConfig } from "next";

// Static pages plus one tiny function (/api/pay-options) that reads the visitor's country.
const config: NextConfig = { images: { unoptimized: true }, poweredByHeader: false };
export default config;

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true, // هذا السطر هو الأهم
  },
}

module.exports = nextConfig

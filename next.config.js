const toHome = [
  '/advise',
  '/develop',
  '/train',
  '/team',
  '/team/mario-galla',
  '/references',
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      ...toHome.map((source) => ({
        source,
        destination: '/',
        permanent: true,
      })),
      { source: '/about', destination: '/#about', permanent: true },
      { source: '/contact', destination: '/#contact', permanent: true },
    ];
  },
};

module.exports = nextConfig;

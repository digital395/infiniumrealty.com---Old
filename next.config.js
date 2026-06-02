/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects(){
    return[
      {
        source: '/projects/central-16',
        destination: '/projects/4bhk-villas-for-sale-coimbatore-central-16',
        permanent: true
      },
      {
        source: '/projects/crimson-crest',
        destination: '/projects/crimson-crest-2-3bhk-apartments-peelamedu-coimbatore',
        permanent: true
      },
      {
        source: '/projects/infinium-sky-9',
        destination: '/projects/infinium-sky-9-luxury-2-3bhk-apartments-coimbatore',
        permanent: true
      },
      {
        source: '/blogs/concept-to-reality',
        destination: '/blogs/launching-central-16-all-things-you-need-to-know',
        permanent: true
      },
      {
        source: '/blogs/top-reasons-to-invest-in-coimbatore',
        destination: '/blogs/reasons-to-invest-in-coimbatore-prime-location',
        permanent: true
      },
      {
        source: '/blogs/home-loan-in-india',
        destination: '/blogs/benefits-of-home-loans-in-india',
        permanent: true
      },
      {
        source: '/career',
        destination: '/careers',
        permanent: true
      },
      {
        source: '/contact',
        destination: '/contact-us',
        permanent: true
      },
    ]
  },
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'd3nn873nee648n.cloudfront.net',
        port: '',
        pathname: '/**',
      },
    ],
  }
}

module.exports = nextConfig

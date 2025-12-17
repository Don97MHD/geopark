// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    images: {
      // لا نحتاج إلى 'remotePatterns' أو 'domains' عند استخدام صور محلية فقط.
      // إذا كنت تخطط لاستخدام صور خارجية في المستقبل، أضف نطاقاتها هنا.
      // remotePatterns: [
      //   {
      //     protocol: 'https',
      //     hostname: 'example.com',
      //     port: '',
      //     pathname: '/**',
      //   },
      // ],
      // 'dangerouslyAllowSVG' لم يعد مطلوباً أيضاً إذا كانت جميع الصور محلية وتنسيقها PNG/JPG.
      // dangerouslyAllowSVG: true, // إزالة هذا في بيئة الإنتاج إذا لم تكن تستخدم SVGs
    },
    async redirects() {
      return [
        // Redirects for old PDF links (example mappings)
        {
          source: '/.cm4all/uproc.php/0/Bentonit.pdf',
          destination: '/Geologi-i-Sk-ne/ordovicium', // Assuming Bentonit is related to Ordovicium
          permanent: true,
        },
        {
          source: '/.cm4all/uproc.php/0/Br%C3%B6sarps-backar.pdf',
          destination: '/platser/brosarps-backar',
          permanent: true,
        },
        {
          source: '/.cm4all/uproc.php/0/Diabaser.pdf',
          destination: '/Geologi-i-Sk-ne/diabaser',
          permanent: true,
        },
        {
          source: '/.cm4all/uproc.php/0/Stenkol.pdf',
          destination: '/Geologi-i-Sk-ne/stenkol',
          permanent: true,
        },
        {
          source: '/.cm4all/uproc.php/0/Kvarnsten.pdf',
          destination: '/platser/kvarnsten',
          permanent: true,
        },
        {
          source: '/.cm4all/uproc.php/0/Projektpresentation-Geopark%20Sk%C3%A5ne2.pdf',
          destination: '/samarbeten/projekt',
          permanent: true,
        },
        // Redirects for old /index.php pages or variations (example mappings)
        {
          source: '/Geologi-i-Sk-ne/index.php',
          destination: '/Geologi-i-Sk-ne',
          permanent: true,
        },
        // Redirects for old top-level pages if their paths or cases changed (example mappings)
        // Note: If the old URL was e.g., /Kontakt/ and new is /kontakt/, Next.js handles case insensitivity
        // but explicit redirect is safer if the old URL had a trailing slash AND the new doesn't, or vice-versa,
        // or if there were other parameters.
        {
          source: '/Kontakta-oss/', // Example: if old contact was this path
          destination: '/kontakt',
          permanent: true,
        },
        // These are already clean but included for completeness if they ever varied slightly
        {
          source: '/Geoforum-Sk-ne/',
          destination: '/Geoforum-Sk-ne',
          permanent: true,
        },
        {
          source: '/Vad-aer-en-geopark/',
          destination: '/vad-ar-en-geopark',
          permanent: true,
        },
        {
          source: '/Samarbeten/Geoforum-Sk-ne/', // Assuming this old path should go to the top-level Geoforum page
          destination: '/Geoforum-Sk-ne',
          permanent: true,
        },
        // Ensure all other specific old paths from your list are covered.
        // Note: Parameters like "?cdp=a&_=17544c9a4b8" are automatically ignored by 'source' in Next.js redirects
        // if not explicitly captured. So '/.cm4all/uproc.php/0/Bentonit.pdf' will redirect all variations.
      ];
    },
  };
  
  module.exports = nextConfig;
  
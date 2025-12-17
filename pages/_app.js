// pages/_app.js
// This file is the main entry point for the Next.js application.
// Here, global CSS files are imported.

import '../styles/globals.css'; // Import global Tailwind CSS styles

function MyApp({ Component, pageProps }) {
  return <Component {...pageProps} />;
}

export default MyApp;

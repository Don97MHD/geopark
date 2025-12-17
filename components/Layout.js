// components/Layout.js
// This component provides a common structure for all pages (header, footer, navigation bar).
// UPDATED: Added disclaimer in footer clarifying ownership by Neronet Academy AB.

import Head from 'next/head'; // To use <head> elements
import Link from 'next/link'; // For internal Next.js links
import { useState } from 'react'; // To manage component state (for mobile menu)

const Layout = ({ children, title, description, schema }) => {
  // State to manage the visibility of the mobile navigation menu
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Function to toggle the mobile menu state
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-text font-inter">
      {/* Head section for SEO and meta data */}
      <Head>
        <title>{title || "Geopark Skåne - Din Guide till Skånes Geologi"}</title>
        <meta name="description" content={description || "En fristående guide till det unika geologiska och naturliga arvet i Skåne, Sverige."} />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="icon" href="/favicon.ico" /> {/* You can add a favicon here */}
        <meta httpEquiv="Content-Language" content="sv" /> {/* Explicitly set language */}

        {/* Schema Markup (JSON-LD) */}
        {schema && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        )}
      </Head>

      {/* Header */}
      <header className="bg-primary shadow-md p-4 sticky top-0 z-50 rounded-b-lg">
        <nav className="container mx-auto flex flex-col md:flex-row justify-between items-center relative">
          {/* Logo/Site Title */}
          <Link href="/" className="text-white text-3xl font-bold rounded-lg px-3 py-2 hover:bg-primary-dark transition duration-300 z-20">
            Geopark Skåne
          </Link>

          {/* Mobile menu toggle button (Hamburger icon) */}
          <button
            onClick={toggleMenu}
            className="md:hidden text-white focus:outline-none focus:ring-2 focus:ring-secondary p-2 rounded-md absolute top-4 right-4 z-20"
            aria-label={isMenuOpen ? "Stäng meny" : "Öppna meny"}
          >
            {isMenuOpen ? (
              // Close icon (X)
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            ) : (
              // Hamburger icon
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
              </svg>
            )}
          </button>

          {/* Navigation links - hidden by default on small screens, shown when menu is open */}
          {/* On medium screens and up, it's always flex (row) */}
          <ul
            className={`
              ${isMenuOpen ? 'flex' : 'hidden'}
              md:flex flex-col md:flex-row gap-4 mt-4 md:mt-0 w-full md:w-auto
              bg-primary md:bg-transparent absolute md:static top-full left-0
              shadow-lg md:shadow-none p-4 md:p-0 rounded-b-lg md:rounded-none
              z-10 items-center md:items-center
            `}
          >
            <li>
              <Link href="/" className="text-white hover:text-secondary transition duration-300 text-lg md:text-xl rounded-md px-3 py-2 hover:bg-primary-dark w-full text-center block" onClick={() => setIsMenuOpen(false)}>
                Startsida
              </Link>
            </li>
            <li>
              {/* Updated link href to reflect new folder name */}
              <Link href="/Geologi-i-Sk-ne" className="text-white hover:text-secondary transition duration-300 text-lg md:text-xl rounded-md px-3 py-2 hover:bg-primary-dark w-full text-center block" onClick={() => setIsMenuOpen(false)}>
                Geologi i Skåne
              </Link>
            </li>
            <li>
              <Link href="/platser/brosarps-backar" className="text-white hover:text-secondary transition duration-300 text-lg md:text-xl rounded-md px-3 py-2 hover:bg-primary-dark w-full text-center block" onClick={() => setIsMenuOpen(false)}>
                Brösarps Backar
              </Link>
            </li>
             <li>
              <Link href="/vad-ar-en-geopark" className="text-white hover:text-secondary transition duration-300 text-lg md:text-xl rounded-md px-3 py-2 hover:bg-primary-dark w-full text-center block" onClick={() => setIsMenuOpen(false)}>
                Vad är en Geopark?
              </Link>
            </li>
            <li>
              {/* Updated link href to reflect new folder name */}
              <Link href="/Geoforum-Sk-ne" className="text-white hover:text-secondary transition duration-300 text-lg md:text-xl rounded-md px-3 py-2 hover:bg-primary-dark w-full text-center block" onClick={() => setIsMenuOpen(false)}>
                Geoforum Skåne
              </Link>
            </li>
            <li>
              <Link href="/samarbeten" className="text-white hover:text-secondary transition duration-300 text-lg md:text-xl rounded-md px-3 py-2 hover:bg-primary-dark w-full text-center block" onClick={() => setIsMenuOpen(false)}>
                Samarbeten
              </Link>
            </li>
            <li>
              <Link href="/kontakt" className="text-white hover:text-secondary transition duration-300 text-lg md:text-xl rounded-md px-3 py-2 hover:bg-primary-dark w-full text-center block" onClick={() => setIsMenuOpen(false)}>
                Kontakt
              </Link>
            </li>
          </ul>
        </nav>
      </header>

      {/* Main content area */}
      <main className="flex-grow container mx-auto p-4 md:p-8">
        {children}
      </main>

      {/* Footer - Updated with Disclaimer and Neronet Academy AB ownership */}
      <footer className="bg-primary text-white p-6 mt-8 rounded-t-lg">
        <div className="container mx-auto text-center">
          
          {/* Legal Disclaimer Section */}
          <div className="mb-6 px-4 py-2 border-b border-white/20">
            <p className="text-sm md:text-base italic opacity-90">
              "Geopark Skåne" är en fristående informationssida och reseguide som drivs av <strong>Neronet Academy AB</strong>. 
              Vi är inte anslutna till Lunds universitet, SGU eller tidigare projektägare.
            </p>
          </div>

          <p>&copy; {new Date().getFullYear()} Neronet Academy AB. Alla rättigheter förbehållna.</p>
          
          <div className="flex justify-center gap-4 mt-3">
            {/* Updated footer links to new pages */}
            <Link href="/integritetspolicy" className="hover:text-secondary transition duration-300">
              Integritetspolicy
            </Link>
            <Link href="/anvandarvillkor" className="hover:text-secondary transition duration-300">
              Användarvillkor
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
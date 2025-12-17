// pages/kontakt.js
// This page provides contact information and a simple contact form.
// UPDATED: Disassociated from Lund University/GeFo. Now reflects Neronet Academy AB.

import Layout from '../components/Layout';
import Link from 'next/link';

const ContactPage = () => {
  // Schema Markup for ContactPage
  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "Kontakt - Geopark Skåne Guide",
    "description": "Kontakta redaktionen för Geopark Skåne - din fristående guide till Skånes natur och geologi.",
    "url": "https://www.geoparkskane.se/kontakt/",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.geoparkskane.se/kontakt/"
    }
  };

  return (
    <Layout
      title="Kontakt - Geopark Skåne Guide"
      description="Har du frågor eller tips till vår besöksguide? Kontakta Neronet Academy AB här."
      schema={contactSchema}
    >
      <h1 className="text-4xl md:text-5xl font-bold text-primary mb-8 text-center">
        Kontakta Oss
      </h1>

      <section className="bg-white p-6 rounded-lg shadow-lg mb-8 max-w-4xl mx-auto">
        <div className="bg-blue-50 border-l-4 border-accent p-4 mb-6">
          <p className="text-sm text-lightText">
            <strong>Observera:</strong> Denna webbplats är en <strong>fristående informationsguide</strong> och reseportal om Skånes geologi. Vi är inte anslutna till Lunds universitet, SGU eller den tidigare föreningen GeFo Skåne.
          </p>
        </div>

        <p className="text-lg leading-relaxed text-lightText mb-6 text-center">
          Vi vill gärna höra dina åsikter och tips! Har du besökt ett spännande <strong>utflyktsmål i Skåne</strong> som vi borde skriva om, eller har du frågor om innehållet på webbplatsen? Tveka inte att höra av dig till oss.
        </p>

        <div className="grid md:grid-cols-2 gap-8 mt-8">
          <div>
            <h2 className="text-2xl font-bold text-accent mb-4">Kontaktinformation</h2>
            <p className="text-lg text-lightText mb-2">
              <strong>E-post:</strong> <Link href="mailto:info@geoparkskane.se" className="text-primary hover:underline">info@geoparkskane.se</Link>
            </p>
            
            <div className="mt-6">
              <h3 className="text-xl font-bold text-text mb-2">Webbplatsen drivs av:</h3>
              <p className="text-lg text-lightText">
                <strong>Neronet Academy AB</strong><br />
                Hagavägen 76A<br />
                784 40 Borlänge<br />
                Sverige
              </p>
            </div>

            <p className="text-lg text-lightText mt-4">
              Vi strävar efter att svara på alla förfrågningar via e-post inom 2-3 arbetsdagar.
            </p>
            
            {/* Social Media Links - Kept generic */}
            <div className="flex gap-4 mt-6">
              <Link href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-blue-500 transition duration-300">
                <span className="sr-only">Facebook</span>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" className="h-8 w-8 fill-current"><path d="M504 256C504 119 393 8 256 8S8 119 8 256c0 123.78 90.69 226.38 209.25 245V347H167v-84h40v-43.2C207 151.85 240.23 119 281.33 119c25.33 0 46.58 4.5 46.58 4.5v49.27h-27.2c-15.11 0-19.16 9.38-19.16 18.73V263h47.7l-7.68 84h-40.02v149C413.31 482.38 504 375 504 256z"/></svg>
              </Link>
              <Link href="https://twitter.com/" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-blue-400 transition duration-300">
                <span className="sr-only">Twitter</span>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" className="h-8 w-8 fill-current"><path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.5 106 464H35.2L200.7 275.5 26.5 48H148.8L256 200.6 389.2 48zM364.5 423.7l-35.7-46.7L109.8 86.8H140l200.4 262.3 35.7 46.7L364.5 423.7z"/></svg>
              </Link>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-accent mb-4">Skicka ett meddelande</h2>
            <form className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-lightText text-sm font-bold mb-2">Namn:</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="shadow appearance-none border rounded-lg w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Ditt namn"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-lightText text-sm font-bold mb-2">E-post:</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="shadow appearance-none border rounded-lg w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Din e-postadress"
                  required
                />
              </div>
              <div>
                <label htmlFor="subject" className="block text-lightText text-sm font-bold mb-2">Ämne:</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  className="shadow appearance-none border rounded-lg w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Vad gäller saken?"
                  required
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-lightText text-sm font-bold mb-2">Meddelande:</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  className="shadow appearance-none border rounded-lg w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Skriv ditt meddelande här..."
                  required
                ></textarea>
              </div>
              <button
                type="submit"
                className="bg-primary text-white hover:bg-green-700 px-6 py-3 rounded-full text-lg font-semibold shadow-md transition duration-300 transform hover:scale-105 w-full md:w-auto"
              >
                Skicka
              </button>
            </form>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ContactPage;
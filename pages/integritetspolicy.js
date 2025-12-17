// pages/integritetspolicy.js
// This page contains the Privacy Policy.
// UPDATED: Defined Neronet Academy AB as the Data Controller (Personuppgiftsansvarig).

import Layout from '../components/Layout';
import Link from 'next/link';

const IntegritetspolicyPage = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Integritetspolicy - Geopark Skåne Guide",
    "description": "Integritetspolicy för webbplatsen geoparkskane.se som drivs av Neronet Academy AB.",
    "url": "https://www.geoparkskane.se/integritetspolicy/",
    "publisher": {
      "@type": "Organization",
      "name": "Neronet Academy AB"
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.geoparkskane.se/integritetspolicy/"
    }
  };

  return (
    <Layout
      title="Integritetspolicy - Geopark Skåne Guide"
      description="Information om hur Neronet Academy AB hanterar dina personuppgifter på denna webbplats."
      schema={schema}
    >
      <h1 className="text-4xl md:text-5xl font-bold text-primary mb-8 text-center">
        Integritetspolicy
      </h1>

      <section className="bg-white p-6 rounded-lg shadow-lg mb-8">
        <p className="text-lg leading-relaxed text-lightText mb-4">
          Denna integritetspolicy beskriver hur <strong>Neronet Academy AB</strong> ("vi", "oss" eller "vår") samlar in, använder och skyddar din personliga information när du besöker webbplatsen <strong>geoparkskane.se</strong>. Vi värnar om din integritet och följer gällande dataskyddsförordningar (GDPR).
        </p>
        
        <h2 className="text-2xl font-bold text-accent mt-6 mb-4">Personuppgiftsansvarig</h2>
        <p className="text-lg leading-relaxed text-lightText mb-4">
          Neronet Academy AB är personuppgiftsansvarig för behandlingen av dina personuppgifter på denna webbplats.
        </p>

        <h2 className="text-2xl font-bold text-accent mt-6 mb-4">Information vi samlar in</h2>
        <p className="text-lg leading-relaxed text-lightText mb-4">
          Vi kan samla in och bearbeta följande typer av information:
        </p>
        <ul className="list-disc list-inside text-lg text-lightText space-y-2 mb-4">
          <li><strong>Kontaktinformation:</strong> Om du kontaktar oss via e-post eller kontaktformulär (t.ex. namn och e-postadress).</li>
          <li><strong>Användningsdata:</strong> Information om hur du använder webbplatsen (t.ex. via cookies för analyssyften) för att förbättra användarupplevelsen.</li>
        </ul>

        <h2 className="text-2xl font-bold text-accent mt-6 mb-4">Användning av data</h2>
        <p className="text-lg leading-relaxed text-lightText mb-4">
          Vi använder de insamlade uppgifterna för att:
        </p>
        <ul className="list-disc list-inside text-lg text-lightText space-y-2 mb-4">
          <li>Tillhandahålla och underhålla vår informationsguide.</li>
          <li>Svara på dina frågor eller förslag via vår kundtjänst.</li>
          <li>Förbättra webbplatsens innehåll och struktur genom anonymiserad analys.</li>
        </ul>

        <h2 className="text-2xl font-bold text-accent mt-6 mb-4">Tredje part</h2>
        <p className="text-lg leading-relaxed text-lightText mb-4">
          Vi säljer inte dina personuppgifter till tredje part. Denna webbplats kan dock innehålla länkar till externa webbplatser (t.ex. nationalparker eller universitet). Vi ansvarar inte för integritetspolicyn eller innehållet på dessa externa webbplatser.
        </p>

        <p className="text-lg leading-relaxed text-lightText mt-6">
          Vi kan uppdatera vår integritetspolicy då och då. Eventuella ändringar publiceras på denna sida.
        </p>
      </section>

      <div className="text-center mt-6">
        <Link href="/" className="bg-accent text-white px-6 py-3 rounded-full hover:bg-blue-600 transition duration-300">
          Tillbaka till Startsida &rarr;
        </Link>
      </div>
    </Layout>
  );
};

export default IntegritetspolicyPage;
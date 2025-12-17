// pages/anvandarvillkor.js
// This page contains the Terms of Use for the website.
// UPDATED: Added specific clause about domain acquisition date (2025-06-08) to limit liability.

import Layout from '../components/Layout';
import Link from 'next/link';

const AnvandarvillkorPage = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Användarvillkor - Geopark Skåne Guide",
    "description": "Läs användarvillkoren för denna webbplats som drivs av Neronet Academy AB.",
    "url": "https://www.geoparkskane.se/anvandarvillkor/",
    "publisher": {
      "@type": "Organization",
      "name": "Neronet Academy AB"
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.geoparkskane.se/anvandarvillkor/"
    }
  };

  return (
    <Layout
      title="Användarvillkor - Geopark Skåne Guide"
      description="Regler och villkor för användning av denna informationsguide. Vänligen läs noga."
      schema={schema}
    >
      <h1 className="text-4xl md:text-5xl font-bold text-primary mb-8 text-center">
        Användarvillkor
      </h1>

      <section className="bg-white p-6 rounded-lg shadow-lg mb-8">
        <p className="text-lg leading-relaxed text-lightText mb-4">
          Välkommen till <strong>Geopark Skåne-guiden</strong>. Denna webbplats drivs och ägs av <strong>Neronet Academy AB</strong>. Genom att använda vår webbplats godkänner du att följa och vara bunden av följande användarvillkor. Vänligen läs dem noggrant.
        </p>
        
        <h2 className="text-2xl font-bold text-accent mt-6 mb-4">1. Användning av webbplatsen</h2>
        <p className="text-lg leading-relaxed text-lightText mb-4">
          Allt innehåll på denna webbplats är endast avsett för allmän information och utbildningsändamål. Innehållet kan ändras utan föregående meddelande. Vi reserverar oss för eventuella faktafel.
        </p>
        <ul className="list-disc list-inside text-lg text-lightText space-y-2 mb-4">
          <li>Du får inte missbruka denna webbplats genom att medvetet införa virus eller annat material som är tekniskt skadligt.</li>
          <li>Du får inte försöka få obehörig åtkomst till denna webbplats, servern där den lagras, eller någon ansluten databas.</li>
        </ul>

        <h2 className="text-2xl font-bold text-accent mt-6 mb-4">2. Immateriella rättigheter</h2>
        <p className="text-lg leading-relaxed text-lightText mb-4">
          Innehållet på denna webbplats, inklusive men inte begränsat till texter, grafik, logotyper (som skapats av oss), ikoner, bilder och programvara, är <strong>Neronet Academy AB:s</strong> egendom (eller används med tillstånd) och skyddas av svenska och internationella upphovsrättslagar.
        </p>
        <p className="text-lg leading-relaxed text-lightText mb-4">
          Varumärken eller namn som tillhör tredje part (t.ex. Lunds universitet, SGU, nationalparker) nämns endast i informativt syfte för att beskriva geologiska platser och aktörer i regionen. Vi gör inga anspråk på dessa varumärken.
        </p>

        <h2 className="text-2xl font-bold text-accent mt-6 mb-4">3. Friskrivningsklausul</h2>
        <p className="text-lg leading-relaxed text-lightText mb-4">
          Denna webbplats är en fristående rese- och informationsguide. Vi är inte anslutna till, och representerar inte, Lunds universitet, föreningen GeFo Skåne eller officiella Geopark-projekt.
        </p>

        {/* NEW SECTION: Domain History & Ownership Date */}
        <h2 className="text-2xl font-bold text-accent mt-6 mb-4">4. Domänens historik och ägarskap</h2>
        <p className="text-lg leading-relaxed text-lightText mb-4">
          Domänen <strong>geoparkskane.se</strong> förvärvades av <strong>Neronet Academy AB</strong> den <strong>2025-06-08</strong> (Fakturadatum: 2025-07-01).
        </p>
        <p className="text-lg leading-relaxed text-lightText">
          Neronet Academy AB ansvarar endast för innehåll och verksamhet på denna domän från och med detta datum. Vi har ingen koppling till tidigare ägare, organisationer eller projekt som kan ha verkat under denna domän före vårt förvärv. Eventuella referenser till tidigare verksamhet är rent historiska eller informativa.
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

export default AnvandarvillkorPage;
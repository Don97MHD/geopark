// pages/platser/prastens-badkar.js
// This page provides information about Prästens Badkar (The Priest's Bathtub) geological site.
// UPDATED: Fixed malformed Schema URLs. Added Neronet Academy AB ownership.

import Layout from '../../components/Layout';
import Image from 'next/image';
import Link from 'next/link';

const PrastensBadkarPage = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "TouristAttraction",
    "name": "Prästens Badkar - Ett unikt naturfenomen",
    "description": "Utforska Prästens Badkar i Vik, ett fascinerande geologiskt fenomen vid Skånes kust, känt för sina runda klippformationer.",
    "image": [
      "https://www.geoparkskane.se/images/prastens-badkar.jpg"
    ],
    "url": "https://www.geoparkskane.se/platser/prastens-badkar/",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Vik",
      "addressRegion": "Skåne län",
      "addressCountry": "SE"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "55.679", // Approximate coordinates for Vik
      "longitude": "14.316"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Neronet Academy AB"
    },
    "hasMap": "https://www.google.com/maps/search/Prästens+Badkar+Vik/"
  };

  return (
    <Layout
      title="Prästens Badkar - Geologiskt Underverk i Vik"
      description="Besök Prästens Badkar, en fascinerande samling runda klippformationer vid kusten i Vik, ett unikt geologiskt underverk i Skåne."
      schema={schema}
    >
      <h1 className="text-4xl md:text-5xl font-bold text-primary mb-8 text-center">
        Prästens Badkar
      </h1>

      <section className="bg-white p-6 rounded-lg shadow-lg mb-8">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <Image
              src="/images/prastens-badkar.jpg"
              alt="Prästens Badkar vid kusten i Vik"
              width={700}
              height={450}
              className="rounded-lg shadow-md mx-auto"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-accent mb-4">Ett Unikt Naturfenomen vid Viks Kust</h2>
            <p className="text-lg leading-relaxed text-lightText mb-4">
              Prästens Badkar, beläget vid den natursköna kusten i Vik, är ett av Skånes mest säregna geologiska fenomen. Det består av en serie nästan perfekt runda "badkar" som urholkats i klipporna längs strandlinjen. Dessa formationer är resultatet av erosion över miljontals år, där havet har slipat bort svagare delar av berget.
            </p>
            <p className="text-lg leading-relaxed text-lightText">
              Platsen är populär bland besökare som fascineras av dess unika utseende och den vackra omgivningen. Det är en utmärkt plats för en promenad längs kusten och för att uppleva Skånes dramatiska geologi på nära håll.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-gray-100 p-6 rounded-lg shadow-lg">
        <h2 className="text-3xl font-bold text-primary mb-6 text-center">Landskapets Formning: Åsar och Zoner</h2>
        <p className="text-lg leading-relaxed text-lightText mb-4">
          Skåne är känt för sina karakteristiska åsar och geologiska zoner, som alla har formats av komplexa geologiska krafter. Prästens Badkar är ett exempel på hur dessa krafter manifesteras i unika landskapsformer. Den berömda Tornquistzonen, en stor förkastningszon, har spelat en avgörande roll i att forma den geologi vi ser i Skåne idag.
        </p>
        <p className="text-lg leading-relaxed text-lightText">
          Att förstå dessa processer berikar upplevelsen av Skånes landskap och dess rika geologiska arv.
        </p>
        <div className="text-center mt-6">
          <Link href="/Geologi-i-Sk-ne/hur-bildas-berg" className="bg-accent text-white px-6 py-3 rounded-full hover:bg-blue-600 transition duration-300">
            Läs mer om hur berg bildas &rarr;
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default PrastensBadkarPage;
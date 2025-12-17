// pages/Geoforum-Sk-ne/index.js
// This page describes the Geoforum Skåne initiative as a concept/historical network.
// UPDATED: Changed tone to independent guide. Removed claims of direct partnership.

import Layout from '../../components/Layout';
import Image from 'next/image';
import Link from 'next/link';

const GeoforumSkanePage = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article", // Changed from WebPage to Article/Info
    "name": "Om Geoforum Skåne och Geologiska Nätverk",
    "description": "Information om initiativet Geoforum Skåne och de aktörer som verkar för att sprida kunskap om Skånes geologi.",
    "url": "https://www.geoparkskane.se/Geoforum-Sk-ne/",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.geoparkskane.se/Geoforum-Sk-ne/"
    }
  };

  return (
    <Layout
      title="Geoforum Skåne - Nätverk och Kunskap"
      description="Läs om hur samverkan kring Skånes geologi har format kunskapen om landskapet. En guide till aktörer och initiativ i regionen."
      schema={schema}
    >
      <h1 className="text-4xl md:text-5xl font-bold text-primary mb-8 text-center">
        Geoforum Skåne & Geologisk Samverkan
      </h1>

      <section className="bg-white p-6 rounded-lg shadow-lg mb-8">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <Image
              src="/images/geoforum-collaboration.jpg"
              alt="Geologiskt samarbete i Skåne"
              width={700}
              height={450}
              className="rounded-lg shadow-md mx-auto"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-accent mb-4">Om Initiativet</h2>
            <p className="text-lg leading-relaxed text-lightText mb-4">
              <strong>Geoforum Skåne</strong> är ett namn som förknippas med samverkan för att öka kunskapen om och intresset för <strong>geologi</strong> och geologiska processer i <strong>Skåne</strong>. Syftet med sådana initiativ är att samla <strong>aktörer</strong> från universitet, myndigheter, museer och föreningar för att främja forskning och utbildning.
            </p>
            <p className="text-lg leading-relaxed text-lightText">
              Genom historien har föredrag, exkursioner och projekt bidragit till att belysa geologins betydelse för samhällsutveckling och vår förståelse av naturen. Många <strong>museum i Skåne</strong> och institutioner arbetar dagligen med att förvalta detta arv.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-gray-100 p-6 rounded-lg shadow-lg">
        <h2 className="text-3xl font-bold text-primary mb-6 text-center">Viktiga Aktörer inom Skånes Geologi</h2>
        <p className="text-lg leading-relaxed text-lightText mb-4">
          För den som är intresserad av geologi i regionen finns det många viktiga institutioner och platser att besöka. Här är några exempel på aktörer som är centrala för geologin i Skåne:
        </p>
        <ul className="list-disc list-inside text-lg text-lightText space-y-2">
          <li><strong>Geologiska institutionen</strong> vid Lunds Universitet (Centrum för forskning).</li>
          <li><strong>Naturum Skåne</strong>, en viktig plats för naturupplevelser och information.</li>
          <li><strong>Havsdrakarnas Hus</strong>, känt för utställningar om marina fossil.</li>
          <li><strong>Söderåsens Naturskola</strong>, som erbjuder pedagogiska program för unga.</li>
          <li>Olika <strong>museer i Skåne</strong> som fokuserar på naturhistoria.</li>
        </ul>
        
        <h3 className="text-xl font-bold text-primary mt-6 mb-3">Andra relevanta ämnen</h3>
        <p className="text-lg leading-relaxed text-lightText">
          I diskussionen om Skånes utveckling berörs ofta ämnen som <strong>dinosauriefotspår</strong>, bevarande av platser som <strong>Kopparhatten</strong>, samt hur markanvändning påverkar regionen (ibland relaterat till <strong>fastighetsjobb i Skåne</strong> och samhällsplanering). Även historiska föreningar, såsom <strong>Skånes genealogiska förening</strong>, kan ha intresse av landskapets historia.
        </p>

        <div className="text-center mt-6">
          <Link href="/samarbeten" className="bg-accent text-white px-6 py-3 rounded-full hover:bg-blue-600 transition duration-300">
            Läs mer om regionala initiativ &rarr;
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default GeoforumSkanePage;
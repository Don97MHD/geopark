// pages/platser/kvarnsten.js
// This page provides information about the Kvarnsten (millstone) area, related to "Höörs Mölla".
// UPDATED: Added Neronet Academy AB ownership to Schema.

import Layout from '../../components/Layout';
import Image from 'next/image';
import Link from 'next/link';

const KvarnstenPage = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "TouristAttraction",
    "name": "Kvarnstenen och Höörs Mölla",
    "description": "Utforska områdena kring Höörs Mölla och den historiska kvarnstenen, en plats som speglar Skånes industriella och geologiska historia.",
    "image": [
      "https://www.geoparkskane.se/images/kvarnsten.jpg"
    ],
    "url": "https://www.geoparkskane.se/platser/kvarnsten/",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Höör",
      "addressRegion": "Skåne län",
      "addressCountry": "SE"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "55.932", // Approximate coordinates for Höör
      "longitude": "13.546"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Neronet Academy AB"
    },
    "hasMap": "https://www.google.com/maps/search/Höörs+Mölla/"
  };

  return (
    <Layout
      title="Kvarnstenen och Höörs Mölla - Industriarv i Skåne"
      description="Lär dig om kvarnstenens historia och Höörs Mölla, platser som vittnar om Skånes geologiska resurser och tidiga industri."
      schema={schema}
    >
      <h1 className="text-4xl md:text-5xl font-bold text-primary mb-8 text-center">
        Kvarnstenen och Höörs Mölla
      </h1>

      <section className="bg-white p-6 rounded-lg shadow-lg mb-8">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            
            <Image
              src="/images/kvarnsten.jpg"
              alt="Historisk kvarnsten"
              width={700}
              height={450}
              className="rounded-lg shadow-md mx-auto"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-accent mb-4">Ett Industriellt och Geologiskt Arv</h2>
            <p className="text-lg leading-relaxed text-lightText mb-4">
              Området kring Höörs Mölla och den historiska kvarnstenen berättar en fascinerande historia om Skånes geologiska resurser och tidiga industri. Kvarnstenar tillverkades traditionellt av robusta bergarter som sandsten eller granit, vilka var nödvändiga för att mala spannmål.
            </p>
            <p className="text-lg leading-relaxed text-lightText">
              Höörs Mölla är en välbevarad väderkvarn som en gång var central för lokalsamhället. Att besöka dessa platser ger insikt i hur geologin har påverkat människors liv och utvecklingen av industriella processer genom historien.
            </p>
            <p className="text-lg leading-relaxed text-lightText mt-4">
              Geologiskt intresserade kan här se kopplingar till bergarter som kan ha sitt ursprung i äldre tidsåldrar, exempelvis delar av Juran, vilket gjorde stenen lämplig för ändamålet.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-gray-100 p-6 rounded-lg shadow-lg">
        <h2 className="text-3xl font-bold text-primary mb-6 text-center">Besöksinformation</h2>
        <p className="text-lg leading-relaxed text-lightText mb-4">
          Höörs Mölla hålls ibland öppen för besökare. Det är en möjlighet att se kvarnens mekanismer och lära sig mer om teknikhistoria.
        </p>
        <p className="text-lg leading-relaxed text-lightText">
          För aktuella öppettider och evenemang hänvisar vi till Höörs kommuns eller den lokala hembygdsföreningens officiella kanaler.
        </p>
        <div className="text-center mt-6">
          <Link href="https://www.hoor.se/" target="_blank" rel="noopener noreferrer" className="bg-accent text-white px-6 py-3 rounded-full hover:bg-blue-600 transition duration-300">
            Besök Höörs kommuns hemsida &rarr;
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default KvarnstenPage;
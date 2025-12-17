// pages/Geologi-i-Sk-ne/stenkol.js
// This page provides information about coal deposits in Skåne.
// UPDATED: Schema author/publisher changed to Neronet Academy AB. Text neutralized.

import Layout from '../../components/Layout';
import Image from 'next/image';
import Link from 'next/link';

const StenkolPage = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Stenkol i Skåne: Ett arv från Trias och Jura",
    "image": [
      "https://www.geoparkskane.se/images/coal-formation.jpg"
    ],
    "datePublished": "2024-06-14T10:30:00+01:00",
    "dateModified": "2025-06-14T10:30:00+01:00", // Updated date
    "author": {
      "@type": "Organization",
      "name": "Neronet Academy AB" // Updated owner
    },
    "publisher": {
      "@type": "Organization",
      "name": "Neronet Academy AB", // Updated owner
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.geoparkskane.se/images/logo.png"
      }
    },
    "description": "Utforska hur stenkol bildades i Skåne under Trias- och Juraperioderna, och dess betydelse för regionens historia och geologi.",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.geoparkskane.se/Geologi-i-Sk-ne/stenkol/"
    }
  };

  return (
    <Layout
      title="Stenkol i Skåne - Ett Fossilt Bränsle från Forntiden"
      description="Lär dig om stenkolsbildning i Skåne under mesozoikum, dess ursprung från forntida växtlighet, och historiska betydelse."
      schema={schema}
    >
      <h1 className="text-4xl md:text-5xl font-bold text-primary mb-8 text-center">
        Stenkol i Skåne
      </h1>

      <section className="bg-white p-6 rounded-lg shadow-lg mb-8">
     
        <Image
          src="/images/coal-formation.jpg"
          alt="Stenkol formation"
          width={900}
          height={450}
          className="rounded-lg mb-6 mx-auto"
        />
        <p className="text-lg leading-relaxed text-lightText mb-4">
          <strong>Stenkol</strong> i Skåne är ett viktigt geologiskt arv från <strong>Trias</strong>- och Juraperioderna (för cirka 252 till 145 miljoner år sedan). Under denna tid var <strong>alla kontinenter</strong> annorlunda placerade, och <strong>Skåne</strong> täcktes av frodiga skogar och våtmarker. Här ansamlades växtlighet som över tid omvandlades till <strong>koltyp</strong> under högt tryck och temperatur. Genom att studera dessa geologiska processer kan man lära sig mer om <strong>hur stenkol bildats</strong>. Det går även att finna spår av <strong>brun och stenkol</strong> i regionen.
        </p>
        <p className="text-lg leading-relaxed text-lightText mb-4">
          Kolfyndigheterna i Skåne har spelat en stor roll i regionens industriella historia. Idag ger de viktiga ledtrådar om klimatet och växtlivet under forntiden. Rester av <strong>eldfast lera</strong> kan också hittas i anslutning till kolfyndigheterna.
        </p>
        <h2 className="text-3xl font-bold text-accent mt-8 mb-4">Dinosaurier och Kontinenter</h2>
        <p className="text-lg leading-relaxed text-lightText mb-4">
          Perioden <strong>efter Trias</strong>, särskilt under Jura, är också känd som dinosauriernas era. Det är under denna tid som <strong>superkontinenten Pangea</strong> började bryta upp, vilket ledde till nya landmassor och hav. Spår av <strong>dinosaurier i Skåne</strong> och andra förhistoriska djur, som <strong>Pangea dinosaurier</strong>, har hittats, vilket ytterligare berikar regionens geologiska historia. Dessa <strong>fossil i Skåne</strong> är ovärderliga för vetenskapens förståelse.
        </p>
        {/* Updated link to point to existing fossils page if dinosaur page doesn't exist yet, or keep as planned */}
        <Link href="/Geologi-i-Sk-ne/fossiler" className="text-primary hover:text-accent font-semibold">
          Läs mer om fossil och dinosaurier i Skåne &rarr;
        </Link>
      </section>
    </Layout>
  );
};

export default StenkolPage;
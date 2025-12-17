// pages/Geologi-i-Sk-ne/guidning-foredrag.js
// This page provides information about geological guides and lectures available in Skåne.
// UPDATED: Changed from "Service Provider" tone to "Informational Guide" tone.

import Layout from '../../components/Layout';
import Image from 'next/image';
import Link from 'next/link';

const GuidningForedragPage = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article", // Changed from Service to Article
    "name": "Geologisk Guidning och Föredrag i Skåne",
    "description": "Information om möjligheter till geologisk guidning och föredrag om Skånes unika geologi.",
    "url": "https://www.geoparkskane.se/Geologi-i-Sk-ne/guidning-foredrag/",
    "author": {
      "@type": "Organization",
      "name": "Neronet Academy AB"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Neronet Academy AB",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.geoparkskane.se/images/logo.png"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.geoparkskane.se/Geologi-i-Sk-ne/guidning-foredrag/"
    }
  };

  return (
    <Layout
      title="Guidning och Föredrag - Upptäck Skånes Geologi"
      description="Läs om guidade turer och föredrag som belyser Skånes geologiska underverk, inklusive Gyllene Spiken."
      schema={schema}
    >
      <h1 className="text-4xl md:text-5xl font-bold text-primary mb-8 text-center">
        Geologisk Guidning och Föredrag
      </h1>

      <section className="bg-white p-6 rounded-lg shadow-lg mb-8">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            {/* AI Image Prompt: 
                Local Image Name: guided-geology-tour.jpg */}
            <Image
              src="/images/guided-geology-tour.jpg"
              alt="Geologisk guidad tur i Skåne"
              width={700}
              height={450}
              className="rounded-lg shadow-md mx-auto"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-accent mb-4">Upplev Skånes Geologi på Nära Håll</h2>
            <p className="text-lg leading-relaxed text-lightText mb-4">
              I Skåne finns unika möjligheter att fördjupa sig i regionens fascinerande geologiska historia. Genom olika initiativ och aktörer i regionen erbjuds ofta guidade turer och inspirerande föredrag. Kunniga guider med djup kunskap om <strong>Skånes geologiska arv</strong> kan ta besökare till platser där jordens processer syns tydligt.
            </p>
            <p className="text-lg leading-relaxed text-lightText">
              Oavsett om du är en erfaren geolog eller bara nyfiken på vår planets historia, finns det mycket att upptäcka. Många turer och evenemang i landskapet är designade för att vara både informativa och engagerande för alla åldrar.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-gray-100 p-6 rounded-lg shadow-lg">
        <h2 className="text-3xl font-bold text-primary mb-6 text-center">Föredrag och Speciella Teman</h2>
        <div className="text-center text-lightText text-lg leading-relaxed max-w-3xl mx-auto">
          <p className="mb-4">
            Runt om i Skåne arrangeras regelbundet föredrag av olika föreningar och institutioner. Ett särskilt spännande tema som ofta diskuteras är <strong>Gyllene Spiken</strong>, en term som inom geologin används för att markera en global stratotypsektion och gränspunkt (GSSP). Detta är en internationellt erkänd punkt i ett berglager som definierar en geologisk tidsenhets nedre gräns, och Skåne har platser av global betydelse i detta sammanhang.
          </p>
          <p className="mb-4">
            Andra populära ämnen inkluderar hur <strong>berg bildas</strong>, historien om <strong>dinosaurier i Skåne</strong>, och betydelsen av <strong>olika bergarter</strong>. Vi rekommenderar att hålla utkik efter lokala evenemangskalendrar hos museum och naturum.
          </p>
          <Link href="/kontakt" className="bg-accent text-white px-6 py-3 rounded-full hover:bg-blue-600 transition duration-300 inline-block mt-4">
            Har du tips på evenemang? Kontakta oss &rarr;
          </Link>
        </div>
      </section>

      <div className="text-center mt-6">
        <Link href="/Geologi-i-Sk-ne" className="bg-primary text-white px-6 py-3 rounded-full hover:bg-green-700 transition duration-300">
          Tillbaka till Geologin i Skåne &rarr;
        </Link>
      </div>
    </Layout>
  );
};

export default GuidningForedragPage;
// pages/vad-ar-en-geopark.js
// This page explains what a Geopark is in a general educational context.
// UPDATED: Removed claims of application to UNESCO. Tone changed to educational/observational.

import Layout from '../components/Layout';
import Image from 'next/image';
import Link from 'next/link';

const VadArEnGeoparkPage = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "name": "Vad är en Geopark? - Koncept och Betydelse",
    "description": "En utbildande artikel om vad som definierar en Geopark, dess syften inom geokonservering och turism, samt Skånes potential.",
    "url": "https://www.geoparkskane.se/vad-ar-en-geopark/",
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
      "@id": "https://www.geoparkskane.se/vad-ar-en-geopark/"
    }
  };

  return (
    <Layout
      title="Vad är en Geopark? - Utforska Konceptet"
      description="Lär dig vad en Geopark är och varför konceptet är viktigt för att bevara geologiskt arv och främja hållbar turism."
      schema={schema}
    >
      <h1 className="text-4xl md:text-5xl font-bold text-primary mb-8 text-center">
        Vad är en Geopark?
      </h1>

      <section className="bg-white p-6 rounded-lg shadow-lg mb-8">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <Image
              src="/images/geopark-concept.jpg"
              alt="Illustration av Geopark-konceptet"
              width={700}
              height={450}
              className="rounded-lg shadow-md mx-auto"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-accent mb-4">Mer än bara stenar</h2>
            <p className="text-lg leading-relaxed text-lightText mb-4">
              En <strong>Geopark</strong> är ett geografiskt avgränsat område där platser och landskap av internationell geologisk betydelse bevaras, förvaltas och utvecklas på ett hållbart sätt. Men konceptet handlar om mer än bara geologi; det handlar om samspelet mellan människa, natur och jordens historia.
            </p>
            <p className="text-lg leading-relaxed text-lightText">
              Målet med en Geopark är att skydda det geologiska arvet (geokonservering), men också att använda det för utbildning och för att främja hållbar ekonomisk utveckling genom geoturism. Det är ett sätt att skapa stolthet över den lokala identiteten.
            </p>
          </div>
        </div>
      </section>

      {/* The Four Cornerstones Section - Kept as general education */}
      <section className="my-12 p-6 bg-gray-100 rounded-lg shadow-lg">
        <h2 className="text-3xl font-bold text-center text-primary mb-8">Geoparkens Fyra Hörnstenar</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-lightText text-lg leading-relaxed">
          <div>
            <h3 className="text-2xl font-semibold text-accent mb-3">1. Geokonservering</h3>
            <p className="mb-4">
              Att skydda unika bergsformationer, fossilfyndigheter och landskap för framtida generationer. Detta är grunden för att säkerställa att vi kan fortsätta lära av jordens historia.
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-semibold text-accent mb-3">2. Utbildning</h3>
            <p className="mb-4">
              Geoparker fungerar som utomhusklassrum. Genom skyltning, guidade turer och samarbete med skolor förmedlas kunskap om geologiska processer och klimatförändringar.
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-semibold text-accent mb-3">3. Geoturism</h3>
            <p className="mb-4">
              Att utveckla besöksmål som lockar turister på ett hållbart sätt. Detta skapar arbetstillfällen och gynnar lokala företag, hotell och restauranger.
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-semibold text-accent mb-3">4. Hållbar Utveckling</h3>
            <p className="mb-4">
              En Geopark ska bidra till samhället genom att respektera miljön och främja en utveckling som inte förbrukar resurser på ett skadligt sätt.
            </p>
          </div>
        </div>
      </section>

      {/* Updated Section regarding Skåne and Global Network */}
      <section className="my-12 p-6 bg-white rounded-lg shadow-lg">
        <h2 className="text-3xl font-bold text-center text-accent mb-8">Skåne och UNESCO Global Geoparks</h2>
        <div className="text-center text-lightText text-lg leading-relaxed max-w-3xl mx-auto">
          <p className="mb-4">
            Världen över finns nätverk av <strong>UNESCO Global Geoparks</strong>. I Sverige finns exempel som <strong>Siljan Geopark</strong> och <strong>Platåbergens Geopark</strong>. Initiativet kring <strong>Geopark Skåne</strong> har historiskt handlat om att lyfta fram regionens unika förutsättningar för att potentiellt ingå i detta prestigefyllda sällskap.
          </p>
          <p className="mb-4">
            Skåne besitter en geologisk variation som är sällsynt, med spår av allt från dinosaurier och vulkaner till korallrev och istidslandskap. Denna guide syftar till att visa varför Skåne är en destination i världsklass för den geologiskt intresserade.
          </p>
          <Link href="/platser" className="bg-primary text-white hover:bg-green-700 px-6 py-3 rounded-full text-lg font-semibold shadow-md transition duration-300 transform hover:scale-105 inline-block mt-4">
            Upptäck Skånes geologiska platser &rarr;
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default VadArEnGeoparkPage;
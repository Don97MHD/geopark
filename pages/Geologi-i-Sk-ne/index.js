// pages/Geologi-i-Sk-ne/index.js
// This page provides an overview of the geology of the Skåne region.
// UPDATED: Schema author/publisher changed to Neronet Academy AB. Text neutralized to independent guide tone.

import Layout from '../../components/Layout';
import Image from 'next/image';
import Link from 'next/link';

const GeologyPage = () => {
  // Schema Markup for Article
  const geologySchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Geologin i Skåne: En Resa Genom Årmiljonerna",
    "image": [
      "https://www.geoparkskane.se/images/geology-overview.jpg"
    ],
    "datePublished": "2024-01-01T08:00:00+01:00",
    "dateModified": "2025-06-14T09:00:00+01:00", // Updated date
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
    "description": "Utforska Skånes rika geologiska historia, från forntida formationer till moderna fenomen. Din guide till att förstå Skånes natur och platser.",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.geoparkskane.se/Geologi-i-Sk-ne/"
    }
  };

  return (
    <Layout
      title="Geologin i Skåne - Jordens Historia i Sverige"
      description="Dyk djupt in i Skånes unika geologiska historia. Upptäck bergarter, formationer och naturfenomen som har format denna region."
      schema={geologySchema}
    >
      <h1 className="text-4xl md:text-5xl font-bold text-primary mb-8 text-center">
        Geologin i Skåne: En Resa Genom Årmiljonerna
      </h1>

      <section className="bg-white p-6 rounded-lg shadow-lg mb-8">
   
        <Image
          src="/images/geology-overview.jpg"
          alt="Översikt över Skånes geologi"
          width={900}
          height={450}
          className="rounded-lg mb-6 mx-auto"
        />
        <p className="text-lg leading-relaxed text-lightText mb-4">
          <strong>Skåne</strong> i södra Sverige är en sann geologisk skattkammare, som avslöjar lager av naturhistoria som sträcker sig över miljontals år. Från forntida formationer formade av tektoniska plattor till spår av senaste istider, erbjuder Skåne ett unikt fönster in i vår planets historia. Här kan du utforska den fascinerande <strong>geologi</strong>n i regionen.
        </p>
        <p className="text-lg leading-relaxed text-lightText mb-4">
          Genom denna guide kan du utforska olika typer av bergarter, sällsynta geologiska formationer, och till och med spår av dinosaurier som levde i dessa länder för miljontals år sedan. Syftet med webbplatsen är att sprida kunskap och öka uppskattningen för detta enorma naturarv. Lär dig om <strong>krita geologi</strong> och dess betydelse för landskapet.
        </p>
      </section>

      {/* New Section: Geologi som Utflyktsmål (Geology as a Destination) */}
      <section className="my-12 p-6 bg-gray-100 rounded-lg shadow-lg">
        <h2 className="text-3xl font-bold text-accent mb-6 text-center">Geologiska Upptäckter och Utflykter i Skåne</h2>
        <div className="text-center text-lightText text-lg leading-relaxed max-w-3xl mx-auto">
          <p className="mb-4">
            För den äventyrslystne erbjuder <strong>Skåne</strong> många möjligheter till <strong>utflykt Skåne</strong>. Många av regionens <strong>utflyktsmål Skåne</strong> har en djup geologisk historia. Denna guide hjälper dig att hitta till de bästa platserna för en spännande <strong>utflykt i Skåne</strong> eller en givande <strong>Skåne utflykt</strong>.
          </p>
          <p className="mb-4">
            Planera din nästa resa med våra samlade <strong>utflyktstips i Skåne</strong>. Upptäck <strong>naturtillgångar i Skåne</strong> och de <strong>sevärdheter i Skåne</strong> som är direkt kopplade till vår unika <strong>geologi</strong>. En <strong>geologisk karta</strong> kan vara ett bra hjälpmedel för att hitta dessa platser.
          </p>
          <p className="mb-4">
            Lär dig om intressanta fenomen som <strong>jordbävning i Skåne</strong> och hur de format marken under våra fötter. Kartor över Skåne är utmärkta verktyg för att visualisera dessa geologiska drag och <strong>Skåne sevärdheter</strong>.
          </p>
          <p className="mb-4">
            För dig som söker mer information om specifika geologiska områden, finns här detaljerade undersidor.
          </p>
        </div>
      </section>

      <section className="bg-gray-100 p-6 rounded-lg shadow-lg">
        <h2 className="text-3xl font-bold text-accent mb-6 text-center">Viktiga Geologiska Ämnen</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow-md p-5 transform hover:scale-105 transition duration-300">
            <h3 className="text-2xl font-semibold text-primary mb-3">Ordovicium</h3>
            <p className="text-lightText mb-4">
              Upptäck forntida marint liv och bergsformationer från Ordovicium i Skåne.
            </p>
            <Link href="/Geologi-i-Sk-ne/ordovicium" className="text-accent hover:text-primary font-semibold">
              Läs mer →
            </Link>
          </div>

          <div className="bg-white rounded-lg shadow-md p-5 transform hover:scale-105 transition duration-300">
            <h3 className="text-2xl font-semibold text-primary mb-3">Diabaser</h3>
            <p className="text-lightText mb-4">
              Lär dig om de svarta vulkaniska diabasbergartena och hur de bildades i regionen.
            </p>
            <Link href="/Geologi-i-Sk-ne/diabaser" className="text-accent hover:text-primary font-semibold">
              Läs mer →
            </Link>
          </div>

          <div className="bg-white rounded-lg shadow-md p-5 transform hover:scale-105 transition duration-300">
            <h3 className="text-2xl font-semibold text-primary mb-3">Stenkol</h3>
            <p className="text-lightText mb-4">
              Utforska historien om stenkolsbrytning i Skåne och dess geologiska betydelse.
            </p>
            <Link href="/Geologi-i-Sk-ne/stenkol" className="text-accent hover:text-primary font-semibold">
              Läs mer →
            </Link>
          </div>

          <div className="bg-white rounded-lg shadow-md p-5 transform hover:scale-105 transition duration-300">
            <h3 className="text-2xl font-semibold text-primary mb-3">Trias</h3>
            <p className="text-lightText mb-4">
              Lär dig om livet och ekosystemen som rådde under Triasperioden i området.
            </p>
            <Link href="/Geologi-i-Sk-ne/trias" className="text-accent hover:text-primary font-semibold">
              Läs mer →
            </Link>
          </div>

          <div className="bg-white rounded-lg shadow-md p-5 transform hover:scale-105 transition duration-300">
            <h3 className="text-2xl font-semibold text-primary mb-3">Fossil i Skåne</h3>
            <p className="text-lightText mb-4">
              Se fossila rester som berättar historier om forntida liv.
            </p>
            <Link href="/Geologi-i-Sk-ne/fossiler" className="text-accent hover:text-primary font-semibold">
              Läs mer →
            </Link>
          </div>

          <div className="bg-white rounded-lg shadow-md p-5 transform hover:scale-105 transition duration-300">
            <h3 className="text-2xl font-semibold text-primary mb-3">Hur berg bildas</h3>
            <p className="text-lightText mb-4">
              Hur landskapet och bergsformationerna i Skåne har formats över tid.
            </p>
            <Link href="/Geologi-i-Sk-ne/hur-bildas-berg" className="text-accent hover:text-primary font-semibold">
              Läs mer →
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default GeologyPage;
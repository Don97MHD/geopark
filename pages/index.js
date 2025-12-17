// pages/index.js
// This is the home page for the website.
// UPDATED: Changed tone to independent guide. Removed "official entity" claims. Updated Schema.

import Layout from '../components/Layout';
import Image from 'next/image'; // For optimizing images in Next.js
import Link from 'next/link';

const HomePage = () => {
  // Schema Markup for Organization and WebSite
  const homeSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "name": "Neronet Academy AB", // Updated owner
        "url": "https://www.geoparkskane.se/",
        "logo": "https://www.geoparkskane.se/images/logo.png"
      },
      {
        "@type": "WebSite",
        "url": "https://www.geoparkskane.se/",
        "name": "Geopark Skåne Guide",
        "description": "En fristående guide till det unika geologiska och naturliga arvet i Skåne.",
        "publisher": {
          "@type": "Organization",
          "name": "Neronet Academy AB"
        },
        "inLanguage": "sv-SE"
      }
    ]
  };

  return (
    <Layout
      title="Geopark Skåne - Din Guide till Geologi och Natur"
      description="En omfattande portal för att utforska Skånes unika geologiska och naturliga arv. Din guide till utflykter och geologiska sevärdheter."
      schema={homeSchema}
    >
      {/* Hero Section */}
      <section className="relative h-96 md:h-[600px] bg-cover bg-center rounded-lg shadow-lg">
        {/* AI Image Prompt: A panoramic view of a lush green landscape in Skåne, Sweden, featuring rolling hills, ancient rock formations, and a clear blue sky. The sun is setting, casting a warm golden light.
            Local Image Name: skane-hero.jpg */}
        <Image
          src="/images/skane-hero.jpg"
          alt="Panoramavy över Skånes natur"
          fill // Make the image fill the parent container
          className="rounded-lg object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-50 rounded-lg flex items-center justify-center p-4">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 animate-fade-in-down">
              Upptäck Geopark Skåne
            </h1>
            <p className="text-xl md:text-2xl mb-8 animate-fade-in-up">
              Din guide till det unika geologiska och naturliga arvet i södra Sverige
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <Link href="/Geologi-i-Sk-ne" className="bg-secondary text-primary hover:bg-yellow-600 px-6 py-3 rounded-full text-lg font-semibold shadow-md transition duration-300 transform hover:scale-105">
                Lär dig om Geologi
              </Link>
              <Link href="/platser/brosarps-backar" className="bg-accent text-white hover:bg-blue-600 px-6 py-3 rounded-full text-lg font-semibold shadow-md transition duration-300 transform hover:scale-105">
                Utforska Platser
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="my-12 p-6 bg-white rounded-lg shadow-lg">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-primary mb-8">Om Skånes Geologiska Arv</h2>
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <p className="text-lg leading-relaxed text-lightText mb-4">
              Konceptet <strong>Geopark Skåne</strong> handlar om att lyfta fram och bevara regionens rika geologiska historia. Från urgamla bergsformationer till hisnande landskap format av istiden. Denna webbplats fungerar som en fristående guide för resenärer, forskare och naturälskare som vill upptäcka dessa platser.
            </p>
            <p className="text-lg leading-relaxed text-lightText">
              Genom att förstå vår jords historia kan vi bättre uppskatta vår miljö idag. Här kan du läsa om och hitta vägen till Skånes mest spektakulära geologiska underverk.
            </p>
          </div>
          <div className="flex justify-center">
            <Image
              src="/images/skane-nature-rock.jpg"
              alt="Skånes naturskönhet"
              width={600}
              height={400}
              className="rounded-xl shadow-md transform hover:scale-105 transition duration-300"
            />
          </div>
        </div>
      </section>

      {/* Featured Locations Section */}
      <section className="my-12 p-6 bg-white rounded-lg shadow-lg">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-primary mb-8">Utvalda Platser</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-gray-100 rounded-lg shadow-md p-6 transform hover:scale-105 transition duration-300">
            <h3 className="text-2xl font-bold text-accent mb-4">Brösarps Backar</h3>
            <Image
              src="/images/brosarps-backar-thumbnail.jpg"
              alt="Brösarps Backar"
              width={400}
              height={250}
              className="rounded-lg mb-4"
            />
            <p className="text-lightText">
              Ett av Skånes mest kända naturmål, känt för sina unika istidsformationer och gröna landskap.
            </p>
            <Link href="/platser/brosarps-backar" className="text-primary hover:text-accent font-semibold mt-4 block">
              Läs mer &rarr;
            </Link>
          </div>

          <div className="bg-gray-100 rounded-lg shadow-md p-6 transform hover:scale-105 transition duration-300">
            <h3 className="text-2xl font-bold text-accent mb-4">Verkeån</h3>
            <Image
              src="/images/verkean-thumbnail.jpg"
              alt="Verkeåns naturreservat"
              width={400}
              height={250}
              className="rounded-lg mb-4"
            />
            <p className="text-lightText">
              En pittoresk å som rinner genom täta skogar och djupa dalar, perfekt för vandring och naturupplevelser.
            </p>
            <Link href="/platser/verkean" className="text-primary hover:text-accent font-semibold mt-4 block">
              Läs mer &rarr;
            </Link>
          </div>

          <div className="bg-gray-100 rounded-lg shadow-md p-6 transform hover:scale-105 transition duration-300">
            <h3 className="text-2xl font-bold text-accent mb-4">Kopparhatten</h3>
            <Image
              src="/images/kopparhatten-thumbnail.jpg"
              alt="Kopparhatten i Skåne"
              width={400}
              height={250}
              className="rounded-lg mb-4"
            />
            <p className="text-lightText">
              En populär utsiktsplats som erbjuder panoramavyer över det omgivande landskapet i Söderåsens nationalpark.
            </p>
            <Link href="/platser/kopparhatten" className="text-primary hover:text-accent font-semibold mt-4 block">
              Läs mer &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* New Section 1: Utforska Skånes Geologiska Rikedom */}
      <section className="my-12 p-6 bg-white rounded-lg shadow-lg">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-primary mb-8">Utforska Skånes Geologiska Rikedom</h2>
        <div className="text-center text-lightText text-lg leading-relaxed max-w-3xl mx-auto">
          <p className="mb-4">
            <strong>Skåne</strong> är inte bara vackert på ytan, utan bär också på en fascinerande geologisk historia som sträcker sig miljontals år tillbaka i tiden. Från uråldriga bergsformationer till unika fossil, berättar landskapet historier om kontinenters rörelser, istider och forntida liv.
          </p>
          <p className="mb-4">
            Här kan du läsa om spår av <strong>dinosaurier i Skåne</strong> och lära dig om hur olika <strong>geologiska eror</strong> har format den mark vi står på idag. Vår guide syftar till att lyfta fram dessa dolda skatter och göra geologin tillgänglig för alla.
          </p>
          <Link href="/Geologi-i-Sk-ne" className="bg-primary text-white hover:bg-green-700 px-6 py-3 rounded-full text-lg font-semibold shadow-md transition duration-300 transform hover:scale-105 inline-block mt-4">
            Lär dig mer om Geologin i Skåne &rarr;
          </Link>
        </div>
      </section>

      {/* New Section 2: Populära Utflykter och Sevärdheter i Skåne */}
      <section className="my-12 p-6 bg-gray-100 rounded-lg shadow-lg">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-accent mb-8">Populära Utflykter och Sevärdheter i Skåne</h2>
        <div className="text-center text-lightText text-lg leading-relaxed max-w-3xl mx-auto">
          <p className="mb-4">
            <strong>Skåne</strong> erbjuder ett brett utbud av <strong>utflykter</strong> och <strong>sevärdheter</strong> som passar alla intressen. Oavsett om du söker äventyr i naturen, kulturupplevelser eller historiska platser, finns det alltid något nytt att upptäcka.
          </p>
          <p className="mb-4">
            Använd våra <strong>utflyktstips för Skåne</strong> för att planera ditt nästa äventyr. Från vandringsleder och <strong>geocaching i Skåne</strong> till mysiga <strong>byar i Skåne</strong> och natursköna sjöar – upptäck varför <strong>Skåne</strong> är en perfekt destination för både kortare turer och längre semestrar.
          </p>
          <Link href="/platser" className="bg-accent text-white hover:bg-blue-600 px-6 py-3 rounded-full text-lg font-semibold shadow-md transition duration-300 transform hover:scale-105 inline-block mt-4">
            Se alla våra utflyktsmål i Skåne &rarr;
          </Link>
        </div>
      </section>

      {/* New Section 3: Geopark Skåne - Din Guide till Naturliga Skatter */}
      <section className="my-12 p-6 bg-white rounded-lg shadow-lg">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-primary mb-8">En Guide till Naturliga Skatter</h2>
        <div className="text-center text-lightText text-lg leading-relaxed max-w-3xl mx-auto">
          <p className="mb-4">
            Visionen om en Geopark handlar om att förmedla kunskap om <strong>Skånes geologiska arv</strong> till en bred publik. Denna sida fungerar som en informationsportal om regionens naturresurser, historiska betydelse, och hur allt detta formar vår miljö idag.
          </p>
          <p className="mb-4">
            Lär dig mer om vad en Geopark är och om de olika institutioner och organisationer som arbetar för att främja geologisk kunskap och hållbar turism i regionen.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center mt-4">
            <Link href="/vad-ar-en-geopark" className="bg-secondary text-primary hover:bg-yellow-600 px-6 py-3 rounded-full text-lg font-semibold shadow-md transition duration-300 transform hover:scale-105">
              Vad är en Geopark?
            </Link>
            <Link href="/samarbeten" className="bg-primary text-white hover:bg-green-700 px-6 py-3 rounded-full text-lg font-semibold shadow-md transition duration-300 transform hover:scale-105">
              Samverkan i Regionen
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default HomePage;
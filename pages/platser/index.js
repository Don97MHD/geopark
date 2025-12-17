// pages/platser/index.js
// This page serves as the main index for all places and attractions in Geopark Skåne.
// UPDATED: Removed claims of being "Part of Geopark Skåne". Changed to independent guide tone.

import Layout from '../../components/Layout';
import Image from 'next/image';
import Link from 'next/link';

const PlatserIndexPage = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Platser och Sevärdheter i Skåne - Din Guide till Naturupplevelser",
    "description": "Upptäck Skånes mest fascinerande utflyktsmål och sevärdheter. Utforska Brösarps Backar, Verkeån, Kopparhatten, historiska kvarnstenar och mer.",
    "url": "https://www.geoparkskane.se/platser/",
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
      "@id": "https://www.geoparkskane.se/platser/"
    }
  };

  return (
    <Layout
      title="Platser i Skåne - Utflyktsmål & Sevärdheter i Geopark Skåne Guide"
      description="Din kompletta guide till de bästa utflyktsmålen och sevärdheterna i Skåne. Från geologiska underverk till vackra naturreservat."
      schema={schema}
    >
      <h1 className="text-4xl md:text-5xl font-bold text-primary mb-8 text-center">
        Utforska Platser och Sevärdheter i Skåne
      </h1>

      <section className="bg-white p-6 rounded-lg shadow-lg mb-8">

        <Image
          src="/images/skane-places-overview.jpg"
          alt="Översikt över platser i Skåne"
          width={900}
          height={450}
          className="rounded-lg mb-6 mx-auto"
        />
        <p className="text-lg leading-relaxed text-lightText mb-4">
          Välkommen till <strong>Skåne</strong>, en region som sjuder av naturlig skönhet, fascinerande <strong>geologi</strong> och en mängd <strong>sevärdheter i Skåne</strong>. I denna reseguide har vi samlat de mest intressanta och vackra <strong>utflyktsmål Skåne</strong> har att erbjuda. Oavsett om du söker en lugn <strong>utflykt i Skåne</strong> eller ett äventyrligt <strong>turistmål Skåne</strong>, finns här något för alla.
        </p>
        <p className="text-lg leading-relaxed text-lightText">
          Använd denna sida som din <strong>Skåne karta</strong> för att planera din nästa upptäcktsfärd. Här hittar du <strong>utflyktstips Skåne</strong> som leder dig till allt från majestätiska <strong>berg i Skåne</strong> till glittrande <strong>sjöar i Skåne</strong>.
        </p>
      </section>

      <section className="my-12 p-6 bg-gray-100 rounded-lg shadow-lg">
        <h2 className="text-3xl font-bold text-center text-accent mb-8">Utvalda Platser i Guiden</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Brösarps Backar */}
          <div className="bg-white rounded-lg shadow-md p-6 transform hover:scale-105 transition duration-300">
            <h3 className="text-2xl font-bold text-primary mb-4">Brösarps Backar</h3>
           
            <Image
              src="/images/brosarps-backar-main.jpg"
              alt="Brösarps Backar i Skåne"
              width={400}
              height={250}
              className="rounded-lg mb-4"
            />
            <p className="text-lightText mb-4">
              Ett ikonisk <strong>utflyktsmål Skåne</strong>, känt för sina unika istidsformationer och pittoreska landskap. Perfekt för vandring och naturupplevelser.
            </p>
            <Link href="/platser/brosarps-backar" className="text-accent hover:text-primary font-semibold">
              Läs mer &rarr;
            </Link>
          </div>

          {/* Verkeån */}
          <div className="bg-white rounded-lg shadow-md p-6 transform hover:scale-105 transition duration-300">
            <h3 className="text-2xl font-bold text-primary mb-4">Verkeån Naturreservat</h3>
           
            <Image
              src="/images/verkean-river.jpg"
              alt="Verkeån"
              width={400}
              height={250}
              className="rounded-lg mb-4"
            />
            <p className="text-lightText mb-4">
              En pittoresk å som slingrar sig genom täta skogar och djupa dalar. Ett populärt <strong>utflyktsmål i Skåne</strong> för fiske och <strong>naturupplevelser</strong>.
            </p>
            <Link href="/platser/verkean" className="text-accent hover:text-primary font-semibold">
              Läs mer &rarr;
            </Link>
          </div>

          {/* Kopparhatten */}
          <div className="bg-white rounded-lg shadow-md p-6 transform hover:scale-105 transition duration-300">
            <h3 className="text-2xl font-bold text-primary mb-4">Kopparhatten</h3>
           
            <Image
              src="/images/kopparhatten-view.jpg"
              alt="Kopparhatten i Skåne"
              width={400}
              height={250}
              className="rounded-lg mb-4"
            />
            <p className="text-lightText mb-4">
              En ikonisk utsiktsplats i Söderåsens nationalpark. Erbjuder en av de mest spektakulära vyerna i <strong>Skåne</strong>.
            </p>
            <Link href="/platser/kopparhatten" className="text-accent hover:text-primary font-semibold">
              Läs mer &rarr;
            </Link>
          </div>

          {/* Kvarnsten och Höörs Mölla */}
          <div className="bg-white rounded-lg shadow-md p-6 transform hover:scale-105 transition duration-300">
            <h3 className="text-2xl font-bold text-primary mb-4">Kvarnstenen & Höörs Mölla</h3>
         
            <Image
              src="/images/kvarnsten.jpg"
              alt="Kvarnstenen och Höörs Mölla"
              width={400}
              height={250}
              className="rounded-lg mb-4"
            />
            <p className="text-lightText mb-4">
              Upptäck industriarvet i <strong>Skåne</strong> genom denna historiska kvarnsten och den välbevarade väderkvarnen.
            </p>
            <Link href="/platser/kvarnsten" className="text-accent hover:text-primary font-semibold">
              Läs mer &rarr;
            </Link>
          </div>

          {/* Prästens Badkar */}
          <div className="bg-white rounded-lg shadow-md p-6 transform hover:scale-105 transition duration-300">
            <h3 className="text-2xl font-bold text-primary mb-4">Prästens Badkar</h3>
     
            <Image
              src="/images/prastens-badkar.jpg"
              alt="Prästens Badkar i Vik"
              width={400}
              height={250}
              className="rounded-lg mb-4"
            />
            <p className="text-lightText mb-4">
              Ett fascinerande geologiskt fenomen vid Viks kust, känt för sina perfekt runda klippformationer.
            </p>
            <Link href="/platser/prastens-badkar" className="text-accent hover:text-primary font-semibold">
              Läs mer &rarr;
            </Link>
          </div>

          {/* General Tourist Attractions/Map */}
          <div className="bg-white rounded-lg shadow-md p-6 transform hover:scale-105 transition duration-300">
            <h3 className="text-2xl font-bold text-primary mb-4">Fler <strong>Skåne Sevärdheter</strong></h3>
            
            <Image
              src="/images/skane-tourist-map.jpg"
              alt="Karta över Skånes sevärdheter"
              width={400}
              height={250}
              className="rounded-lg mb-4"
            />
            <p className="text-lightText mb-4">
              Använd vår guide och <strong>Skåne karta</strong> för att upptäcka fler unika platser. Från <strong>Skånes</strong> åsar och <strong>berg i Skåne</strong> till charmiga <strong>byar i Skåne</strong> och möjligheter till <strong>geocaching Skåne</strong>.
            </p>
            <Link href="/Geologi-i-Sk-ne" className="text-accent hover:text-primary font-semibold">
              Se geologisk karta &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* New Section: Planera Din Sommar i Skåne (Plan Your Summer in Skåne) */}
      <section className="my-12 p-6 bg-white rounded-lg shadow-lg">
        <h2 className="text-3xl font-bold text-center text-primary mb-8">Planera Din <strong>Sommar i Skåne</strong></h2>
        <div className="text-center text-lightText text-lg leading-relaxed max-w-3xl mx-auto">
          <p className="mb-4">
            Sommaren i <strong>Skåne</strong> är en fantastisk tid för att utforska regionens <strong>naturtillgångar i Skåne</strong> och njuta av det rika utbudet av <strong>utflyktsmål i Skåne</strong>. Vare sig du är intresserad av <strong>geologi</strong>, vandring, eller bara koppla av vid en <strong>sjö i Skåne</strong>, har vi <strong>utflyktstips i Skåne</strong> för dig.
          </p>
          <p className="mb-4">
            Glöm inte att konsultera en detaljerad <strong>karta Skåne</strong> för en smidig planering av din semester.
          </p>
          <Link href="/kontakt" className="bg-accent text-white hover:bg-blue-600 px-6 py-3 rounded-full text-lg font-semibold shadow-md transition duration-300 transform hover:scale-105 inline-block mt-4">
            Har du frågor? Kontakta oss &rarr;
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default PlatserIndexPage;
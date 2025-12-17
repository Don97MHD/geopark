// pages/samarbeten/index.js
// This page outlines regional initiatives and actors (previously partnerships).
// UPDATED: Completely rewritten to remove claims of direct partnership. Now acts as an informational directory.

import Layout from '../../components/Layout';
import Link from 'next/link';
import Image from 'next/image';

const SamarbetenPage = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "name": "Samverkan och Aktörer inom Skånes Geologi",
    "description": "En översikt över de organisationer, universitet och föreningar som arbetar med att bevara och förmedla Skånes geologiska arv.",
    "url": "https://www.geoparkskane.se/samarbeten/",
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
      "@id": "https://www.geoparkskane.se/samarbeten/"
    }
  };

  return (
    <Layout
      title="Samverkan i Skåne - Nätverk och Initiativ"
      description="Läs om det breda nätverk av organisationer som verkar för Skånes geologi och naturvård."
      schema={schema}
    >
      <h1 className="text-4xl md:text-5xl font-bold text-primary mb-8 text-center">
        Samverkan för Skånes Geologi
      </h1>

      <section className="bg-white p-6 rounded-lg shadow-lg mb-8">
        <p className="text-lg leading-relaxed text-lightText mb-4">
          Arbetet med att bevara, forska om och förmedla kunskap om <strong>Skånes geologiska arv</strong> bygger på ett omfattande nätverk av fristående organisationer, institutioner och initiativ. I regionen finns en stark tradition av samverkan mellan akademi, myndigheter och civilsamhälle.
        </p>
        <p className="text-lg leading-relaxed text-lightText">
          Denna sida fungerar som en guide till de olika aktörer som är engagerade i frågor som rör geologi, naturvård och hållbar utveckling i landskapet.
        </p>
        
        <div className="flex justify-center mt-6">
          <Image
            src="/images/partners-network.jpg"
            alt="Nätverk av geologiska aktörer"
            width={800}
            height={400}
            className="rounded-lg shadow-md"
          />
        </div>
      </section>

      <section className="bg-gray-100 p-6 rounded-lg shadow-lg">
        <h2 className="text-3xl font-bold text-accent mb-6 text-center">Viktiga Aktörer och Områden</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          <div className="bg-white rounded-lg shadow-md p-5 transform hover:scale-105 transition duration-300">
            <h3 className="text-2xl font-semibold text-primary mb-3">Akademiska Institutioner</h3>
            <p className="text-lightText mb-4">
              <strong>Lunds universitet</strong> och Geologiska institutionen spelar en central roll för forskning och utbildning kring berggrunden i södra Sverige.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-5 transform hover:scale-105 transition duration-300">
            <h3 className="text-2xl font-semibold text-primary mb-3">Museer och Utställningar</h3>
            <p className="text-lightText mb-4">
              Flera museer i Skåne arbetar aktivt med att visa upp regionens geologiska historia för allmänheten.
            </p>
            <Link href="#" className="text-accent hover:text-primary font-semibold">
              Hitta museer (kommer snart) &rarr;
            </Link>
          </div>

          <div className="bg-white rounded-lg shadow-md p-5 transform hover:scale-105 transition duration-300">
            <h3 className="text-2xl font-semibold text-primary mb-3">Ideella Föreningar</h3>
            <p className="text-lightText mb-4">
              Det finns ett rikt föreningsliv, inklusive geologiska sällskap och hembygdsföreningar, som bidrar till att hålla kunskapen levande lokalt.
            </p>
          </div>

           <div className="bg-white rounded-lg shadow-md p-5 transform hover:scale-105 transition duration-300">
            <h3 className="text-2xl font-semibold text-primary mb-3">Samhällsutveckling</h3>
            <p className="text-lightText mb-4">
              Kommuner och länsstyrelse driver ofta projekt för hållbar utveckling och stadsplanering, exempelvis kring vattenfrågor i Kristianstadsbassängen.
            </p>
          </div>

           <div className="bg-white rounded-lg shadow-md p-5 transform hover:scale-105 transition duration-300">
            <h3 className="text-2xl font-semibold text-primary mb-3">Naturpedagogik</h3>
            <p className="text-lightText mb-4">
              Verksamheter som Havsdrakarnas Hus och Söderåsens Naturskola erbjuder viktiga pedagogiska insatser för skolor och allmänhet.
            </p>
          </div>

           <div className="bg-white rounded-lg shadow-md p-5 transform hover:scale-105 transition duration-300">
            <h3 className="text-2xl font-semibold text-primary mb-3">Regionala Projekt</h3>
            <p className="text-lightText mb-4">
              Här samlar vi information om olika projekt, både pågående och avslutade, som rör Skånes unika miljöer.
            </p>
             <Link href="/samarbeten/projekt" className="text-accent hover:text-primary font-semibold">
              Läs om projekt &rarr;
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default SamarbetenPage;
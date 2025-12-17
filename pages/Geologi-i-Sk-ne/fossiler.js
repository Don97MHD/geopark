// pages/Geologi-i-Sk-ne/fossiler.js
// This page provides information about fossils in Skåne.
// UPDATED: Schema author/publisher changed to Neronet Academy AB.

import Layout from '../../components/Layout';
import Image from 'next/image';
import Link from 'next/link';

const FossilerPage = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Fossil i Skåne: Tidsfönster till det förflutna",
    "image": [
      "https://www.geoparkskane.se/images/skane-fossils.jpg"
    ],
    "datePublished": "2024-06-14T11:00:00+01:00",
    "dateModified": "2025-06-14T11:00:00+01:00", // Updated date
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
    "description": "Utforska de fascinerande fossilen som hittats i Skåne och lär dig om det forntida liv som en gång blomstrade i regionen.",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.geoparkskane.se/Geologi-i-Sk-ne/fossiler/"
    }
  };

  return (
    <Layout
      title="Fossil i Skåne - Spår från Forntiden"
      description="Dyk in i fossilvärlden i Skåne och upptäck kvarlevor av forntida växter och djur som berättar om regionens geologiska förflutna."
      schema={schema}
    >
      <h1 className="text-4xl md:text-5xl font-bold text-primary mb-8 text-center">
        Fossil i Skåne
      </h1>

      <section className="bg-white p-6 rounded-lg shadow-lg mb-8">

        <Image
          src="/images/skane-fossils.jpg"
          alt="Samling fossiler från Skåne"
          width={900}
          height={450}
          className="rounded-lg mb-6 mx-auto"
        />
        <p className="text-lg leading-relaxed text-lightText mb-4">
          Skåne är känt för sina rika fyndigheter av fossil som sträcker sig över flera geologiska perioder, från Ordovicium till Krita och Jura. Dessa fossiler ger oss en ovärderlig inblick i de livsformer och ekosystem som en gång existerade i regionen.
        </p>
        <p className="text-lg leading-relaxed text-lightText mb-4">
          Från mikroskopiska organismer till stora dinosaurieavtryck, varje fossil berättar en del av Skånes långa och fascinerande historia.
        </p>
        <p className="text-lg leading-relaxed text-lightText">
          Mer detaljerad information om olika typer av fossiler och var de kan hittas i Skåne kommer löpande att uppdateras i denna guide.
        </p>
      </section>
      <div className="text-center mt-6">
        <Link href="/Geologi-i-Sk-ne" className="bg-accent text-white px-6 py-3 rounded-full hover:bg-blue-600 transition duration-300">
          Tillbaka till Geologin i Skåne &rarr;
        </Link>
      </div>
    </Layout>
  );
};

export default FossilerPage;
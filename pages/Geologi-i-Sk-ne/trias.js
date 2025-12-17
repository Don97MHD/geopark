// pages/Geologi-i-Sk-ne/trias.js
// This page provides information about the Triassic period in Skåne.
// UPDATED: Schema author/publisher changed to Neronet Academy AB.

import Layout from '../../components/Layout';
import Image from 'next/image';
import Link from 'next/link';

const TriasPage = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Triasperioden i Skåne: En tidsresa",
    "image": [
      "https://www.geoparkskane.se/images/triassic-landscape.jpg"
    ],
    "datePublished": "2024-06-14T10:45:00+01:00",
    "dateModified": "2025-06-14T10:45:00+01:00", // Updated date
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
    "description": "Lär dig mer om Triasperioden i Skåne, dess klimat, flora och fauna, och hur den bidrog till regionens geologiska historia.",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.geoparkskane.se/Geologi-i-Sk-ne/trias/"
    }
  };

  return (
    <Layout
      title="Trias i Skåne - Liv och Landskap"
      description="Upptäck Triasperioden i Skåne, en viktig era för kolbildning och utveckling av dinosaurier."
      schema={schema}
    >
      <h1 className="text-4xl md:text-5xl font-bold text-primary mb-8 text-center">
        Triasperioden i Skåne
      </h1>

      <section className="bg-white p-6 rounded-lg shadow-lg mb-8">
    
        <Image
          src="/images/triassic-landscape.jpg"
          alt="Triasperiodens landskap i Skåne"
          width={900}
          height={450}
          className="rounded-lg mb-6 mx-auto"
        />
        <p className="text-lg leading-relaxed text-lightText mb-4">
          <strong>Trias</strong>perioden (ca 252-201 miljoner år sedan) markerade början på Mesozoikum, dinosauriernas era. Under denna tid var klimatet globalt varmt och torrt, och stora delar av jorden var täckta av öknar. Skåne upplevde dock perioder med fuktigare förhållanden, vilket ledde till bildning av vegetation som senare skulle bli stenkol.
        </p>
        <p className="text-lg leading-relaxed text-lightText mb-4">
          Det är under <strong>Trias</strong> som de första dinosaurierna dök upp, och spår av forntida växt- och djurliv kan hittas i de sedimentära bergarterna från denna period i Skåne. Att förstå perioden <strong>efter Trias</strong> är också avgörande för att förstå utvecklingen av livet på jorden.
        </p>
        <p className="text-lg leading-relaxed text-lightText">
          Denna guide uppdateras löpande med mer information om Trias i Skåne och dess betydelse för dagens landskap.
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

export default TriasPage;
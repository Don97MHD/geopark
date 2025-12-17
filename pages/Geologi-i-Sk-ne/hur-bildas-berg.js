// pages/Geologi-i-Sk-ne/hur-bildas-berg.js
// This page provides information about how mountains/rocks are formed.
// UPDATED: Schema author/publisher changed to Neronet Academy AB.

import Layout from '../../components/Layout';
import Image from 'next/image';
import Link from 'next/link';

const HurBildasBergPage = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Hur berg bildas: En översikt över geologiska processer",
    "image": [
      "https://www.geoparkskane.se/images/mountain-formation-diagram.jpg"
    ],
    "datePublished": "2024-06-14T11:15:00+01:00",
    "dateModified": "2025-06-14T11:15:00+01:00", // Updated date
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
    "description": "Lär dig om de komplexa geologiska processerna som formar berg och landskap, inklusive plattektonik och vulkanisk aktivitet.",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.geoparkskane.se/Geologi-i-Sk-ne/hur-bildas-berg/"
    }
  };

  return (
    <Layout
      title="Hur Berg Bildas - Jordens Formande Krafter"
      description="Förstå de grundläggande processerna bakom bergsbildning, från vulkanism till erosion, och hur de påverkat Skånes landskap."
      schema={schema}
    >
      <h1 className="text-4xl md:text-5xl font-bold text-primary mb-8 text-center">
        Hur Berg Bildas
      </h1>

      <section className="bg-white p-6 rounded-lg shadow-lg mb-8">

        <Image
          src="/images/mountain-formation-diagram.jpg"
          alt="Diagram över bergsbildning"
          width={900}
          height={450}
          className="rounded-lg mb-6 mx-auto"
        />
        <p className="text-lg leading-relaxed text-lightText mb-4">
          Processen för <strong>hur berg bildas</strong> är komplex och involverar miljontals år av geologisk aktivitet. De viktigaste faktorerna inkluderar plattektonik, där jordens stora plattor kolliderar, glider isär eller glider mot varandra. Detta kan leda till veckning, förkastningar och vulkanisk aktivitet.
        </p>
        <p className="text-lg leading-relaxed text-lightText mb-4">
          I Skåne ser vi effekterna av dessa processer i form av kullar, åsar och olika bergartstyper som diabas. Även erosion genom is, vatten och vind spelar en stor roll i att forma det landskap vi ser idag. Vi kan också reflektera över <strong>hur har stenkol bildats</strong> som en del av de geologiska processerna som formar jordskorpan.
        </p>
        <p className="text-lg leading-relaxed text-lightText">
          Denna guide uppdateras löpande med mer detaljerad information om olika bergsbildningsprocesser och hur de specifikt har påverkat Skånes unika landskap.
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

export default HurBildasBergPage;
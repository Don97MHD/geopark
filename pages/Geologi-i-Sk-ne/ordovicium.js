// pages/Geologi-i-Sk-ne/ordovicium.js
// This page provides detailed information about the Ordovician period in Skåne.
// UPDATED: Schema author/publisher changed to Neronet Academy AB.

import Layout from '../../components/Layout';
import Image from 'next/image';
import Link from 'next/link';

const OrdoviciumPage = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Ordovicium i Skåne: En forntida undervärld",
    "image": [
      "https://www.geoparkskane.se/images/ordovicium-seafloor.jpg"
    ],
    "datePublished": "2024-06-14T10:00:00+01:00",
    "dateModified": "2025-06-14T10:00:00+01:00", // Updated date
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
    "description": "Dyk ner i den rika historien om Ordovicium i Skåne. Upptäck fossiler och bergsformationer från en tid då Skåne var täckt av hav.",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.geoparkskane.se/Geologi-i-Sk-ne/ordovicium/"
    }
  };

  return (
    <Layout
      title="Ordovicium i Skåne - Forntida Hav och Bergarter"
      description="Lär dig om Ordoviciumperioden i Skåne, en tid då regionen var ett tropiskt hav fullt av unikt marint liv."
      schema={schema}
    >
      <h1 className="text-4xl md:text-5xl font-bold text-primary mb-8 text-center">
        Ordovicium i Skåne
      </h1>

      <section className="bg-white p-6 rounded-lg shadow-lg mb-8">
        {/* AI Image Prompt: An illustration of a vibrant Ordovician seafloor with trilobites, nautiloids, and other ancient marine life, in clear, blue water.
            Local Image Name: ordovicium-seafloor.jpg */}
        <Image
          src="/images/ordovicium-seafloor.jpg"
          alt="Ordovicium hav i Skåne"
          width={900}
          height={450}
          className="rounded-lg mb-6 mx-auto"
        />
        <p className="text-lg leading-relaxed text-lightText mb-4">
          Ordoviciumperioden, som sträckte sig från cirka 485 till 443 miljoner år sedan, var en tid då det område som idag är Skåne låg täckt av ett tropiskt hav. Detta hav vimlade av liv, och resterna av dessa forntida varelser finns idag bevarade som fossiler i Skånes berggrund.
        </p>
        <p className="text-lg leading-relaxed text-lightText mb-4">
          Under denna period var jordens kontinenter samlade på ett annat sätt än idag, och den geologiska aktiviteten var intensiv. I Skåne kan man hitta skiffer och kalksten som vittnar om denna avlägsna tid.
        </p>
        <h2 className="text-3xl font-bold text-accent mt-8 mb-4">Typiska Fossiler</h2>
        <p className="text-lg leading-relaxed text-lightText mb-4">
          Bland de mest kända fossilen från Ordovicium i Skåne finns trilobiter, graptoliter och bläckfiskar. Dessa djur ger oss ledtrådar till de ekosystem som blomstrade under denna period.
        </p>
        <Link href="/Geologi-i-Sk-ne/fossiler" className="text-primary hover:text-accent font-semibold">
          Läs mer om fossiler i Skåne &rarr;
        </Link>
      </section>
    </Layout>
  );
};

export default OrdoviciumPage;
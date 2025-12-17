// pages/Geologi-i-Sk-ne/diabaser.js
// This page details information about Diabase rocks in Skåne.
// UPDATED: Schema author/publisher changed to Neronet Academy AB. Text neutralized.

import Layout from '../../components/Layout';
import Image from 'next/image';
import Link from 'next/link';

const DiabaserPage = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Diabaser i Skåne: De svarta bergarternas historia",
    "image": [
      "https://www.geoparkskane.se/images/diabaser-skane.jpg"
    ],
    "datePublished": "2024-06-14T10:15:00+01:00",
    "dateModified": "2025-06-14T10:15:00+01:00", // Updated date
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
    "description": "Utforska de mörka diabasbergarterna som är vanliga i Skåne. Lär dig om deras vulkaniska ursprung och hur de har format landskapet.",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.geoparkskane.se/Geologi-i-Sk-ne/diabaser/"
    }
  };

  return (
    <Layout
      title="Diabaser i Skåne - Svarta Bergarters Hemlighet"
      description="Djupdyk i Skånes diabasbergarter, deras bildning och betydelse för regionens geologiska landskap."
      schema={schema}
    >
      <h1 className="text-4xl md:text-5xl font-bold text-primary mb-8 text-center">
        Diabaser i Skåne
      </h1>

      <section className="bg-white p-6 rounded-lg shadow-lg mb-8">
        {/* AI Image Prompt: A close-up, high-resolution shot of a dark diabase rock with visible mineral grains and a rough texture. Natural outdoor lighting.
            Local Image Name: diabaser-skane.jpg */}
        <Image
          src="/images/diabaser-skane.jpg" // Image path updated to local
          alt="Diabasbergart i Skåne"
          width={900}
          height={450}
          className="rounded-lg mb-6 mx-auto"
        />
        <p className="text-lg leading-relaxed text-lightText mb-4">
          <strong>Diabas</strong> är en mörk, <strong>finkornig bergart</strong> som är mycket vanlig i Skåne. Den bildades när magma trängde upp i sprickor i äldre bergarter och stelnade under jordytan. Dessa <strong>intrusioner</strong> är ofta synliga som mörka stråk i det ljusare landskapet.
        </p>
        <p className="text-lg leading-relaxed text-lightText mb-4">
          Diabasens hårdhet och motståndskraft mot vittring har gjort att den ofta bildar höjder och kullar i landskapet, vilket ger en karaktäristisk prägel åt Skåne. Detta är en typisk <strong>svart bergart</strong> som man kan finna i regionen.
        </p>
        <h2 className="text-3xl font-bold text-accent mt-8 mb-4">Olika Bergarter och Bildningsprocesser</h2>
        <p className="text-lg leading-relaxed text-lightText mb-4">
          Att studera <strong>svart diabas i Skåne</strong> bidrar till förståelsen för hur <strong>berg bildas</strong> och hur jordskorpan utvecklas. Det finns många <strong>olika bergarter</strong>, och varje typ berättar en unik historia om geologiska processer. Spår av <strong>veckning</strong> kan också observeras som ett resultat av krafter i jordskorpan.
        </p>
        <p className="text-lg leading-relaxed text-lightText mb-4">
          Även om `svart bergsrt` är en förekommande sökfras, är <strong>svart bergart</strong> den korrekta termen för att beskriva diabasens färg och beskaffenhet.
        </p>
        <Link href="/Geologi-i-Sk-ne/hur-bildas-berg" className="text-primary hover:text-accent font-semibold">
          Läs mer om hur berg bildas &rarr;
        </Link>
      </section>
    </Layout>
  );
};

export default DiabaserPage;
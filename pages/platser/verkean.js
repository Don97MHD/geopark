// pages/platser/verkean.js
// This page provides information about Verkeån in Skåne.
// UPDATED: Added Neronet Academy AB ownership to Schema.

import Layout from '../../components/Layout';
import Image from 'next/image';
import Link from 'next/link';

const VerkeanPage = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "TouristAttraction",
    "name": "Verkeån – Naturreservat och Vildmark",
    "description": "Utforska Verkeåns vackra naturreservat i Skåne, känt för sin rika biologiska mångfald och lugna vandringsleder.",
    "image": [
      "https://www.geoparkskane.se/images/verkean-river.jpg"
    ],
    "url": "https://www.geoparkskane.se/platser/verkean/",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Brösarp", // Approximate location
      "addressRegion": "Skåne län",
      "addressCountry": "SE"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "55.74", // Approximate coordinates
      "longitude": "14.07"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Neronet Academy AB"
    },
    "hasMap": "https://www.google.com/maps/search/Verkeån/"
  };

  return (
    <Layout
      title="Verkeån - En Naturoas i Skåne"
      description="Upplev den orörda naturen längs Verkeån, en perfekt plats för vandring, fiske och att njuta av Skånes vildmark."
      schema={schema}
    >
      <h1 className="text-4xl md:text-5xl font-bold text-primary mb-8 text-center">
        Verkeån
      </h1>

      <section className="bg-white p-6 rounded-lg shadow-lg mb-8">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
          
            <Image
              src="/images/verkean-river.jpg"
              alt="Verkeån floden"
              width={700}
              height={450}
              className="rounded-lg shadow-md mx-auto"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-accent mb-4">Naturens Skönhet vid Verkeån</h2>
            <p className="text-lg leading-relaxed text-lightText mb-4">
              Verkeån är en av Skånes vackraste åar, som sträcker sig genom ett naturreservat med rik biologisk mångfald. Ån har grävt sig djupt ner i landskapet och skapat en fantastisk ravin med branta sluttningar täckta av ädellövskog.
            </p>
            <p className="text-lg leading-relaxed text-lightText">
              Området är perfekt för den som söker lugn och ro i naturen, med många vandringsleder som följer ån och erbjuder vackra vyer och möjligheter att se vilda djur. Verkeån är också populär bland sportfiskare.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-gray-100 p-6 rounded-lg shadow-lg">
        <h2 className="text-3xl font-bold text-primary mb-6 text-center">Aktiviteter</h2>
        <ul className="list-disc list-inside text-lg text-lightText space-y-2">
          <li><strong>Vandring:</strong> Flera markerade leder med varierande svårighetsgrad.</li>
          <li><strong>Fiske:</strong> Fiskekort krävs för fiske i ån (lax och öring).</li>
          <li><strong>Fågelskådning:</strong> Rikt fågelliv, särskilt under flyttfågelperioden.</li>
          <li><strong>Picknick:</strong> Flera vackra platser för en avkopplande picknick.</li>
        </ul>
      </section>
      <div className="text-center mt-6">
        <Link href="/platser/brosarps-backar" className="bg-accent text-white px-6 py-3 rounded-full hover:bg-blue-600 transition duration-300">
          Utforska Brösarps Backar &rarr;
        </Link>
      </div>
    </Layout>
  );
};

export default VerkeanPage;
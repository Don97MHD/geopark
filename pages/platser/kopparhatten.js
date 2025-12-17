// pages/platser/kopparhatten.js
// This page provides information about Kopparhatten viewpoint in Skåne.
// UPDATED: Fixed malformed Schema URLs. Added Neronet Academy AB ownership.

import Layout from '../../components/Layout';
import Image from 'next/image';
import Link from 'next/link';

const KopparhattenPage = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "TouristAttraction",
    "name": "Kopparhatten - Utsiktsplats i Söderåsens Nationalpark",
    "description": "Kopparhatten erbjuder en fantastisk panoramavy över Söderåsens nationalpark och dess dramatiska sprickdalar. Besök denna ikoniska plats i Skåne.",
    "image": [
      "https://www.geoparkskane.se/images/kopparhatten-view.jpg"
    ],
    "url": "https://www.geoparkskane.se/platser/kopparhatten/",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Skäralid",
      "addressRegion": "Skåne län",
      "addressCountry": "SE"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "56.035",
      "longitude": "13.250"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Neronet Academy AB"
    },
    "hasMap": "https://www.google.com/maps/search/Kopparhatten/"
  };

  return (
    <Layout
      title="Kopparhatten Skåne - Spektakulär Utsikt i Söderåsen"
      description="Besök Kopparhatten i Skåne, en ikonisk utsiktsplats i Söderåsens nationalpark, och upplev några av regionens mest spektakulära vyer."
      schema={schema}
    >
      <h1 className="text-4xl md:text-5xl font-bold text-primary mb-8 text-center">
        Kopparhatten Skåne
      </h1>

      <section className="bg-white p-6 rounded-lg shadow-lg mb-8">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <Image
              src="/images/kopparhatten-view.jpg"
              alt="Utsikt från Kopparhatten i Skåne"
              width={700}
              height={450}
              className="rounded-lg shadow-md mx-auto"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-accent mb-4">En Ikonisk Utsikt i Söderåsen Nationalpark</h2>
            <p className="text-lg leading-relaxed text-lightText mb-4">
              <strong>Kopparhatten i Skåne</strong> är en av Söderåsens nationalparks mest kända och besökta platser. Från denna utsiktsplats får besökare en magnifik panoramavy över Skäralids djupa sprickdal och de omgivande vidsträckta skogarna. Det är en perfekt plats för att uppleva den storslagna naturen i <strong>Skåne</strong>.
            </p>
            <p className="text-lg leading-relaxed text-lightText">
              Namnet "Kopparhatten" kommer från de kopparfärgade klippväggarna som är särskilt framträdande i solnedgången. Det är en idealisk plats för fotografering och för att bara sitta och insupa <strong>Skånes</strong> storslagna natur. Många anser detta vara en av de främsta <strong>sevärdheter i Skåne</strong>.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-gray-100 p-6 rounded-lg shadow-lg">
        <h2 className="text-3xl font-bold text-primary mb-6 text-center">Upptäck Söderåsens Nationalpark</h2>
        <p className="text-lg leading-relaxed text-lightText mb-4">
          Kopparhatten är en del av Söderåsens nationalpark, som är känd för sin unika <strong>geologi</strong>, djupa dalar och rika flora och fauna. Parken erbjuder många vandringsleder för alla nivåer, från korta promenader till mer utmanande <strong>utflykter i Skåne</strong>.
        </p>
        <p className="text-lg leading-relaxed text-lightText">
          Vid ett besök rekommenderas även nationalparkens naturum för att lära sig mer om området och dess historia. Även <strong>Söderåsens naturskola</strong> är verksam i området med fokus på utomhuspedagogik.
        </p>
        <div className="text-center mt-6">
          <Link href="https://www.sverigesnationalparker.se/park/soderasens-nationalpark/" target="_blank" rel="noopener noreferrer" className="bg-accent text-white px-6 py-3 rounded-full hover:bg-blue-600 transition duration-300">
            Besök Nationalparkens officiella sida &rarr;
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default KopparhattenPage;
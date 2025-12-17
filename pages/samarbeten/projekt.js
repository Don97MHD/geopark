// pages/samarbeten/projekt.js
// This page lists regional projects.
// UPDATED: Rewritten to be an informational list of third-party projects, not "our" projects.

import Layout from '../../components/Layout';
import Link from 'next/link';

const ProjektPage = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Geologiska Projekt och Initiativ i Skåne",
    "description": "En sammanställning av olika projekt i regionen som bidrar till geologisk kunskap och hållbar utveckling.",
    "url": "https://www.geoparkskane.se/samarbeten/projekt/",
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
      "@id": "https://www.geoparkskane.se/samarbeten/projekt/"
    }
  };

  return (
    <Layout
      title="Projekt och Initiativ - Geologi i Skåne"
      description="Läs om spännande projekt och initiativ som rör Skånes geologi, naturvård och besöksmål."
      schema={schema}
    >
      <h1 className="text-4xl md:text-5xl font-bold text-primary mb-8 text-center">
        Projekt och Initiativ i Skåne
      </h1>

      <section className="bg-white p-6 rounded-lg shadow-lg mb-8">
        <p className="text-lg leading-relaxed text-lightText mb-4">
          Runt om i Skåne pågår ständigt arbete för att lyfta fram regionens unika naturarv. Olika aktörer, från universitet till lokala föreningar, driver projekt som syftar till att öka kunskapen om geologin, skydda värdefulla områden och utveckla besöksnäringen.
        </p>
        <p className="text-lg leading-relaxed text-lightText">
          På denna sida har vi sammanställt information om några av de mest intressanta initiativen, inklusive de som rör kända formationer som "Prästens Badkar", Skånes åsar och berg, samt forskning kring "Tornquistzonen".
        </p>
      </section>

      <section className="bg-gray-100 p-6 rounded-lg shadow-lg">
        <h2 className="text-3xl font-bold text-accent mb-6 text-center">Exempel på Regionala Projekt</h2>
        <div className="grid md:grid-cols-2 gap-6">
          
          <div className="bg-white rounded-lg shadow-md p-5 transform hover:scale-105 transition duration-300">
            <h3 className="text-2xl font-semibold text-primary mb-3">Bevarande av Prästens Badkar</h3>
            <p className="text-lightText mb-4">
              Initiativ för att säkerställa bevarande och tillgänglighet av den unika klippformationen vid Vik.
            </p>
            <Link href="/platser/prastens-badkar" className="text-accent hover:text-primary font-semibold">
              Läs mer om platsen &rarr;
            </Link>
          </div>

          <div className="bg-white rounded-lg shadow-md p-5 transform hover:scale-105 transition duration-300">
            <h3 className="text-2xl font-semibold text-primary mb-3">Skånes Åsar och Berg</h3>
            <p className="text-lightText mb-4">
              Studier och informationsinsatser som förklarar hur Skånes karaktäristiska landskap har formats och dess ekologiska betydelse idag.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-5 transform hover:scale-105 transition duration-300">
            <h3 className="text-2xl font-semibold text-primary mb-3">Tornquistzonen</h3>
            <p className="text-lightText mb-4">
              Forskning vid universitet om den viktiga Tornquistzonen och dess påverkan på Skånes geologi genom årmiljonerna.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-5 transform hover:scale-105 transition duration-300">
            <h3 className="text-2xl font-semibold text-primary mb-3">Nyvångs Gruva</h3>
            <p className="text-lightText mb-4">
              Lokala projekt som rör den historiska gruvan i Nyvång och dess betydelse för kolbrytningens historia i Skåne.
            </p>
             <Link href="#" className="text-accent hover:text-primary font-semibold">
              (Mer info kommer) &rarr;
            </Link>
          </div>

        </div>
      </section>
      <div className="text-center mt-6">
        <Link href="/samarbeten" className="bg-accent text-white px-6 py-3 rounded-full hover:bg-blue-600 transition duration-300">
          Tillbaka till Samverkan &rarr;
        </Link>
      </div>
    </Layout>
  );
};

export default ProjektPage;
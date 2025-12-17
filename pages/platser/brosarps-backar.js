// pages/platser/brosarps-backar.js
// This page is dedicated to Brösarps Backar, a major attraction.
// UPDATED: Text neutralized to remove implied official Geopark ownership. Added Neronet Academy AB to Schema.

import Layout from '../../components/Layout';
import Image from 'next/image';
import Link from 'next/link';

const BrosarpsBackarPage = () => {
  // Schema Markup for TouristAttraction and FAQPage
  const brosarpsBackarSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TouristAttraction",
        "name": "Brösarps backar",
        "description": "Ett av Skånes mest kända naturmål, känt för sina unika istidsformationer och gröna landskap.",
        "image": [
          "https://www.geoparkskane.se/images/brosarps-backar-main.jpg", 
          "https://www.geoparkskane.se/images/brosarps-backar-view.jpg"
        ],
        "url": "https://www.geoparkskane.se/platser/brosarps-backar/",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Brösarp",
          "addressRegion": "Skåne län",
          "addressCountry": "SE"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": "55.7056", 
          "longitude": "14.1378" 
        },
        "sameAs": [
          "https://sv.wikipedia.org/wiki/Br%C3%B6sarps_backar"
        ]
      },
      {
         "@type": "WebPage",
         "@id": "https://www.geoparkskane.se/platser/brosarps-backar/",
         "publisher": {
             "@type": "Organization",
             "name": "Neronet Academy AB"
         }
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Kan jag ta med min hund?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Ja, hundar är tillåtna i Brösarps backar, men de måste hållas kopplade hela tiden för att skydda djurlivet och visa hänsyn till andra besökare."
            }
          },
          {
            "@type": "Question",
            "name": "Vilken är den bästa tiden att besöka?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Brösarps backar är vackra året runt, men våren (för vildblommorna) och hösten (för trädens färger) anses vara de mest populära tiderna."
            }
          },
          {
            "@type": "Question",
            "name": "Finns det någon entréavgift?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Nej, inträdet till Brösarps backar är gratis och öppet för allmänheten."
            }
          }
        ]
      }
    ]
  };

  return (
    <Layout
      title="Brösarps Backar - Skånes Geologiska Juvel"
      description="Utforska de förtrollande Brösarps backar i Skåne. En omfattande guide för vandring, kartor och parkeringsplatser i denna berömda naturdestination."
      schema={brosarpsBackarSchema}
    >
      <h1 className="text-4xl md:text-5xl font-bold text-primary mb-8 text-center">
        Brösarps backar
      </h1>

      <section className="bg-white p-6 rounded-lg shadow-lg mb-8">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <Image
              src="/images/brosarps-backar-main.jpg"
              alt="Översiktsbild av Brösarps Backar"
              width={700}
              height={450}
              className="rounded-lg shadow-md mx-auto"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-accent mb-4">Skånes Geologiska Juvel</h2>
            <p className="text-lg leading-relaxed text-lightText mb-4">
              Brösarps backar är ett av de mest framstående naturmålen i Skåne, södra Sverige. Dessa kullar är kända för sina unika landskap som formats av istiderna, med böljande terräng, djupa dalar och gröna gräsmarker. Det är en idealisk destination för vandring, att njuta av naturen och att skåda fåglar.
            </p>
            <p className="text-lg leading-relaxed text-lightText">
              Denna plats är av stor geologisk och miljömässig betydelse och utgör en viktig del av det skånska naturarvet som lockar besökare från hela världen.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-gray-100 p-6 rounded-lg shadow-lg mb-8">
        <h2 className="text-3xl font-bold text-primary mb-6 text-center">Information för Besökare</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-2xl font-semibold text-accent mb-3">Kartor och Stigar</h3>
            <p className="text-lightText mb-4">
              Detaljerade kartor för olika vandringsleder i Brösarps backar finns ofta vid entréerna. Du kan hitta korta leder för familjer och längre leder för erfarna vandrare. Se till att ha koll på kartan innan du börjar.
            </p>
            <Image
              src="/images/brosarps-backar-view.jpg"
              alt="Karta över Brösarps Backar"
              width={500}
              height={300}
              className="rounded-lg shadow-sm mb-4"
            />
            <Link href="#" className="text-primary hover:text-accent font-semibold block">
              Se interaktiv karta (extern länk) &rarr;
            </Link>
          </div>
          <div>
            <h3 className="text-2xl font-semibold text-accent mb-3">Parkeringsplatser och Rastplatser</h3>
            <p className="text-lightText mb-4">
              Det finns flera avsedda parkeringsplatser nära Brösarps backar. Den mest kända ligger nära huvudentrén och erbjuder enkel tillgång till stigarna. Mindre rastplatser och bänkar finns också längs vissa leder.
            </p>
            <ul className="list-disc list-inside text-lightText">
              <li><strong>Huvudparkeringar:</strong> Skyltade från vägarna.</li>
              <li><strong>Rastplatser:</strong> Finns längs utvalda leder.</li>
              <li><strong>Faciliteter:</strong> Toaletter kan finnas tillgängliga vid större parkeringar.</li>
            </ul>
            <p className="text-lightText mt-4">
              Vi rekommenderar alltid att kontrollera aktuell information hos Länsstyrelsen före ditt besök.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white p-6 rounded-lg shadow-lg">
        <h2 className="text-3xl font-bold text-accent mb-6 text-center">Vanliga Frågor (FAQ)</h2>
        {/* FAQ Section, ideal for FAQPage Schema */}
        <div className="space-y-4">
          <div className="border border-gray-200 rounded-lg p-4">
            <h3 className="text-xl font-semibold text-primary mb-2">Kan jag ta med min hund?</h3>
            <p className="text-lightText">Ja, hundar är tillåtna i Brösarps backar, men de måste hållas kopplade i alla tider för att bevara djurlivet och respektera betesdjur och andra besökare.</p>
          </div>
          <div className="border border-gray-200 rounded-lg p-4">
            <h3 className="text-xl font-semibold text-primary mb-2">Vilken är den bästa tiden att besöka?</h3>
            <p className="text-lightText">Brösarps backar är vackra året runt, men våren (för vildblommorna) och hösten (för trädens färger) anses vara de mest populära tiderna.</p>
          </div>
          <div className="border border-gray-200 rounded-lg p-4">
            <h3 className="text-xl font-semibold text-primary mb-2">Finns det någon entréavgift?</h3>
            <p className="text-lightText">Nej, inträdet till naturreservatet Brösarps backar är gratis och öppet för allmänheten.</p>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default BrosarpsBackarPage;
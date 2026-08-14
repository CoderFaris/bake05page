import Navbar from "@/components/Navbar";
import Button from "@/components/Button";
import Footer from "@/components/Footer";

export const metadata = {
  title: "O nama | Bake05",
  description:
    "Upoznajte Bake05 i saznajte zašto nam korisnici povjeravaju svoje računare.",
};

const navLinks = [
  { href: "/", text: "Početna" },
  { href: "/about", text: "O nama" },
  { href: "/contact", text: "Kontakt" },
];

const reasons = [
  {
    title: "Sertifikovani tehničari",
    description:
      "Naš tim je obučen i sertifikovan za sve glavne brendove i operativne sisteme.",
  },
  {
    title: "Transparentne cijene",
    description:
      "Procjenu odobravate prije nego što počnemo s radom. Bez skrivenih troškova i iznenađenja.",
  },
  {
    title: "Brza isporuka",
    description:
      "Većina popravki gotova je u roku od 24 sata, uz opciju istog dana za hitne poslove.",
  },
  {
    title: "Garancija na popravke",
    description:
      "Svaka popravka obuhvaćena je našom garancijom od 90 dana, pa možete biti sigurni da potraje.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar links={navLinks} />
      <main className="flex-1">
        <section className="bg-gradient-to-b from-white to-gray-100 dark:from-gray-950 dark:to-gray-900">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="max-w-3xl">
              <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-4xl lg:text-5xl">
                O Bake05
              </h1>
              <p className="mt-6 text-lg text-gray-600 dark:text-gray-400">
                Više od deset godina pouzdan smo servis za popravku računara,
                laptopa i sve tehnike. Ono što je počelo kao hobi u garaži,
                danas je servis s kompletnom ponudom usluga kojem vjeruju
                stotine porodica i firmi.
              </p>
              <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
                Vjerujemo da niko ne bi trebao biti taoc pokvarenog računara.
                Zato su naše cijene poštene, naši savjeti iskreni, a naš rad
                garantovan.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white dark:bg-gray-900">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
              Zašto izabrati nas
            </h2>
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {reasons.map((reason) => (
                <div
                  key={reason.title}
                  className="rounded-2xl border border-gray-200 bg-gray-50 p-6 dark:border-gray-800 dark:bg-gray-800/50"
                >
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {reason.title}
                  </h3>
                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                    {reason.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-gray-100 dark:bg-gray-950">
          <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 sm:py-20 lg:px-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
              Imate problem koji možemo popraviti?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-gray-600 dark:text-gray-400">
              Recite nam šta nije u redu i preuzimamo stvar. Brza i prijateljska
              usluga garantovana.
            </p>
            <div className="mt-6">
              <Button href="/contact">Kontaktirajte nas</Button>
            </div>
          </div>
        </section>
      </main>
      <Footer links={navLinks} />
    </>
  );
}

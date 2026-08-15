"use client";

import { ReactTyped } from "react-typed";
import Navbar from "@/components/Navbar";
import Button from "@/components/Button";
import Footer from "@/components/Footer";
import PcCard from "@/components/PcCard";

const navLinks = [
  { href: "/", text: "Početna" },
  { href: "/about", text: "O nama" },
  { href: "/contact", text: "Kontakt" },
];

const olxUrl = "https://olx.ba/profil/BakirArtikli/aktivni";

const olxFeatures = [
  "Novi i polovni računari po povoljnim cijenama",
  "Sklapanje računara tačno po vašim zahtjevima",
  "Svaki računar testiran i uz garanciju",
];

const pcsForSale = [
  {
    name: "Gaming računar — i5-12400F / RTX 3060",
    price: 2400,
    sold: false,
    specs: [
      { label: "Procesor", value: "Intel Core i5-12400F" },
      { label: "Grafička kartica", value: "RTX 3060 12GB" },
      { label: "RAM", value: "16GB DDR4 3200MHz" },
      { label: "Disk", value: "512GB SSD NVMe" },
    ],
  },
  {
    name: "Office računar — Ryzen 5 5600G",
    price: 1400,
    sold: false,
    specs: [
      { label: "Procesor", value: "AMD Ryzen 5 5600G" },
      { label: "Grafika", value: "Radeon Vega 7 (integrisana)" },
      { label: "RAM", value: "16GB DDR4 3200MHz" },
      { label: "Disk", value: "256GB SSD NVMe" },
    ],
  },
  {
    name: "Radna stanica — Ryzen 7 5800X / RTX 3060 Ti",
    price: 3200,
    sold: false,
    specs: [
      { label: "Procesor", value: "AMD Ryzen 7 5800X" },
      { label: "Grafička kartica", value: "RTX 3060 Ti 8GB" },
      { label: "RAM", value: "32GB DDR4 3600MHz" },
      { label: "Disk", value: "1TB SSD NVMe" },
    ],
  },
];

const soldPcs = [
  {
    name: "Gaming računar — i7-12700K / RTX 3080",
    price: 4200,
    sold: true,
    specs: [
      { label: "Procesor", value: "Intel Core i7-12700K" },
      { label: "Grafička kartica", value: "RTX 3080 10GB" },
      { label: "RAM", value: "32GB DDR4 3600MHz" },
      { label: "Disk", value: "1TB SSD NVMe" },
    ],
  },
  {
    name: "Gaming računar — Ryzen 5 3600 / GTX 1660 Super",
    price: 1600,
    sold: true,
    specs: [
      { label: "Procesor", value: "AMD Ryzen 5 3600" },
      { label: "Grafička kartica", value: "GTX 1660 Super 6GB" },
      { label: "RAM", value: "16GB DDR4 3200MHz" },
      { label: "Disk", value: "512GB SSD" },
    ],
  },
  {
    name: "Polovni office računar — i5-8400",
    price: 750,
    sold: true,
    specs: [
      { label: "Procesor", value: "Intel Core i5-8400" },
      { label: "Grafika", value: "Intel UHD 630" },
      { label: "RAM", value: "8GB DDR4" },
      { label: "Disk", value: "240GB SSD" },
    ],
  },
];

const iconPaths = {
  shield:
    "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
  cpu: "M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z",
  database:
    "M4 7c0 1.657 3.582 3 8 3s8-1.343 8-3-3.582-3-8-3-8 1.343-8 3zm16 0v10c0 1.657-3.582 3-8 3s-8-1.343-8-3V7m16 5c0 1.657-3.582 3-8 3s-8-1.343-8-3",
  bolt: "M13 10V3L4 14h7v7l9-11h-7z",
  wifi: "M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01M4.929 13.404a10.5 10.5 0 0114.142 0M1.757 9.404a15.5 15.5 0 0120.486 0",
  refresh:
    "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15",
};

const services = [
  {
    icon: "shield",
    title: "Uklanjanje virusa i malware-a",
    description:
      "Čistimo zaražene sisteme i postavljamo zaštitu kako biste ostali sigurni od budućih prijetnji.",
  },
  {
    icon: "cpu",
    title: "Nadogradnja hardvera",
    description:
      "Zamjena SSD-ova, dodavanje RAM-a, nadogradnja grafičkih kartica i procesora koja vašem računaru daje sasvim nov život.",
  },
  {
    icon: "database",
    title: "Vraćanje podataka",
    description:
      "Izgubili dragocjene datoteke? Vraćamo podatke s pokvarenih diskova, oštećenih memorijskih kartica i srušenih sistema.",
  },
  {
    icon: "bolt",
    title: "Brze popravke",
    description:
      "Brzi rokovi i usluga istog dana za većinu uobičajenih problema. Vaš računar ponovo radi u najkraćem roku.",
  },
  {
    icon: "wifi",
    title: "Postavljanje mreže",
    description:
      "Wi-Fi, ruteri i konfiguracija kućne mreže urađeni kako treba, da svaki uređaj ostane povezan.",
  },
  {
    icon: "refresh",
    title: "Instalacija operativnog sistema",
    description:
      "Čista instalacija Windowsa, Linuxa ili macOS-a s drajverima, ažuriranjima i sigurnim prenošenjem vaših datoteka.",
  },
];

function Icon({ name, className = "h-6 w-6" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d={iconPaths[name]} />
    </svg>
  );
}

export default function Home() {
  const typedStrings = [
    "popravku računara",
    "uklanjanje virusa i malware-a",
    "nadogradnju hardvera",
    "vraćanje podataka",
    "ubrzanje računara",
  ];

  return (
    <>
      <Navbar links={navLinks} />
      <main className="flex-1">
        <section className="bg-gradient-to-b from-white to-gray-100 dark:from-gray-950 dark:to-gray-900">
          <div className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 sm:py-28 lg:px-8 lg:py-36">
            <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-gray-900 dark:text-white sm:text-4xl md:text-5xl lg:text-6xl">
              Bake05 — vaš servis za{" "}
              <span className="text-blue-600 dark:text-blue-400">
                <ReactTyped
                  strings={typedStrings}
                  typeSpeed={70}
                  backSpeed={40}
                  backDelay={2000}
                  shuffle={false}
                  loop
                />
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base text-gray-600 dark:text-gray-400 sm:text-lg">
              Brza, poštena i povoljna popravka računara za domove i firme.
              Donesite nam pokvaren računar, a otiđite s onim koji radi kao
              nov.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <Button href="/contact">Zakaži popravku</Button>
              <Button href="/about" variant="secondary">
                O nama
              </Button>
            </div>
          </div>
        </section>

        <section className="bg-white dark:bg-gray-900">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
                Naše usluge
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-gray-600 dark:text-gray-400">
                Šta god nije u redu s vašim računarom, velike su šanse da smo
                to već vidjeli i popravili.
              </p>
            </div>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <div
                  key={service.title}
                  className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-gray-800 dark:bg-gray-800/50"
                >
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
                    <Icon name={service.icon} />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-gray-900 dark:text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-gray-100 dark:bg-gray-950">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
              <div>
                <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700 dark:bg-blue-950/60 dark:text-blue-400">
                  Prodaja računara
                </span>
                <h2 className="mt-4 text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
                  Sklapamo i prodajemo računare
                </h2>
                <p className="mt-4 text-gray-600 dark:text-gray-400">
                  Osim popravke, kod nas možete kupiti gotove računare ili
                  naručiti računar sklopljen tačno po vašoj mjeri — za igranje,
                  posao ili svakodnevnu upotrebu.
                </p>
                <ul className="mt-6 space-y-3">
                  {olxFeatures.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-3 text-gray-700 dark:text-gray-300"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600 dark:bg-green-950/60 dark:text-green-400">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-4 w-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Button
                    href={olxUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Pogledaj naš OLX shop
                  </Button>
                </div>
              </div>

              <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-blue-600 dark:text-blue-400">
                    OLX.ba
                  </span>
                  <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700 dark:bg-green-950/60 dark:text-green-400">
                    Aktivan shop
                  </span>
                </div>
                <div className="mt-6 rounded-2xl bg-gradient-to-br from-gray-100 to-gray-200 p-8 text-center dark:from-gray-800 dark:to-gray-800/50">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-white dark:bg-blue-500">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-8 w-8"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25"
                      />
                    </svg>
                  </div>
                  <p className="mt-4 font-semibold text-gray-900 dark:text-white">
                    Računari po mjeri
                  </p>
                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                    Novi i polovni, sklopljeni u našoj radnji
                  </p>
                  <p className="mt-3 text-2xl font-bold text-blue-600 dark:text-blue-400">
                    od 50 KM
                  </p>
                </div>
                <p className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
                  Sva prodaja uz garanciju i podršku. Pogledajte aktualne oglase
                  na našem OLX shopu.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white dark:bg-gray-900">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
                  Računari u prodaji
                </h2>
                <p className="mt-3 max-w-2xl text-gray-600 dark:text-gray-400">
                  Trenutno dostupni računari, spremni za kupovinu. Svaki je
                  testiran i dolazi uz garanciju.
                </p>
              </div>
              <Button
                href={olxUrl}
                variant="secondary"
                target="_blank"
                rel="noopener noreferrer"
              >
                Pogledaj sve na OLX-u
              </Button>
            </div>
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {pcsForSale.map((pc) => (
                <PcCard key={pc.name} pc={pc} />
              ))}
            </div>
          </div>
        </section>

        <section className="bg-gray-100 dark:bg-gray-950">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
              Prodani računari
            </h2>
            <p className="mt-3 max-w-2xl text-gray-600 dark:text-gray-400">
              Neki od računara koje smo nedavno sklopili i prodali. Ovako
              nešto možete i vi naručiti — potpuno po svojoj mjeri.
            </p>
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {soldPcs.map((pc) => (
                <PcCard key={pc.name} pc={pc} />
              ))}
            </div>
          </div>
        </section>

        <section className="bg-blue-600 dark:bg-blue-700">
          <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 sm:py-20 lg:px-8">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Spremni da popravimo vaš računar?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-blue-100">
              Zatražite besplatnu procjenu bez obaveze. Dijagnosticirat ćemo
              problem i javiti vam cijenu prije nego što počnemo s radom.
            </p>
            <div className="mt-6">
              <Button href="/contact" variant="light">
                Zatraži besplatnu procjenu
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer links={navLinks} />
    </>
  );
}

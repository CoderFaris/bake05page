"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Button from "@/components/Button";
import Footer from "@/components/Footer";

const navLinks = [
  { href: "/", text: "Početna" },
  { href: "/about", text: "O nama" },
  { href: "/contact", text: "Kontakt" },
];

const inputClasses =
  "w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/40 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:placeholder-gray-500";

const labelClasses = "mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      <Navbar links={navLinks} />
      <main className="flex-1">
        <section className="bg-gradient-to-b from-white to-gray-100 dark:from-gray-950 dark:to-gray-900">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="max-w-2xl">
              <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-4xl lg:text-5xl">
                Kontakt
              </h1>
              <p className="mt-6 text-lg text-gray-600 dark:text-gray-400">
                Imate pokvaren računar ili samo pitanje? Pošaljite nam poruku i
                odgovorit ćemo vam u roku od jednog radnog dana.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white dark:bg-gray-900">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
              <div className="lg:col-span-2">
                {submitted ? (
                  <div className="rounded-2xl border border-green-300 bg-green-50 p-8 text-center dark:border-green-800 dark:bg-green-950/40">
                    <h2 className="text-xl font-semibold text-green-800 dark:text-green-300">
                      Poruka poslana!
                    </h2>
                    <p className="mt-2 text-green-700 dark:text-green-400">
                      Hvala što ste nam se javili. Javit ćemo se vrlo brzo.
                    </p>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setSubmitted(true);
                    }}
                    className="grid grid-cols-1 gap-6 sm:grid-cols-2"
                  >
                    <div>
                      <label htmlFor="name" className={labelClasses}>
                        Ime
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        placeholder="Ime i prezime"
                        className={inputClasses}
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className={labelClasses}>
                        Email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        placeholder="ime@primjer.ba"
                        className={inputClasses}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="subject" className={labelClasses}>
                        Predmet
                      </label>
                      <input
                        id="subject"
                        name="subject"
                        type="text"
                        placeholder="S čim vam možemo pomoći?"
                        className={inputClasses}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="message" className={labelClasses}>
                        Poruka
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        required
                        placeholder="Opišite problem ili pitanje..."
                        className={inputClasses}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <Button type="submit">Pošalji poruku</Button>
                    </div>
                  </form>
                )}
              </div>

              <aside className="space-y-6">
                <div className="rounded-2xl border border-gray-200 bg-gray-50 p-6 dark:border-gray-800 dark:bg-gray-800/50">
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Posjetite nas
                  </h2>
                  <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">
                    Glavna ulica 123
                    <br />
                    Sarajevo 71000
                  </p>
                </div>
                <div className="rounded-2xl border border-gray-200 bg-gray-50 p-6 dark:border-gray-800 dark:bg-gray-800/50">
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Nazovite ili pišite
                  </h2>
                  <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">
                    <a
                      href="tel:+38733123456"
                      className="transition-colors hover:text-blue-600 dark:hover:text-blue-400"
                    >
                      +387 33 123 456
                    </a>
                    <br />
                    <a
                      href="mailto:info@bake05.ba"
                      className="transition-colors hover:text-blue-600 dark:hover:text-blue-400"
                    >
                      info@bake05.ba
                    </a>
                  </p>
                </div>
                <div className="rounded-2xl border border-gray-200 bg-gray-50 p-6 dark:border-gray-800 dark:bg-gray-800/50">
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Radno vrijeme
                  </h2>
                  <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">
                    Pon – Pet: 9 – 18h
                    <br />
                    Sub: 10 – 16h
                    <br />
                    Ned: Zatvoreno
                  </p>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>
      <Footer links={navLinks} />
    </>
  );
}

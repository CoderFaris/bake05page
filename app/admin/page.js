"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

const inputClasses =
  "w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/40 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:placeholder-gray-500";

const labelClasses = "mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300";

function emptySpecs() {
  return [
    { label: "Procesor", value: "" },
    { label: "Grafička kartica", value: "" },
    { label: "RAM", value: "" },
    { label: "Disk", value: "" },
  ];
}

function AdminDashboard() {
  const searchParams = useSearchParams();
  const key = searchParams?.get("key") || "";

  const [pcs, setPcs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    price: "",
    sold: false,
    image: "",
    specs: emptySpecs(),
  });

  const loadPcs = () => {
    setLoading(true);
    fetch("/api/pcs")
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => setPcs(data.pcs || []))
      .catch(() => setError("Nije moguće učitati podatke."))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadPcs();
  }, []);

  const updateSpec = (index, field, value) => {
    setForm((prev) => {
      const specs = prev.specs.map((spec, i) =>
        i === index ? { ...spec, [field]: value } : spec
      );
      return { ...prev, specs };
    });
  };

  const addSpec = () => setForm((prev) => ({ ...prev, specs: [...prev.specs, { label: "", value: "" }] }));

  const removeSpec = (index) =>
    setForm((prev) => ({ ...prev, specs: prev.specs.filter((_, i) => i !== index) }));

  const resetForm = () => {
    setForm({ name: "", price: "", sold: false, image: "", specs: emptySpecs() });
    setEditingId(null);
    setError("");
  };

  const handleEdit = (pc) => {
    setEditingId(pc.id);
    setForm({
      name: pc.name,
      price: String(pc.price),
      sold: Boolean(pc.sold),
      image: pc.image || "",
      specs: pc.specs && pc.specs.length ? pc.specs : emptySpecs(),
    });
    setError("");
    setNotice("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setNotice("");

    const payload = {
      name: form.name.trim(),
      price: Number(form.price),
      sold: form.sold,
      image: form.image.trim() || null,
      specs: form.specs.filter((spec) => spec.label.trim() && spec.value.trim()),
    };

    if (!payload.name) {
      setError("Unesite naziv računara.");
      return;
    }
    if (!Number.isFinite(payload.price) || payload.price <= 0) {
      setError("Unesite ispravnu cijenu.");
      return;
    }

    const method = editingId ? "PUT" : "POST";
    const url = editingId
      ? `/api/pcs/${editingId}?key=${encodeURIComponent(key)}`
      : `/api/pcs?key=${encodeURIComponent(key)}`;

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Greška pri spremanju.");
      setNotice(editingId ? "Izmjene su sačuvane." : "Računar je dodan.");
      resetForm();
      loadPcs();
    } catch (err) {
      setError(String(err.message || err));
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Sigurno želite obrisati ovaj računar?")) return;
    setError("");
    try {
      const res = await fetch(`/api/pcs/${id}?key=${encodeURIComponent(key)}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Greška pri brisanju.");
      setNotice("Računar je obrisan.");
      if (editingId === id) resetForm();
      loadPcs();
    } catch (err) {
      setError(String(err.message || err));
    }
  };

  const formatPrice = (price) =>
    String(price).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

  if (!key) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 dark:bg-gray-950">
        <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 text-center dark:border-gray-800 dark:bg-gray-900">
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">Admin</h1>
          <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">
            Pristup ovoj stranici zahtijeva tajni ključ. Otvorite stranicu sa
            ključem u URL-u, npr. <span className="font-mono">/admin?key=vaš_ključ</span>.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex items-center justify-center rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
          >
            Nazad na sajt
          </Link>
        </div>
      </div>
    );
  }

  const forSale = pcs.filter((pc) => !pc.sold);
  const sold = pcs.filter((pc) => pc.sold);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur-md dark:border-gray-800 dark:bg-gray-900/90">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
          <span className="text-lg font-extrabold text-gray-900 dark:text-white">
            Bake05 — Admin
          </span>
          <Link
            href="/"
            className="text-sm font-medium text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
          >
            Nazad na sajt
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        {notice && (
          <div className="mb-6 rounded-xl border border-green-300 bg-green-50 px-4 py-3 text-sm font-medium text-green-800 dark:border-green-800 dark:bg-green-950/40 dark:text-green-300">
            {notice}
          </div>
        )}
        {error && (
          <div className="mb-6 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm font-medium text-red-800 dark:border-red-800 dark:bg-red-950/40 dark:text-red-300">
            {error}
          </div>
        )}

        <section className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            {editingId ? "Uredi računar" : "Dodaj novi računar"}
          </h2>
          <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="name" className={labelClasses}>
                Naziv računara
              </label>
              <input
                id="name"
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="npr. Gaming računar — i5-12400F / RTX 3060"
                className={inputClasses}
              />
            </div>

            <div>
              <label htmlFor="price" className={labelClasses}>
                Cijena (KM)
              </label>
              <input
                id="price"
                type="number"
                required
                min="0"
                step="1"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                placeholder="npr. 2400"
                className={inputClasses}
              />
            </div>

            <div>
              <span className={labelClasses}>Status</span>
              <div className="flex items-center gap-6">
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                  <input
                    type="radio"
                    name="status"
                    checked={!form.sold}
                    onChange={() => setForm({ ...form, sold: false })}
                    className="h-4 w-4 accent-blue-600"
                  />
                  U prodaji
                </label>
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                  <input
                    type="radio"
                    name="status"
                    checked={form.sold}
                    onChange={() => setForm({ ...form, sold: true })}
                    className="h-4 w-4 accent-red-600"
                  />
                  Prodano
                </label>
              </div>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="image" className={labelClasses}>
                Link na sliku (opcionalno)
              </label>
              <input
                id="image"
                type="url"
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
                placeholder="https://slika-racunara.jpg"
                className={inputClasses}
              />
            </div>

            <div className="sm:col-span-2">
              <span className={labelClasses}>Specifikacije</span>
              <div className="space-y-3">
                {form.specs.map((spec, index) => (
                  <div key={index} className="flex gap-3">
                    <input
                      type="text"
                      value={spec.label}
                      onChange={(e) => updateSpec(index, "label", e.target.value)}
                      placeholder="naziv (npr. Procesor)"
                      className={inputClasses}
                    />
                    <input
                      type="text"
                      value={spec.value}
                      onChange={(e) => updateSpec(index, "value", e.target.value)}
                      placeholder="vrijednost (npr. Intel Core i5)"
                      className={inputClasses}
                    />
                    <button
                      type="button"
                      onClick={() => removeSpec(index)}
                      aria-label="Ukloni specifikaciju"
                      className="shrink-0 rounded-lg border border-gray-300 px-3 text-sm font-medium text-red-600 transition-colors hover:bg-red-50 dark:border-gray-700 dark:text-red-400 dark:hover:bg-red-950/40"
                    >
                      Ukloni
                    </button>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={addSpec}
                className="mt-3 text-sm font-semibold text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
              >
                + Dodaj specifikaciju
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
              >
                {editingId ? "Spremi izmjene" : "Dodaj računar"}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded-lg border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-100 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
                >
                  Odustani
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Trenutni računari ({pcs.length})
          </h2>

          {loading ? (
            <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
              Učitavanje...
            </p>
          ) : (
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {forSale.map((pc) => (
                <div
                  key={pc.id}
                  className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {pc.name}
                    </h3>
                    <span className="shrink-0 rounded-full bg-green-600 px-2.5 py-0.5 text-xs font-semibold text-white">
                      U prodaji
                    </span>
                  </div>
                  <p className="mt-2 text-lg font-bold text-blue-600 dark:text-blue-400">
                    {formatPrice(pc.price)} KM
                  </p>
                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                    {pc.specs.length} specifikacija
                  </p>
                  <div className="mt-4 flex gap-3">
                    <button
                      onClick={() => handleEdit(pc)}
                      className="text-sm font-semibold text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                    >
                      Uredi
                    </button>
                    <button
                      onClick={() => handleDelete(pc.id)}
                      className="text-sm font-semibold text-red-600 transition-colors hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                    >
                      Obriši
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {!loading && sold.length > 0 && (
            <>
              <h3 className="mt-10 text-lg font-bold text-gray-900 dark:text-white">
                Prodani ({sold.length})
              </h3>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {sold.map((pc) => (
                  <div
                    key={pc.id}
                    className="rounded-2xl border border-gray-200 bg-white p-5 opacity-80 dark:border-gray-800 dark:bg-gray-900"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-semibold text-gray-900 dark:text-white">
                        {pc.name}
                      </h3>
                      <span className="shrink-0 rounded-full bg-red-600 px-2.5 py-0.5 text-xs font-semibold text-white">
                        Prodano
                      </span>
                    </div>
                    <p className="mt-2 text-lg font-bold text-gray-500 line-through dark:text-gray-400">
                      {formatPrice(pc.price)} KM
                    </p>
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                      {pc.specs.length} specifikacija
                    </p>
                    <div className="mt-4 flex gap-3">
                      <button
                        onClick={() => handleEdit(pc)}
                        className="text-sm font-semibold text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                      >
                        Uredi
                      </button>
                      <button
                        onClick={() => handleDelete(pc.id)}
                        className="text-sm font-semibold text-red-600 transition-colors hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                      >
                        Obriši
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </section>
      </main>
    </div>
  );
}

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-gray-950">
          <p className="text-sm text-gray-500 dark:text-gray-400">Učitavanje...</p>
        </div>
      }
    >
      <AdminDashboard />
    </Suspense>
  );
}

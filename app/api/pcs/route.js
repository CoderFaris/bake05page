import { Redis } from "@upstash/redis";

export const runtime = "nodejs";

const PCS_KEY = "pcs";

const seedPcs = [
  {
    id: "sale-1",
    name: "Gaming računar — i5-12400F / RTX 3060",
    price: 2400,
    sold: false,
    image: null,
    specs: [
      { label: "Procesor", value: "Intel Core i5-12400F" },
      { label: "Grafička kartica", value: "RTX 3060 12GB" },
      { label: "RAM", value: "16GB DDR4 3200MHz" },
      { label: "Disk", value: "512GB SSD NVMe" },
    ],
  },
  {
    id: "sale-2",
    name: "Office računar — Ryzen 5 5600G",
    price: 1400,
    sold: false,
    image: null,
    specs: [
      { label: "Procesor", value: "AMD Ryzen 5 5600G" },
      { label: "Grafika", value: "Radeon Vega 7 (integrisana)" },
      { label: "RAM", value: "16GB DDR4 3200MHz" },
      { label: "Disk", value: "256GB SSD NVMe" },
    ],
  },
  {
    id: "sale-3",
    name: "Radna stanica — Ryzen 7 5800X / RTX 3060 Ti",
    price: 3200,
    sold: false,
    image: null,
    specs: [
      { label: "Procesor", value: "AMD Ryzen 7 5800X" },
      { label: "Grafička kartica", value: "RTX 3060 Ti 8GB" },
      { label: "RAM", value: "32GB DDR4 3600MHz" },
      { label: "Disk", value: "1TB SSD NVMe" },
    ],
  },
  {
    id: "sold-1",
    name: "Gaming računar — i7-12700K / RTX 3080",
    price: 4200,
    sold: true,
    image: null,
    specs: [
      { label: "Procesor", value: "Intel Core i7-12700K" },
      { label: "Grafička kartica", value: "RTX 3080 10GB" },
      { label: "RAM", value: "32GB DDR4 3600MHz" },
      { label: "Disk", value: "1TB SSD NVMe" },
    ],
  },
  {
    id: "sold-2",
    name: "Gaming računar — Ryzen 5 3600 / GTX 1660 Super",
    price: 1600,
    sold: true,
    image: null,
    specs: [
      { label: "Procesor", value: "AMD Ryzen 5 3600" },
      { label: "Grafička kartica", value: "GTX 1660 Super 6GB" },
      { label: "RAM", value: "16GB DDR4 3200MHz" },
      { label: "Disk", value: "512GB SSD" },
    ],
  },
  {
    id: "sold-3",
    name: "Polovni office računar — i5-8400",
    price: 750,
    sold: true,
    image: null,
    specs: [
      { label: "Procesor", value: "Intel Core i5-8400" },
      { label: "Grafika", value: "Intel UHD 630" },
      { label: "RAM", value: "8GB DDR4" },
      { label: "Disk", value: "240GB SSD" },
    ],
  },
];

async function getPcs() {
  const redis = Redis.fromEnv();
  const data = await redis.get(PCS_KEY);
  if (Array.isArray(data)) return data;
  await redis.set(PCS_KEY, seedPcs);
  return seedPcs;
}

function keyOk(request) {
  const expected = process.env.ADMIN_KEY;
  if (!expected) return null;
  const url = new URL(request.url);
  return url.searchParams.get("key") === expected;
}

export async function GET() {
  try {
    const pcs = await getPcs();
    return Response.json({ pcs });
  } catch {
    return Response.json(
      {
        error:
          "Storage nije konfigurisan. Postavite UPSTASH_REDIS_REST_URL i UPSTASH_REDIS_REST_TOKEN.",
      },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  const auth = keyOk(request);
  if (auth === null) {
    return Response.json({ error: "ADMIN_KEY nije podešen." }, { status: 500 });
  }
  if (!auth) {
    return Response.json(
      { error: "Nedozvoljen pristup. Pogrešan ključ." },
      { status: 401 }
    );
  }

  try {
    const pcs = await getPcs();
    const body = await request.json();
    const price = Number(body.price);

    const pc = {
      id: crypto.randomUUID(),
      name: String(body.name || "").trim(),
      price: Number.isFinite(price) ? price : 0,
      sold: Boolean(body.sold),
      image: body.image ? String(body.image).trim() : null,
      specs: Array.isArray(body.specs) ? body.specs : [],
    };

    pcs.push(pc);
    const redis = Redis.fromEnv();
    await redis.set(PCS_KEY, pcs);
    return Response.json({ pc });
  } catch (err) {
    return Response.json({ error: String(err) }, { status: 500 });
  }
}

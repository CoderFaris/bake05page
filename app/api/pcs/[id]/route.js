import { Redis } from "@upstash/redis";

export const runtime = "nodejs";

const PCS_KEY = "pcs";

function keyOk(request) {
  const expected = process.env.ADMIN_KEY;
  if (!expected) return null;
  const url = new URL(request.url);
  return url.searchParams.get("key") === expected;
}

export async function PUT(request, { params }) {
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
    const redis = Redis.fromEnv();
    const pcs = (await redis.get(PCS_KEY)) || [];
    const idx = pcs.findIndex((p) => p.id === params.id);
    if (idx === -1) {
      return Response.json({ error: "Računar nije pronađen." }, { status: 404 });
    }

    const body = await request.json();
    const price = Number(body.price);

    pcs[idx] = {
      ...pcs[idx],
      name: String(body.name || pcs[idx].name).trim(),
      price: Number.isFinite(price) ? price : pcs[idx].price,
      sold: Boolean(body.sold),
      image: body.image ? String(body.image).trim() : null,
      specs: Array.isArray(body.specs) ? body.specs : pcs[idx].specs,
    };

    await redis.set(PCS_KEY, pcs);
    return Response.json({ pc: pcs[idx] });
  } catch (err) {
    return Response.json({ error: String(err) }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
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
    const redis = Redis.fromEnv();
    const pcs = (await redis.get(PCS_KEY)) || [];
    const next = pcs.filter((p) => p.id !== params.id);
    await redis.set(PCS_KEY, next);
    return Response.json({ ok: true });
  } catch (err) {
    return Response.json({ error: String(err) }, { status: 500 });
  }
}

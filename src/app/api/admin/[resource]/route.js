import { NextResponse } from 'next/server';
import { verifyAdmin } from '@/lib/auth';
import {
  db,
  generateId,
  serializeBrand,
  serializeMachine,
  serializeManufacturing,
  serializeOil,
  serializeSparePart,
} from '@/lib/db';
import { cleanText, cleanUrl } from '@/lib/validate';

export const dynamic = 'force-dynamic';

const META = {
  machines: { table: 'machines', serialize: serializeMachine },
  'spare-parts': { table: 'spare_parts', serialize: serializeSparePart },
  oils: { table: 'oils', serialize: serializeOil },
  brands: { table: 'brands', serialize: serializeBrand },
  manufacturing: { table: 'manufacturing', serialize: serializeManufacturing },
};

export async function GET(request, context) {
  const { error } = verifyAdmin(request);
  if (error) return error;
  const { resource } = await context.params;
  const cfg = META[resource];
  if (!cfg) return NextResponse.json({ error: 'Resource not found.' }, { status: 404 });
  const rows = db.prepare(`SELECT * FROM ${cfg.table} ORDER BY sort_order ASC, created_at ASC`).all();
  return NextResponse.json(rows.map(cfg.serialize));
}

export async function POST(request, context) {
  const { error } = verifyAdmin(request);
  if (error) return error;
  const { resource } = await context.params;
  const cfg = META[resource];
  if (!cfg) return NextResponse.json({ error: 'Resource not found.' }, { status: 404 });

  const body = await request.json().catch(() => ({}));
  const maxOrder = db.prepare(`SELECT COALESCE(MAX(sort_order), 0) AS m FROM ${cfg.table}`).get().m;
  const visible = body.visible === false ? 0 : 1;

  if (resource === 'machines') {
    const title = cleanText(body.title, 160);
    if (!title) return NextResponse.json({ error: 'Machine title is required.' }, { status: 400 });
    const id = generateId('mach');
    db.prepare(
      `INSERT INTO machines (id, code, category_id, category_label, title, description, image, image_alt, specs_json, levels_json, enquiry_product, details_href, sort_order, visible)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
      id, cleanText(body.code, 16), cleanText(body.categoryId || 'screw-compressors', 60),
      cleanText(body.categoryLabel || 'Screw Air Compressor', 80), title, cleanText(body.description, 600),
      cleanUrl(body.image), cleanText(body.imageAlt || title, 180),
      JSON.stringify(Array.isArray(body.specs) ? body.specs : []),
      JSON.stringify(Array.isArray(body.levels) ? body.levels : []),
      cleanText(body.enquiryProduct || title, 160), cleanUrl(body.detailsHref || '/products') || '/products',
      maxOrder + 1, visible
    );
    return NextResponse.json(serializeMachine(db.prepare('SELECT * FROM machines WHERE id = ?').get(id)), { status: 201 });
  }

  if (resource === 'spare-parts') {
    const name = cleanText(body.name, 140);
    if (!name) return NextResponse.json({ error: 'Part name is required.' }, { status: 400 });
    const id = generateId('sp');
    db.prepare(
      `INSERT INTO spare_parts (id, name, category, brand, part_number, description, image, sort_order, visible)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
      id, name, cleanText(body.category || 'Spare Parts', 80), cleanText(body.brand, 80),
      cleanText(body.partNumber, 80), cleanText(body.description, 500), cleanUrl(body.image), maxOrder + 1, visible
    );
    return NextResponse.json(serializeSparePart(db.prepare('SELECT * FROM spare_parts WHERE id = ?').get(id)), { status: 201 });
  }

  if (resource === 'oils') {
    const name = cleanText(body.name, 160);
    if (!name) return NextResponse.json({ error: 'Oil name is required.' }, { status: 400 });
    const id = generateId('oil');
    db.prepare(
      `INSERT INTO oils (id, tab_label, name, subtitle, part_no, pack_size, mrp, working_life, warning, image, label_image, features_json, enquiry_product, sort_order, visible)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
      id, cleanText(body.tabLabel || name, 80), name, cleanText(body.subtitle, 160),
      cleanText(body.partNo, 60), cleanText(body.packSize, 40), cleanText(body.mrp, 40),
      cleanText(body.workingLife, 120), cleanText(body.warning, 200), cleanUrl(body.image), cleanUrl(body.labelImage),
      JSON.stringify(Array.isArray(body.features) ? body.features : []), cleanText(body.enquiryProduct || name, 160),
      maxOrder + 1, visible
    );
    return NextResponse.json(serializeOil(db.prepare('SELECT * FROM oils WHERE id = ?').get(id)), { status: 201 });
  }

  if (resource === 'brands') {
    const name = cleanText(body.name, 100);
    if (!name) return NextResponse.json({ error: 'Brand name is required.' }, { status: 400 });
    const id = generateId('brand');
    db.prepare('INSERT INTO brands (id, name, logo, sort_order, visible) VALUES (?, ?, ?, ?, ?)').run(
      id, name, cleanUrl(body.logo), maxOrder + 1, visible
    );
    return NextResponse.json(serializeBrand(db.prepare('SELECT * FROM brands WHERE id = ?').get(id)), { status: 201 });
  }

  if (resource === 'manufacturing') {
    const caption = cleanText(body.caption, 140);
    if (!caption) return NextResponse.json({ error: 'Caption is required.' }, { status: 400 });
    const id = generateId('mfg');
    db.prepare('INSERT INTO manufacturing (id, caption, tag, image, alt, sort_order, visible) VALUES (?, ?, ?, ?, ?, ?, ?)').run(
      id, caption, cleanText(body.tag || 'Production', 60), cleanUrl(body.image), cleanText(body.alt || caption, 180), maxOrder + 1, visible
    );
    return NextResponse.json(serializeManufacturing(db.prepare('SELECT * FROM manufacturing WHERE id = ?').get(id)), { status: 201 });
  }

  return NextResponse.json({ error: 'Resource not found.' }, { status: 404 });
}

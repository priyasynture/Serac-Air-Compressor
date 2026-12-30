import { NextResponse } from 'next/server';
import { verifyAdmin } from '@/lib/auth';
import {
  db,
  serializeBrand,
  serializeMachine,
  serializeManufacturing,
  serializeOil,
  serializeSparePart,
} from '@/lib/db';
import { cleanText, cleanUrl } from '@/lib/validate';

const TABLES = {
  machines: 'machines',
  'spare-parts': 'spare_parts',
  oils: 'oils',
  brands: 'brands',
  manufacturing: 'manufacturing',
};

export async function PUT(request, context) {
  const { error } = verifyAdmin(request);
  if (error) return error;
  const { resource, id } = await context.params;
  const table = TABLES[resource];
  if (!table) return NextResponse.json({ error: 'Resource not found.' }, { status: 404 });

  const existing = db.prepare(`SELECT * FROM ${table} WHERE id = ?`).get(id);
  if (!existing) return NextResponse.json({ error: 'Item not found.' }, { status: 404 });
  const body = await request.json().catch(() => ({}));
  const vis = body.visible !== undefined ? (body.visible ? 1 : 0) : existing.visible;

  if (resource === 'machines') {
    const title = cleanText(body.title ?? existing.title, 160);
    if (!title) return NextResponse.json({ error: 'Machine title is required.' }, { status: 400 });
    db.prepare(
      `UPDATE machines SET code=?, category_id=?, category_label=?, title=?, description=?, image=?, image_alt=?,
       specs_json=?, levels_json=?, enquiry_product=?, details_href=?, visible=?, updated_at=datetime('now') WHERE id=?`
    ).run(
      cleanText(body.code ?? existing.code, 16), cleanText(body.categoryId ?? existing.category_id, 60),
      cleanText(body.categoryLabel ?? existing.category_label, 80), title,
      cleanText(body.description ?? existing.description, 600),
      body.image !== undefined ? cleanUrl(body.image) : existing.image,
      cleanText(body.imageAlt ?? existing.image_alt, 180),
      body.specs !== undefined ? JSON.stringify(Array.isArray(body.specs) ? body.specs : []) : existing.specs_json,
      body.levels !== undefined ? JSON.stringify(Array.isArray(body.levels) ? body.levels : []) : existing.levels_json,
      cleanText(body.enquiryProduct ?? existing.enquiry_product, 160),
      cleanUrl(body.detailsHref ?? existing.details_href) || '/products', vis, id
    );
    return NextResponse.json(serializeMachine(db.prepare('SELECT * FROM machines WHERE id = ?').get(id)));
  }

  if (resource === 'spare-parts') {
    const name = cleanText(body.name ?? existing.name, 140);
    if (!name) return NextResponse.json({ error: 'Part name is required.' }, { status: 400 });
    db.prepare(
      `UPDATE spare_parts SET name=?, category=?, brand=?, part_number=?, description=?, image=?, visible=?, updated_at=datetime('now') WHERE id=?`
    ).run(
      name, cleanText(body.category ?? existing.category, 80), cleanText(body.brand ?? existing.brand, 80),
      cleanText(body.partNumber ?? existing.part_number, 80), cleanText(body.description ?? existing.description, 500),
      body.image !== undefined ? cleanUrl(body.image) : existing.image, vis, id
    );
    return NextResponse.json(serializeSparePart(db.prepare('SELECT * FROM spare_parts WHERE id = ?').get(id)));
  }

  if (resource === 'oils') {
    const name = cleanText(body.name ?? existing.name, 160);
    if (!name) return NextResponse.json({ error: 'Oil name is required.' }, { status: 400 });
    db.prepare(
      `UPDATE oils SET tab_label=?, name=?, subtitle=?, part_no=?, pack_size=?, mrp=?, working_life=?, warning=?,
       image=?, label_image=?, features_json=?, enquiry_product=?, visible=?, updated_at=datetime('now') WHERE id=?`
    ).run(
      cleanText(body.tabLabel ?? existing.tab_label, 80), name, cleanText(body.subtitle ?? existing.subtitle, 160),
      cleanText(body.partNo ?? existing.part_no, 60), cleanText(body.packSize ?? existing.pack_size, 40),
      cleanText(body.mrp ?? existing.mrp, 40), cleanText(body.workingLife ?? existing.working_life, 120),
      cleanText(body.warning ?? existing.warning, 200),
      body.image !== undefined ? cleanUrl(body.image) : existing.image,
      body.labelImage !== undefined ? cleanUrl(body.labelImage) : existing.label_image,
      body.features !== undefined ? JSON.stringify(Array.isArray(body.features) ? body.features : []) : existing.features_json,
      cleanText(body.enquiryProduct ?? existing.enquiry_product, 160), vis, id
    );
    return NextResponse.json(serializeOil(db.prepare('SELECT * FROM oils WHERE id = ?').get(id)));
  }

  if (resource === 'brands') {
    const name = cleanText(body.name ?? existing.name, 100);
    if (!name) return NextResponse.json({ error: 'Brand name is required.' }, { status: 400 });
    db.prepare("UPDATE brands SET name=?, logo=?, visible=?, updated_at=datetime('now') WHERE id=?").run(
      name, body.logo !== undefined ? cleanUrl(body.logo) : existing.logo, vis, id
    );
    return NextResponse.json(serializeBrand(db.prepare('SELECT * FROM brands WHERE id = ?').get(id)));
  }

  if (resource === 'manufacturing') {
    const caption = cleanText(body.caption ?? existing.caption, 140);
    if (!caption) return NextResponse.json({ error: 'Caption is required.' }, { status: 400 });
    db.prepare("UPDATE manufacturing SET caption=?, tag=?, image=?, alt=?, visible=?, updated_at=datetime('now') WHERE id=?").run(
      caption, cleanText(body.tag ?? existing.tag, 60),
      body.image !== undefined ? cleanUrl(body.image) : existing.image,
      cleanText(body.alt ?? existing.alt, 180), vis, id
    );
    return NextResponse.json(serializeManufacturing(db.prepare('SELECT * FROM manufacturing WHERE id = ?').get(id)));
  }

  return NextResponse.json({ error: 'Resource not found.' }, { status: 404 });
}

export async function DELETE(request, context) {
  const { error } = verifyAdmin(request);
  if (error) return error;
  const { resource, id } = await context.params;
  const table = TABLES[resource];
  if (!table) return NextResponse.json({ error: 'Resource not found.' }, { status: 404 });
  const result = db.prepare(`DELETE FROM ${table} WHERE id = ?`).run(id);
  if (result.changes === 0) return NextResponse.json({ error: 'Item not found.' }, { status: 404 });
  return NextResponse.json({ deleted: true, id });
}

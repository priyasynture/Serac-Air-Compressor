import { notFound } from 'next/navigation';
import { SiteShell } from '@/components/SiteShell';
import {
  db,
  getAllSettings,
  serializeBrand,
  serializeMachine,
  serializeManufacturing,
  serializeOil,
  serializeSparePart,
} from '@/lib/db';
import { seedDatabase } from '@/lib/seed';

export const dynamic = 'force-dynamic';

const STATIC_EXT_RE = /\.(ico|png|jpe?g|webp|svg|gif|css|js|map|txt|xml)$/i;

function resolveSeoKey(slug) {
  if (!slug || slug.length === 0) return 'home';
  const first = slug[0];
  if (first === 'about') return 'about';
  if (first === 'products') return 'products';
  if (first === 'spare-parts') return 'spare-parts';
  if (first === 'industries') return 'industries';
  if (first === 'clientele') return 'clientele';
  if (first === 'blogs') return 'blogs';
  if (first === 'gallery') return 'gallery';
  if (first === 'contact') return 'contact';
  return 'home';
}

export async function generateMetadata({ params }) {
  const resolved = await params;
  const slug = Array.isArray(resolved?.slug) ? resolved.slug : [];
  if (slug.length > 0 && STATIC_EXT_RE.test(slug[slug.length - 1])) {
    return {};
  }
  try {
    seedDatabase();
    const seoAll = getAllSettings()?.seo || {};
    const key = resolveSeoKey(slug);
    const pageSeo = seoAll[key] || seoAll.home;
    if (pageSeo?.title || pageSeo?.description) {
      return {
        title: pageSeo.title || undefined,
        description: pageSeo.description || undefined,
      };
    }
  } catch {
    // Fall back to layout metadata
  }
  return {};
}

export default async function CatchAllPage({ params }) {
  const resolved = await params;
  const slug = Array.isArray(resolved?.slug) ? resolved.slug : [];
  if (slug.length > 0 && STATIC_EXT_RE.test(slug[slug.length - 1])) {
    notFound();
  }

  let initialSite = null;
  try {
    seedDatabase();
    initialSite = {
      settings: getAllSettings(),
      machines: db.prepare('SELECT * FROM machines WHERE visible = 1 ORDER BY sort_order ASC, created_at ASC').all().map(serializeMachine),
      spareParts: db.prepare('SELECT * FROM spare_parts WHERE visible = 1 ORDER BY sort_order ASC, created_at ASC').all().map(serializeSparePart),
      oils: db.prepare('SELECT * FROM oils WHERE visible = 1 ORDER BY sort_order ASC, created_at ASC').all().map(serializeOil),
      brands: db.prepare('SELECT * FROM brands WHERE visible = 1 ORDER BY sort_order ASC, created_at ASC').all().map(serializeBrand),
      manufacturing: db.prepare('SELECT * FROM manufacturing WHERE visible = 1 ORDER BY sort_order ASC, created_at ASC').all().map(serializeManufacturing),
    };
  } catch (err) {
    console.error('SSR site load fallback:', err.message);
  }

  return <SiteShell initialSite={initialSite} />;
}

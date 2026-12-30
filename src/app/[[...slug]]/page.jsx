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

export default function CatchAllPage() {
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

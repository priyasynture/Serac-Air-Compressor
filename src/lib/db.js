import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const IS_SERVERLESS = Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);

export const DATA_DIR = IS_SERVERLESS
  ? path.join(os.tmpdir(), 'serac-data')
  : path.join(process.cwd(), 'data');

export const UPLOADS_DIR = IS_SERVERLESS
  ? path.join(os.tmpdir(), 'serac-uploads')
  : path.join(process.cwd(), 'public', 'uploads');

function safeMkdir(dir) {
  try {
    fs.mkdirSync(dir, { recursive: true });
    return true;
  } catch (err) {
    console.warn(`[db] Could not create directory ${dir}:`, err.message);
    return false;
  }
}

safeMkdir(DATA_DIR);
safeMkdir(UPLOADS_DIR);

export const dbPath = path.join(DATA_DIR, 'serac.db');

// Reuse a single connection across hot reloads / warm serverless invocations
const globalForDb = globalThis;

function createDb() {
  try {
    return new DatabaseSync(dbPath);
  } catch (err) {
    console.warn('[db] Falling back to in-memory SQLite:', err.message);
    return new DatabaseSync(':memory:');
  }
}

export const db = globalForDb.__seracSqliteDb || createDb();
globalForDb.__seracSqliteDb = db;

if (!globalForDb.__seracSqliteInit) {
  globalForDb.__seracSqliteInit = true;
  try {
    db.exec('PRAGMA journal_mode = WAL;');
  } catch {
    // WAL may not apply to :memory:
  }
  db.exec('PRAGMA foreign_keys = ON;');
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      name TEXT NOT NULL DEFAULT 'Administrator',
      role TEXT NOT NULL DEFAULT 'admin',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value_json TEXT NOT NULL,
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS machines (
      id TEXT PRIMARY KEY,
      code TEXT NOT NULL DEFAULT '',
      category_id TEXT NOT NULL DEFAULT 'screw-compressors',
      category_label TEXT NOT NULL DEFAULT 'Screw Air Compressor',
      title TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      image TEXT NOT NULL DEFAULT '',
      image_alt TEXT NOT NULL DEFAULT '',
      specs_json TEXT NOT NULL DEFAULT '[]',
      levels_json TEXT NOT NULL DEFAULT '[]',
      enquiry_product TEXT NOT NULL DEFAULT '',
      details_href TEXT NOT NULL DEFAULT '/products',
      sort_order INTEGER NOT NULL DEFAULT 0,
      visible INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS spare_parts (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      category TEXT NOT NULL DEFAULT 'Spare Parts',
      brand TEXT NOT NULL DEFAULT '',
      part_number TEXT NOT NULL DEFAULT '',
      description TEXT NOT NULL DEFAULT '',
      image TEXT NOT NULL DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0,
      visible INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS oils (
      id TEXT PRIMARY KEY,
      tab_label TEXT NOT NULL DEFAULT '',
      name TEXT NOT NULL,
      subtitle TEXT NOT NULL DEFAULT '',
      part_no TEXT NOT NULL DEFAULT '',
      pack_size TEXT NOT NULL DEFAULT '',
      mrp TEXT NOT NULL DEFAULT '',
      working_life TEXT NOT NULL DEFAULT '',
      warning TEXT NOT NULL DEFAULT '',
      image TEXT NOT NULL DEFAULT '',
      label_image TEXT NOT NULL DEFAULT '',
      features_json TEXT NOT NULL DEFAULT '[]',
      enquiry_product TEXT NOT NULL DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0,
      visible INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS brands (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      logo TEXT NOT NULL DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0,
      visible INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS manufacturing (
      id TEXT PRIMARY KEY,
      caption TEXT NOT NULL,
      tag TEXT NOT NULL DEFAULT 'Production',
      image TEXT NOT NULL DEFAULT '',
      alt TEXT NOT NULL DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0,
      visible INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS enquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL,
      product TEXT NOT NULL,
      message TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'New' CHECK (status IN ('New', 'Contacted', 'Closed')),
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);
}

export function generateId(prefix = 'item') {
  return `${prefix}-${crypto.randomBytes(5).toString('hex')}`;
}

export function safeJsonParse(raw, fallback) {
  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function getSetting(key, fallback = null) {
  const row = db.prepare('SELECT value_json FROM settings WHERE key = ?').get(key);
  return row ? safeJsonParse(row.value_json, fallback) : fallback;
}

export function setSetting(key, value) {
  db.prepare(
    `INSERT INTO settings (key, value_json, updated_at)
     VALUES (?, ?, datetime('now'))
     ON CONFLICT(key) DO UPDATE SET value_json = excluded.value_json, updated_at = datetime('now')`
  ).run(key, JSON.stringify(value));
}

export function getAllSettings() {
  const rows = db.prepare('SELECT key, value_json FROM settings').all();
  const out = {};
  for (const row of rows) {
    out[row.key] = safeJsonParse(row.value_json, null);
  }
  return out;
}

export function serializeMachine(row) {
  if (!row) return null;
  return {
    id: row.id,
    code: row.code,
    categoryId: row.category_id,
    categoryLabel: row.category_label,
    title: row.title,
    description: row.description,
    image: row.image,
    imageAlt: row.image_alt || row.title,
    specs: safeJsonParse(row.specs_json, []),
    levels: safeJsonParse(row.levels_json, []),
    enquiryProduct: row.enquiry_product || row.title,
    detailsHref: row.details_href || '/products',
    sortOrder: row.sort_order,
    visible: Boolean(row.visible),
  };
}

export function serializeSparePart(row) {
  if (!row) return null;
  return {
    id: row.id,
    name: row.name,
    category: row.category,
    brand: row.brand,
    partNumber: row.part_number,
    description: row.description,
    image: row.image,
    sortOrder: row.sort_order,
    visible: Boolean(row.visible),
  };
}

export function serializeOil(row) {
  if (!row) return null;
  return {
    id: row.id,
    tabLabel: row.tab_label || row.name,
    name: row.name,
    subtitle: row.subtitle,
    partNo: row.part_no,
    packSize: row.pack_size,
    mrp: row.mrp,
    workingLife: row.working_life,
    warning: row.warning,
    image: row.image,
    labelImage: row.label_image,
    features: safeJsonParse(row.features_json, []),
    enquiryProduct: row.enquiry_product || row.name,
    sortOrder: row.sort_order,
    visible: Boolean(row.visible),
  };
}

export function serializeBrand(row) {
  if (!row) return null;
  return {
    id: row.id,
    name: row.name,
    logo: row.logo,
    sortOrder: row.sort_order,
    visible: Boolean(row.visible),
  };
}

export function serializeManufacturing(row) {
  if (!row) return null;
  return {
    id: row.id,
    caption: row.caption,
    tag: row.tag,
    image: row.image,
    alt: row.alt || row.caption,
    sortOrder: row.sort_order,
    visible: Boolean(row.visible),
  };
}

export { IS_SERVERLESS };

import fs from "node:fs";
import path from "node:path";
import { DatabaseSchema } from "@/types/theap";
import { SEED_DATABASE } from "./seed";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "db.json");

function cloneSeed(): DatabaseSchema {
  return JSON.parse(JSON.stringify(SEED_DATABASE)) as DatabaseSchema;
}

export function readDb(): DatabaseSchema {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(DB_PATH)) {
      const initial = cloneSeed();
      fs.writeFileSync(DB_PATH, JSON.stringify(initial, null, 2), "utf8");
      return initial;
    }
    const raw = fs.readFileSync(DB_PATH, "utf8");
    const parsed = JSON.parse(raw) as Partial<DatabaseSchema>;
    const seed = cloneSeed();
    return {
      events: parsed.events ?? seed.events,
      guests: parsed.guests ?? seed.guests,
      wishes: parsed.wishes ?? seed.wishes,
      gifts: parsed.gifts ?? seed.gifts,
      templates: parsed.templates ?? seed.templates,
      plans: parsed.plans ?? seed.plans,
      settings: { ...seed.settings, ...(parsed.settings ?? {}) },
    };
  } catch {
    return cloneSeed();
  }
}

export function writeDb(db: DatabaseSchema): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), "utf8");
}

export function uid(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 7).toUpperCase();
  const ts = Date.now().toString(36).slice(-4).toUpperCase();
  return `${prefix}-${ts}${rand}`;
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "") || `event-${Date.now().toString(36)}`;
}

/**
 * Seed script — inserts the word bank into Supabase.
 * Run with: npx tsx scripts/seed-words.ts
 */

import { createClient } from "@supabase/supabase-js";
import * as dotenv from "dotenv";
import * as path from "path";
import { words } from "../data/words";

dotenv.config({ path: path.resolve(__dirname, "../.env.local") });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
);

async function seed() {
  console.log(`Seeding ${words.length} words...`);

  const rows = words.map((w) => ({
    id: w.id,
    word: w.word,
    translation: w.translation,
    phonetic: w.pronunciation,
    example_sentence: w.example,
    frequency_order: w.id,
  }));

  const { error } = await supabase
    .from("words")
    .upsert(rows, { onConflict: "id" });

  if (error) {
    console.error("Seed failed:", error.message);
    process.exit(1);
  }

  console.log(`✓ ${words.length} words inserted successfully.`);
}

seed();

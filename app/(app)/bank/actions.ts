"use server";

import { createServerSupabaseClient } from "@/lib/supabase-server";
import { revalidatePath } from "next/cache";

export async function markAsLearned(wordId: number) {
  const supabase = await createServerSupabaseClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return { error: "Not authenticated." };

  // Mark the word as learned
  const { error: learnError } = await supabase
    .from("user_words")
    .update({ learned: true, learned_at: new Date().toISOString() })
    .eq("user_id", user.id)
    .eq("word_id", wordId);

  if (learnError) return { error: learnError.message };

  // Find the frequency_order of the learned word
  const { data: learnedWord } = await supabase
    .from("words")
    .select("frequency_order")
    .eq("id", wordId)
    .single();

  if (learnedWord) {
    // Unlock the next word in the sequence
    const { data: nextWord } = await supabase
      .from("words")
      .select("id")
      .eq("frequency_order", learnedWord.frequency_order + 1)
      .single();

    if (nextWord) {
      await supabase
        .from("user_words")
        .upsert(
          {
            user_id: user.id,
            word_id: nextWord.id,
            unlocked: true,
            learned: false,
          },
          { onConflict: "user_id,word_id" },
        );
    }
  }

  // Increment the user's words_learned counter
  await supabase.rpc("increment_words_learned", { user_id_input: user.id });

  revalidatePath("/bank");
  return { success: true };
}

"use server";

import { createServerSupabaseClient } from "@/lib/supabase-server";
import { redirect } from "next/navigation";

export type AuthError = {
  message: string;
};

export async function login(
  _: AuthError | null,
  formData: FormData,
): Promise<AuthError | null> {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const supabase = await createServerSupabaseClient();

  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    if (
      error.message.includes("Invalid login credentials") ||
      error.message.includes("invalid_credentials")
    ) {
      return { message: "Incorrect email or password." };
    }
    if (
      error.message.includes("Email not confirmed") ||
      error.message.includes("email_not_confirmed")
    ) {
      return {
        message:
          "Please confirm your email before signing in. Check your inbox.",
      };
    }
    return { message: `Error: ${error.message}` };
  }

  redirect("/home");
}

export async function register(
  _: AuthError | null,
  formData: FormData,
): Promise<AuthError | null> {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const supabase = await createServerSupabaseClient();

  // Pass name in metadata so the DB trigger can create the profile automatically
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { name } },
  });

  if (error) {
    if (
      error.message.includes("already registered") ||
      error.message.includes("user_already_exists")
    ) {
      return {
        message: "This email is already registered. Try signing in.",
      };
    }
    if (error.message.includes("Password should be at least")) {
      return { message: "Password must be at least 6 characters." };
    }
    return { message: `Error: ${error.message}` };
  }

  // If session is null, email confirmation is required
  if (!data.session) {
    return {
      message: "Check your inbox and confirm your account to sign in.",
    };
  }

  redirect("/home");
}

export async function logout() {
  const supabase = await createServerSupabaseClient();
  await supabase.auth.signOut();
  redirect("/auth");
}

import { supabase } from '../lib/supabase';

export async function signIn(
  email: string,
  password: string,
) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim(),
    password,
  });

  if (error) throw error;

  return data;
}

export async function signUp(
  username: string,
  email: string,
  password: string,
) {
  const { data, error } = await supabase.auth.signUp({
    email: email.trim(),
    password,
    options: {
      data: {
        display_name: username.trim(),
      },
    },
  });

  if (error) throw error;

  return data;
}

export async function signOut(): Promise<void> {
  const { error } = await supabase.auth.signOut();

  if (error) throw error;
}

export async function getDisplayName(): Promise<string | null> {
  const { data, error } = await supabase.auth.getUser();

  if (error) throw error;

  return data.user?.user_metadata?.display_name ?? null;
}


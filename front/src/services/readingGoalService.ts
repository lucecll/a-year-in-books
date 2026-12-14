import { supabase } from '../lib/supabase';
import type { ReadingGoal } from '../types/readingGoal';

export async function getReadingGoal(
  year: number,
): Promise<ReadingGoal | undefined> {
  const { data: userData, error: userError } =
    await supabase.auth.getUser();

  if (userError) throw userError;

  const user = userData.user;

  if (!user) {
    throw new Error('User not authenticated');
  }

  const { data, error } = await supabase
    .from('reading_goals')
    .select('*')
    .eq('user_id', user.id)
    .eq('year', year)
    .maybeSingle();

  if (error) throw error;

  return data ?? undefined;
}

export async function saveReadingGoal(
  year: number,
  targetBooks: number,
): Promise<ReadingGoal> {
  if (!Number.isInteger(targetBooks) || targetBooks <= 0) {
    throw new Error('Reading goal must be a positive integer');
  }

  const { data: userData, error: userError } =
    await supabase.auth.getUser();

  if (userError) throw userError;

  const user = userData.user;

  if (!user) {
    throw new Error('User not authenticated');
  }

  const { data, error } = await supabase
    .from('reading_goals')
    .upsert(
      {
        user_id: user.id,
        year,
        target_books: targetBooks,
        updated_at: new Date().toISOString(),
      },
      {
        onConflict: 'user_id,year',
      },
    )
    .select()
    .single();

  if (error) throw error;

  return data;
}

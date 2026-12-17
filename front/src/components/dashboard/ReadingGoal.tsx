import { useState } from 'react';
import type { ReadingGoal } from '../../types/readingGoal';
import { readingGoalService } from '../../services/readingGoalService';

interface ReadingGoalCardProps {
  year: number;
  booksRead: number;
  goal: ReadingGoal | undefined;
  onGoalChange: (goal: ReadingGoal) => void;
}

export function ReadingGoalCard({
  year,
  booksRead,
  goal,
  onGoalChange,
}: ReadingGoalCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [target, setTarget] = useState(
    goal?.targetBooks.toString() ?? '',
  );
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const progress = goal
    ? Math.min((booksRead / goal.targetBooks) * 100, 100)
    : 0;

  async function handleSave() {
    const targetBooks = Number(target);

    if (!Number.isInteger(targetBooks) || targetBooks <= 0) {
      setError('Please enter a valid reading goal.');
      return;
    }

    setIsSaving(true);
    setError(null);

    try {
      const updatedGoal = await readingGoalService.save({year, targetBooks});

      onGoalChange(updatedGoal);
      setIsEditing(false);
    } catch {
      setError('Unable to save your reading goal.');
    } finally {
      setIsSaving(false);
    }
  }

  function handleEdit() {
    setTarget(goal?.targetBooks.toString() ?? '');
    setError(null);
    setIsEditing(true);
  }

  return (
    <section className="rounded-2xl border border-burgundy/10 bg-warm-white p-6 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="font-serif text-2xl text-burgundy">
          Reading goal
        </h2>

        {goal && !isEditing && (
          <button
            type="button"
            onClick={handleEdit}
            className="text-sm text-stone-500 hover:text-stone-800"
          >
            Edit goal
          </button>
        )}
      </div>

      {!goal || isEditing ? (
        <div className="space-y-4">
          <p className="text-sm text-dark-brown/60">
            {goal
              ? 'Update your reading goal for this year.'
              : 'Every great reading year starts with a goal. How many books would you like to read?'}
          </p>

          <div className="flex items-center gap-3">
            <input
              type="number"
              min="1"
              step="1"
              value={target}
              onChange={(event) => setTarget(event.target.value)}
              placeholder="e.g. 30"
              className="w-32 rounded-lg border border-stone-300 px-3 py-2"
            />

            <button
              type="button"
              onClick={handleSave}
              disabled={isSaving}
              className="rounded-lg bg-burgundy px-6 py-3 text-sm font-medium text-cream transition-colors hover:bg-burgundy-light disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSaving ? 'Saving...' : 'Set goal'}
            </button>

            {goal && isEditing && (
              <button
                type="button"
                onClick={() => {
                  setIsEditing(false);
                  setError(null);
                }}
                className="text-sm text-stone-500"
              >
                Cancel
              </button>
            )}
          </div>

          {error && (
            <p role="alert" className="text-sm text-red-600">
              {error}
            </p>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-semibold text-stone-800">
              {booksRead}
            </span>

            <span className="text-stone-500">
              / {goal.targetBooks} books
            </span>
          </div>

          <div
            role="progressbar"
            aria-label={`${year} reading goal`}
            aria-valuemin={0}
            aria-valuemax={goal.targetBooks}
            aria-valuenow={Math.min(booksRead, goal.targetBooks)}
            className="h-3 overflow-hidden rounded-full bg-stone-100"
          >
            <div
              className="h-full rounded-full bg-emerald-600 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex justify-between text-sm text-stone-500">
            <span>{Math.round(progress)}% completed</span>

            <span>
              {Math.max(goal.targetBooks - booksRead, 0)} books remaining
            </span>
          </div>

          {booksRead >= goal.targetBooks && (
            <p className="font-medium text-emerald-700">
              Congratulations! You've reached your reading goal!
            </p>
          )}
        </div>
      )}
    </section>
  );
}

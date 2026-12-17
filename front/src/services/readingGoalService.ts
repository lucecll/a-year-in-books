import { api } from "../lib/api";
import { ReadingGoal, ReadingGoalRequest } from "../types/readingGoal";

export const readingGoalService = {
  getAll: () =>
    api<ReadingGoal[]>("/reading-goals"),

  getByYear: (year: number) =>
    api<ReadingGoal | undefined>(`/reading-goals/${year}`),

  save: (request: ReadingGoalRequest) =>
    api<ReadingGoal>(`/reading-goals/${request.year}`, {
      method: "PUT",
      body: JSON.stringify(request),
    }),

  delete: (year: number) =>
    api<void>(`/reading-goals/${year}`, {
      method: "DELETE",
    }),
};

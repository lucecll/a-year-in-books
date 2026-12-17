export interface ReadingGoal {
  id: string;
  year: number;
  targetBooks: number;
}

export interface ReadingGoalRequest {
  year: number;
  targetBooks: number;
}

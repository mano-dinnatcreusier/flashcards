export type ReviewGrade = 0 | 1 | 2 | 3 | 4 | 5; 
// 0: "Again", 1: "Hard", 2: "Hard", 3: "Good", 4: "Good", 5: "Easy"
// Practically we will use 1-4 for the UI: Again (1), Hard (2), Good (3), Easy (4)

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  interval: number;
  repetition: number;
  efactor: number;
  nextReview: string; // ISO Date string
  createdAt: string;
}

export interface SRSResult {
  interval: number;
  repetition: number;
  efactor: number;
  nextReview: Date;
}

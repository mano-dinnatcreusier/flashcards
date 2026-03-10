import { addDays } from 'date-fns';
import { SRSResult, ReviewGrade } from '../types';

/**
 * SuperMemo-2 (SM-2) algorithm implementation.
 * @param grade 0-5 (we'll use 1-4 mostly: 1: Again, 2: Hard, 3: Good, 4: Easy)
 * @param repetition number of consecutive successful repetitions
 * @param previousInterval interval in days
 * @param previousEfactor easiness factor
 */
export function calculateSRS(
    grade: ReviewGrade,
    repetition: number,
    previousInterval: number,
    previousEfactor: number
): SRSResult {
    let nextInterval: number;
    let nextRepetition: number;
    let nextEfactor: number;

    if (grade >= 3) {
        if (repetition === 0) {
            nextInterval = 1;
        } else if (repetition === 1) {
            nextInterval = 6;
        } else {
            nextInterval = Math.round(previousInterval * previousEfactor);
        }
        nextRepetition = repetition + 1;
    } else {
        nextRepetition = 0;
        nextInterval = 1;
    }

    nextEfactor = previousEfactor + (0.1 - (5 - grade) * (0.08 + (5 - grade) * 0.02));
    if (nextEfactor < 1.3) nextEfactor = 1.3;

    return {
        interval: nextInterval,
        repetition: nextRepetition,
        efactor: nextEfactor,
        nextReview: addDays(new Date(), nextInterval),
    };
}

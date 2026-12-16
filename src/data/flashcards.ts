import { Flashcard } from '../types';
import { FLASHCARDS_PART_1 } from './flashcardsPart1';
import { FLASHCARDS_PART_2 } from './flashcardsPart2';

export const INITIAL_FLASHCARDS: Flashcard[] = [
  ...FLASHCARDS_PART_1,
  ...FLASHCARDS_PART_2,
];

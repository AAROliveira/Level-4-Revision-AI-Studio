
export interface Lesson {
  id: number;
  title: string;
  planetName: string;
  grammar: {
    focus: string;
    examples: string[];
  };
  vocabulary: VocabularyItem[];
  quiz: QuizQuestion[];
  pronunciation: string[];
}

export interface VocabularyItem {
  term: string;
  definition: string;
  example: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  answer: string;
}

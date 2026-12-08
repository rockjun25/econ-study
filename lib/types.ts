export interface Concept {
  title: string;
  analogy?: string;
  diagramId?: string;
  explanation: string;
  keyPoints: string[];
}

export interface PracticeQuestion {
  question: string;
  answer: string;
  type: 'concept' | 'calculation' | 'shortAnswer';
  difficulty: 'basic' | 'intermediate';
  isLikely?: boolean;
  isLectureExercise?: boolean;
}

export interface GlossaryItem {
  term: string;
  fullName: string;
  easyMeaning: string;
}

export interface MultiChoiceQuestion {
  id: string;
  lecture: string;
  question: string;
  options: { key: string; text: string }[];
  answers: string[];
  trapNotes: string[];
  conceptDetail?: string;
  solutionDetail?: string;
}

export interface Topic {
  id: string;
  title: string;
  lectureRef?: string;
  concepts: Concept[];
  practiceQuestions: PracticeQuestion[];
}

export interface ExamContent {
  week: number;
  weight: number;
  range: string;
  examType?: string;
  examDate?: string;
  location?: string;
  notices?: string[];
  glossary?: GlossaryItem[];
  multiChoiceQuiz?: MultiChoiceQuestion[];
  topics: Topic[];
}

export interface Course {
  id: string;
  name: string;
  nameShort: string;
  code?: string;
  professor?: string;
  gradeNote?: string;
  color: string;
  accent: string;
  exams: {
    midterm?: ExamContent;
    final: ExamContent;
  };
}

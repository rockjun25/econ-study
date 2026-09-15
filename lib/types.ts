export interface Concept {
  title: string;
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

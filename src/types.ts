export interface UserData {
  courseName: string;
  nama: string;
  ic: string;
  jawatan: string;
  email: string;
  jabatan: string; // Facility name (KK/Hospital)
  daerah: string;
  preTestScore: number | null;
  postTestScore: number | null;
}

export interface Question {
  q: string;
  options: string[];
  a: number; // correct index
  explanation?: string;
}

export type SlideType = 
  | 'intro'
  | 'form'
  | 'dashboard'
  | 'quiz'
  | 'header'
  | 'content'
  | 'interactive-breathing'
  | 'interactive-scenarios'
  | 'mitos-fakta'
  | 'eustress-distress'
  | 'ten-tips'
  | 'lets-talk'
  | 'rujukan'
  | 'result';

export interface Slide {
  id?: string;
  type: SlideType;
  chapter: string;
  title: string;
  content?: string;
  subtitle?: string;
}

export interface QuizAnswers {
  [questionIndex: number]: number; // selected option index
}

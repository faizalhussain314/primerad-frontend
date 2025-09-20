export interface CourseImage {
  id: string;
  title: string;
  description: string;
  dicomId: string;
  completed: boolean;
  lessonNumber: number;
}

export interface Course {
  id: number;
  title: string;
  category: string;
  progress: number;
  duration: string;
  completedLessons: number;
  totalLessons: number;
  images: CourseImage[];
}

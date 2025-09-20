export interface LessonResource {
  name: string;
  url: string;
  type: "pdf" | "link";
}

export interface QAAuthor {
  name: string;
  role: "student" | "faculty";
  avatar: string;
  institution: string;
  title?: string;
}

export interface QAAnswer {
  id: number;
  content: string;
  author: QAAuthor;
  timestamp: string;
  likes: number;
  isBestAnswer?: boolean;
}

export interface QAQuestion {
  id: number;
  question: string;
  author: QAAuthor;
  timestamp: string;
  likes: number;
  answers: QAAnswer[];
}

export interface LessonData {
  id: number;
  title: string;
  description: string;
  type: string;
  duration: number;
  moduleTitle: string;
  courseTitle: string;
  transcript?: string;
  resources?: LessonResource[];
}

// Mock lesson data based on lesson type
export const getLessonData = (lessonId: string, lessonType: string): LessonData => {
  const baseData = {
    id: parseInt(lessonId || '1'),
    courseTitle: "PrimeRad MSK MRI Radiology Fellowship | Batch 1",
    transcript: "Welcome to this advanced lesson on complex meniscal tears...",
    resources: [
      { name: "Lesson Notes (PDF)", url: "#", type: "pdf" as const },
      { name: "Case Studies", url: "#", type: "pdf" as const },
      { name: "Additional Reading", url: "#", type: "link" as const }
    ]
  };

  switch (lessonType) {
    case 'video':
      return {
        ...baseData,
        title: "Complex Meniscal Tears - Video Lecture",
        description: "Comprehensive video lecture on identifying and classifying complex meniscal tears using advanced MRI techniques. This lesson covers bucket handle tears, root tears, and degenerative changes.",
        type: lessonType,
        duration: 30,
        moduleTitle: "Advanced Knee Pathology - Video Module"
      };

    case 'pdf':
      return {
        ...baseData,
        title: "Complex Meniscal Tears - Study Guide",
        description: "Detailed PDF study guide covering complex meniscal tear identification and classification. Includes comprehensive imaging examples and diagnostic criteria.",
        type: lessonType,
        duration: 25,
        moduleTitle: "Advanced Knee Pathology - Reading Materials"
      };

    case 'dicom':
      return {
        ...baseData,
        title: "Complex Meniscal Tears - Interactive DICOM Analysis",
        description: "Hands-on DICOM analysis session for identifying and documenting complex meniscal pathology. Practice with real clinical cases and expert comparison.",
        type: lessonType,
        duration: 45,
        moduleTitle: "Advanced Knee Pathology - DICOM Module"
      };

    default:
      return {
        ...baseData,
        title: "Complex Meniscal Tears - Advanced Interpretation",
        description: "Learn to identify and classify complex meniscal tears using advanced MRI techniques. This lesson covers bucket handle tears, root tears, and degenerative changes.",
        type: lessonType,
        duration: 30,
        moduleTitle: "Advanced Knee Pathology"
      };
  }
};

// Mock Q&A data - same for all lesson types but can be customized per lesson
export const getInitialQAData = (): QAQuestion[] => [
  {
    id: 1,
    question: "What's the key difference between a bucket handle tear and a radial tear on MRI?",
    author: {
      name: "Dr. Michael Johnson",
      role: "student",
      avatar: "",
      institution: "Johns Hopkins Radiology Resident"
    },
    timestamp: "2024-01-15T10:30:00Z",
    likes: 5,
    answers: [
      {
        id: 1,
        content: "Great question! The key differences are:\n\n1. **Bucket handle tears**: Show a displaced meniscal fragment that flips into the intercondylar notch, creating the 'double PCL sign' on sagittal images\n2. **Radial tears**: Extend from the free edge toward the capsular attachment, appearing as linear high signal on sagittal views\n\nThe bucket handle tear typically involves the body/posterior horn and shows truncation of the meniscus, while radial tears are more commonly seen in the posterior horn.",
        author: {
          name: "Dr. Sarah Martinez",
          role: "faculty",
          avatar: "",
          title: "Course Instructor",
          institution: "Harvard Medical School"
        },
        timestamp: "2024-01-15T14:20:00Z",
        likes: 12,
        isBestAnswer: true
      },
      {
        id: 2,
        content: "Adding to Dr. Martinez's excellent explanation - I find it helpful to remember that bucket handle tears often cause mechanical symptoms due to the displaced fragment, while radial tears may be more subtle clinically.",
        author: {
          name: "Dr. Emily Chen",
          role: "student",
          avatar: "",
          institution: "Stanford Radiology Fellow"
        },
        timestamp: "2024-01-15T16:45:00Z",
        likes: 3
      }
    ]
  },
  {
    id: 2,
    question: "How can we differentiate between degenerative meniscal changes and true tears in older patients?",
    author: {
      name: "Dr. James Wilson",
      role: "student",
      avatar: "",
      institution: "Mayo Clinic Resident"
    },
    timestamp: "2024-01-16T09:15:00Z",
    likes: 8,
    answers: [
      {
        id: 3,
        content: "This is a common challenge in MSK imaging. Key differentiating features include:\n\n**True tears:**\n- Linear high signal extending to meniscal surface\n- Associated with joint line tenderness\n- May show displaced fragments\n\n**Degenerative changes:**\n- Globular or amorphous high signal\n- Usually doesn't extend to surface\n- Often bilateral and symmetric\n\nCorrelation with clinical symptoms is crucial in older patients.",
        author: {
          name: "Prof. Robert Kim",
          role: "faculty",
          avatar: "",
          title: "Department Chair",
          institution: "UCLA Medical Center"
        },
        timestamp: "2024-01-16T11:30:00Z",
        likes: 15,
        isBestAnswer: true
      }
    ]
  },
  {
    id: 3,
    question: "What are the most important secondary signs of meniscal tears we should look for?",
    author: {
      name: "Dr. Lisa Park",
      role: "student",
      avatar: "",
      institution: "UCSF Radiology Resident"
    },
    timestamp: "2024-01-17T13:20:00Z",
    likes: 3,
    answers: []
  }
];

// Utility functions
export const formatTime = (seconds: number): string => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
};

export const formatTimestamp = (timestamp: string): string => {
  const date = new Date(timestamp);
  const now = new Date();
  const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
  
  if (diffInHours < 1) return "Just now";
  if (diffInHours < 24) return `${diffInHours}h ago`;
  if (diffInHours < 168) return `${Math.floor(diffInHours / 24)}d ago`;
  return date.toLocaleDateString();
};

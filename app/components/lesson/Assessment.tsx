'use client';

import React, { useState, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  ClipboardList, ArrowRight, ArrowLeft, RotateCcw, 
  CheckCircle, XCircle, Clock, Award, FileText 
} from "lucide-react";

interface Question {
  id: number;
  question: string;
  type: 'multiple-choice' | 'image-based';
  options: string[];
  correctAnswer: number;
  image?: string;
  explanation?: string;
}

interface AssessmentProps {
  lessonTitle: string;
  onComplete: (score: number, totalQuestions: number) => void;
  onBack: () => void;
}

export const Assessment: React.FC<AssessmentProps> = ({ 
  lessonTitle, 
  onComplete, 
  onBack 
}) => {
  const [currentStep, setCurrentStep] = useState<'intro' | 'quiz' | 'results' | 'review'>('intro');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);
  const [timeStarted, setTimeStarted] = useState<Date | null>(null);
  const [timeCompleted, setTimeCompleted] = useState<Date | null>(null);

  // Sample questions based on your images
  const questions: Question[] = [
    {
      id: 1,
      question: "Regarding seronegative arthropathy",
      type: 'multiple-choice',
      options: [
        "diagnosis can be made without imaging",
        "imaging can be viewed in isolation", 
        "the sacroiliac joint runs from S1 to S5",
        "the inferior part of the joint is ligamentous"
      ],
      correctAnswer: 0,
      explanation: "Seronegative arthropathies can often be diagnosed based on clinical criteria, though imaging provides valuable supporting evidence."
    },
    {
      id: 2,
      question: "The images show",
      type: 'image-based',
      image: "/api/placeholder/800/400", // Replace with actual spine MRI images
      options: [
        "Normal lumbar spine anatomy",
        "Disc herniation at L4-L5",
        "Spinal stenosis at multiple levels",
        "Vertebral compression fracture"
      ],
      correctAnswer: 2,
      explanation: "The sagittal T2-weighted images demonstrate multilevel spinal stenosis with narrowing of the spinal canal."
    },
    {
      id: 3,
      question: "In MRI evaluation of the spine, which sequence is most sensitive for detecting bone marrow edema?",
      type: 'multiple-choice',
      options: [
        "T1-weighted sequences",
        "T2-weighted sequences", 
        "STIR (Short TI Inversion Recovery)",
        "Gradient echo sequences"
      ],
      correctAnswer: 2,
      explanation: "STIR sequences are most sensitive for detecting bone marrow edema as they suppress fat signal while highlighting fluid."
    },
    {
      id: 4,
      question: "What is the most common level for lumbar disc herniation?",
      type: 'multiple-choice',
      options: [
        "L3-L4",
        "L4-L5",
        "L5-S1", 
        "L2-L3"
      ],
      correctAnswer: 1,
      explanation: "L4-L5 is the most common level for lumbar disc herniation, followed by L5-S1."
    },
    {
      id: 5,
      question: "Which imaging finding is pathognomonic for ankylosing spondylitis?",
      type: 'multiple-choice',
      options: [
        "Disc space narrowing",
        "Bamboo spine appearance",
        "Vertebral compression fractures",
        "Facet joint hypertrophy"
      ],
      correctAnswer: 1,
      explanation: "The bamboo spine appearance due to syndesmophyte formation is characteristic of advanced ankylosing spondylitis."
    }
  ];

  const startAssessment = useCallback(() => {
    setCurrentStep('quiz');
    setTimeStarted(new Date());
    setCurrentQuestion(0);
    setSelectedAnswers({});
  }, []);

  const handleAnswerSelect = useCallback((questionId: number, answerIndex: number) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [questionId]: answerIndex
    }));
  }, []);

  const handleNext = useCallback(() => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      // Finish quiz
      setTimeCompleted(new Date());
      setCurrentStep('results');
      
      // Calculate score
      const correctAnswers = questions.filter(q => 
        selectedAnswers[q.id] === q.correctAnswer
      ).length;
      
      onComplete(correctAnswers, questions.length);
    }
  }, [currentQuestion, questions.length, selectedAnswers, onComplete]);

  const handlePrevious = useCallback(() => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  }, [currentQuestion]);

  const retakeQuiz = useCallback(() => {
    setCurrentStep('intro');
    setCurrentQuestion(0);
    setSelectedAnswers({});
    setTimeStarted(null);
    setTimeCompleted(null);
  }, []);

  const viewAnswers = useCallback(() => {
    setCurrentStep('review');
  }, []);

  const calculateScore = () => {
    return questions.filter(q => selectedAnswers[q.id] === q.correctAnswer).length;
  };

  const getScorePercentage = () => {
    return Math.round((calculateScore() / questions.length) * 100);
  };

  const getTimeTaken = () => {
    if (timeStarted && timeCompleted) {
      const timeDiff = timeCompleted.getTime() - timeStarted.getTime();
      const minutes = Math.floor(timeDiff / 60000);
      const seconds = Math.floor((timeDiff % 60000) / 1000);
      return `${minutes}:${seconds.toString().padStart(2, '0')}`;
    }
    return '0:00';
  };

  // Introduction Step
  if (currentStep === 'intro') {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <Card className="shadow-lg">
          <CardHeader className="text-center bg-gradient-to-r from-blue-50 to-indigo-50">
            <div className="flex items-center justify-center mb-4">
              <ClipboardList className="w-12 h-12 text-blue-600" />
            </div>
            <CardTitle className="text-3xl font-bold text-gray-900 mb-2">
              Evaluation Test - {lessonTitle}
            </CardTitle>
            <p className="text-gray-600 text-lg">
              Test your knowledge and understanding of the lesson concepts
            </p>
          </CardHeader>
          <CardContent className="p-8">
            <div className="text-center mb-8">
              <img 
                src="/api/placeholder/600/300" 
                alt="Assessment illustration" 
                className="mx-auto rounded-lg shadow-md mb-6"
              />
            </div>
            
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-semibold text-blue-900 mb-2">Assessment Details</h3>
                <ul className="text-blue-800 space-y-1">
                  <li>• {questions.length} Questions</li>
                  <li>• Multiple choice format</li>
                  <li>• No time limit</li>
                  <li>• Can retake if needed</li>
                </ul>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <h3 className="font-semibold text-green-900 mb-2">Instructions</h3>
                <ul className="text-green-800 space-y-1">
                  <li>• Read each question carefully</li>
                  <li>• Select the best answer</li>
                  <li>• Review your answers</li>
                  <li>• Submit when complete</li>
                </ul>
              </div>
            </div>

            <div className="text-center">
              <Button 
                onClick={startAssessment}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg font-semibold rounded-lg"
                size="lg"
              >
                START ASSESSMENT
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Quiz Step
  if (currentStep === 'quiz') {
    const question = questions[currentQuestion];
    const isAnswered = selectedAnswers[question.id] !== undefined;
    const progress = ((currentQuestion + 1) / questions.length) * 100;

    return (
      <div className="max-w-4xl mx-auto p-6">
        <Card className="shadow-lg">
          <CardHeader>
            <div className="flex items-center justify-between mb-4">
              <Badge variant="outline" className="text-sm">
                Question {currentQuestion + 1} of {questions.length}
              </Badge>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="w-4 h-4" />
                IN PROGRESS
              </div>
            </div>
            <Progress value={progress} className="mb-4" />
            <CardTitle className="text-2xl font-bold text-gray-900">
              {question.question}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            {question.image && (
              <div className="mb-6">
                <img 
                  src={question.image} 
                  alt="Question image" 
                  className="w-full max-w-2xl mx-auto rounded-lg shadow-md"
                />
              </div>
            )}

            <div className="space-y-3 mb-8">
              <p className="font-medium text-gray-700 mb-4">Choose the correct answer:</p>
              {question.options.map((option, index) => (
                <label
                  key={index}
                  className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all duration-200 hover:bg-gray-50 ${
                    selectedAnswers[question.id] === index
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200'
                  }`}
                >
                  <input
                    type="radio"
                    name={`question-${question.id}`}
                    value={index}
                    checked={selectedAnswers[question.id] === index}
                    onChange={() => handleAnswerSelect(question.id, index)}
                    className="mr-3 w-4 h-4 text-blue-600"
                  />
                  <span className="text-gray-800">{option}</span>
                </label>
              ))}
            </div>

            <div className="flex justify-between items-center">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={currentQuestion === 0}
                className="flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Previous
              </Button>

              <Button
                onClick={handleNext}
                disabled={!isAnswered}
                className="bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2"
              >
                {currentQuestion === questions.length - 1 ? 'Finish' : 'Next'}
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Results Step
  if (currentStep === 'results') {
    const score = calculateScore();
    const percentage = getScorePercentage();
    const isPassing = percentage >= 70;

    return (
      <div className="max-w-4xl mx-auto p-6">
        <Card className="shadow-lg">
          <CardHeader className="text-center bg-gradient-to-r from-green-50 to-blue-50">
            <div className="flex items-center justify-center mb-4">
              {isPassing ? (
                <CheckCircle className="w-16 h-16 text-green-600" />
              ) : (
                <XCircle className="w-16 h-16 text-red-600" />
              )}
            </div>
            <CardTitle className="text-3xl font-bold text-gray-900 mb-2">
              Assessment Complete!
            </CardTitle>
            <p className="text-gray-600 text-lg">
              {isPassing ? 'Congratulations! You passed the assessment.' : 'You can retake the assessment to improve your score.'}
            </p>
          </CardHeader>
          <CardContent className="p-8">
            <div className="text-center mb-8">
              <div className="bg-gray-50 rounded-lg p-6 mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Results</h3>
                <div className="text-4xl font-bold mb-2">
                  <span className={isPassing ? 'text-green-600' : 'text-red-600'}>
                    {score} of {questions.length}
                  </span>
                </div>
                <p className="text-gray-600 mb-4">Questions answered correctly</p>
                <div className="text-2xl font-semibold text-gray-700">
                  {percentage}% Score
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4 mb-8">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">{questions.length}</div>
                  <div className="text-blue-800">Total Questions</div>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">{score}</div>
                  <div className="text-green-800">Correct Answers</div>
                </div>
                <div className="bg-orange-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-orange-600">{getTimeTaken()}</div>
                  <div className="text-orange-800">Time Taken</div>
                </div>
              </div>
            </div>

            <div className="flex justify-center gap-4">
              <Button 
                onClick={retakeQuiz}
                variant="outline"
                className="flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                RETAKE QUIZ
              </Button>
              <Button 
                onClick={viewAnswers}
                className="bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2"
              >
                <FileText className="w-4 h-4" />
                VIEW ANSWERS
              </Button>
            </div>

            {isPassing && (
              <div className="mt-8 text-center">
                <Badge className="bg-green-100 text-green-800 border-green-300 px-4 py-2">
                  <Award className="w-4 h-4 mr-2" />
                  COMPLETED
                </Badge>
                <p className="text-sm text-gray-500 mt-2">
                  You have completed this session at {timeCompleted?.toLocaleString()}
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    );
  }

  // Review Step
  if (currentStep === 'review') {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-gray-900 flex items-center gap-2">
              <FileText className="w-6 h-6" />
              Answer Review
            </CardTitle>
            <p className="text-gray-600">Review all questions and correct answers</p>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-6">
              {questions.map((question, index) => {
                const userAnswer = selectedAnswers[question.id];
                const isCorrect = userAnswer === question.correctAnswer;
                
                return (
                  <div key={question.id} className="border rounded-lg p-6">
                    <div className="flex items-start gap-3 mb-4">
                      <Badge 
                        variant={isCorrect ? "default" : "destructive"}
                        className="mt-1"
                      >
                        {index + 1}
                      </Badge>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 mb-2">
                          {question.question}
                        </h3>
                        
                        {question.image && (
                          <img 
                            src={question.image} 
                            alt="Question image" 
                            className="w-full max-w-md rounded-lg shadow-sm mb-4"
                          />
                        )}

                        <div className="space-y-2">
                          {question.options.map((option, optionIndex) => (
                            <div
                              key={optionIndex}
                              className={`p-3 rounded-lg border ${
                                optionIndex === question.correctAnswer
                                  ? 'bg-green-50 border-green-200'
                                  : userAnswer === optionIndex && optionIndex !== question.correctAnswer
                                  ? 'bg-red-50 border-red-200'
                                  : 'bg-gray-50 border-gray-200'
                              }`}
                            >
                              <div className="flex items-center gap-2">
                                {optionIndex === question.correctAnswer && (
                                  <CheckCircle className="w-4 h-4 text-green-600" />
                                )}
                                {userAnswer === optionIndex && optionIndex !== question.correctAnswer && (
                                  <XCircle className="w-4 h-4 text-red-600" />
                                )}
                                <span className={
                                  optionIndex === question.correctAnswer
                                    ? 'text-green-800 font-medium'
                                    : userAnswer === optionIndex && optionIndex !== question.correctAnswer
                                    ? 'text-red-800'
                                    : 'text-gray-700'
                                }>
                                  {option}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>

                        {question.explanation && (
                          <Alert className="mt-4 border-blue-200 bg-blue-50">
                            <AlertDescription className="text-blue-800">
                              <strong>Explanation:</strong> {question.explanation}
                            </AlertDescription>
                          </Alert>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 text-center">
              <Button 
                onClick={onBack}
                variant="outline"
                className="mr-4"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Lesson
              </Button>
              <Button 
                onClick={retakeQuiz}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Retake Assessment
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return null;
};

'use client';

import React, { useState, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  Star, MessageSquare, Send, ThumbsUp, Reply, Award, 
  CheckCircle, Plus, Minus 
} from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { 
  LessonData, 
  QAQuestion, 
  QAAnswer, 
  getInitialQAData, 
  formatTimestamp 
} from "@/lib/mockData";

interface LessonInfoAndQAProps {
  lessonData: LessonData;
}

export const LessonInfoAndQA: React.FC<LessonInfoAndQAProps> = ({ lessonData }) => {
  const { toast } = useToast();
  
  // Q&A states
  const [newQuestion, setNewQuestion] = useState("");
  const [newAnswer, setNewAnswer] = useState("");
  const [activeReply, setActiveReply] = useState<number | null>(null);
  const [expandedQuestions, setExpandedQuestions] = useState<number[]>([]);
  const [qaData, setQaData] = useState<QAQuestion[]>(() => getInitialQAData());

  const handleSubmitQuestion = useCallback(() => {
    if (!newQuestion.trim()) return;
    
    const newQ: QAQuestion = {
      id: qaData.length + 1,
      question: newQuestion,
      author: {
        name: "You",
        role: "student",
        avatar: "",
        institution: "Current Student"
      },
      timestamp: new Date().toISOString(),
      likes: 0,
      answers: []
    };
    
    setQaData([newQ, ...qaData]);
    setNewQuestion("");
    
    toast({
      title: "Question Posted",
      description: "Your question has been posted successfully.",
    });
  }, [newQuestion, qaData, toast]);

  const handleSubmitAnswer = useCallback((questionId: number) => {
    if (!newAnswer.trim()) return;
    
    const newAnswerObj: QAAnswer = {
      id: Date.now(),
      content: newAnswer,
      author: {
        name: "You",
        role: "student",
        avatar: "",
        institution: "Current Student"
      },
      timestamp: new Date().toISOString(),
      likes: 0
    };
    
    setQaData(prev => prev.map(q => 
      q.id === questionId 
        ? { ...q, answers: [...q.answers, newAnswerObj] }
        : q
    ));
    
    setNewAnswer("");
    setActiveReply(null);
    
    toast({
      title: "Answer Posted",
      description: "Your answer has been posted successfully.",
    });
  }, [newAnswer, toast]);

  const toggleExpanded = useCallback((questionId: number) => {
    setExpandedQuestions(prev => 
      prev.includes(questionId) 
        ? prev.filter(id => id !== questionId)
        : [...prev, questionId]
    );
  }, []);

  return (
    <div className="space-y-6">
      {/* Lesson Info */}
      <Card className="mt-6">
        <CardContent className="p-6">
          <h2 className="text-xl font-semibold mb-3">{lessonData.title}</h2>
          <p className="text-muted-foreground mb-4">{lessonData.description}</p>
          
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div>Duration: {lessonData.duration} minutes</div>
            <div>Module: {lessonData.moduleTitle}</div>
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
              <span>4.8</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Q&A Section */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5" />
            Lesson Q&A
            <Badge variant="secondary">{qaData.length} questions</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          {/* Ask New Question */}
          <div className="mb-6">
            <h3 className="font-semibold mb-3">Ask a Question</h3>
            <div className="space-y-3">
              <Textarea
                placeholder="What would you like to ask about this lesson?"
                value={newQuestion}
                onChange={(e) => setNewQuestion(e.target.value)}
                className="min-h-[100px]"
              />
              <div className="flex justify-end">
                <Button onClick={handleSubmitQuestion} disabled={!newQuestion.trim()}>
                  <Send className="h-4 w-4 mr-2" />
                  Post Question
                </Button>
              </div>
            </div>
          </div>

          <Separator className="mb-6" />

          {/* Q&A List */}
          <div className="space-y-6">
            <h3 className="font-semibold">All Questions ({qaData.length})</h3>
            
            {qaData.map((qa) => {
              const isExpanded = expandedQuestions.includes(qa.id);
              const hasAnswers = qa.answers.length > 0;
              const facultyAnswer = qa.answers.find(answer => answer.author.role === 'faculty');
              
              return (
                <div key={qa.id} className="border rounded-lg p-4">
                  {/* Question */}
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="bg-primary/10 text-primary text-xs">
                          {qa.author.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold text-sm">{qa.author.name}</span>
                          {qa.author.role === 'faculty' && (
                            <Badge className="bg-amber-100 text-amber-800 border-amber-300">
                              <Award className="h-3 w-3 mr-1" />
                              Faculty
                            </Badge>
                          )}
                          <span className="text-xs text-muted-foreground">{qa.author.institution}</span>
                          <span className="text-xs text-muted-foreground">•</span>
                          <span className="text-xs text-muted-foreground">{formatTimestamp(qa.timestamp)}</span>
                        </div>
                        <p className="text-sm mb-2">{qa.question}</p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <button className="flex items-center gap-1 hover:text-primary">
                            <ThumbsUp className="h-3 w-3" />
                            {qa.likes}
                          </button>
                          <button 
                            className="flex items-center gap-1 hover:text-primary"
                            onClick={() => setActiveReply(activeReply === qa.id ? null : qa.id)}
                          >
                            <Reply className="h-3 w-3" />
                            Answer
                          </button>
                          {hasAnswers && (
                            <button 
                              className="flex items-center gap-1 hover:text-primary"
                              onClick={() => toggleExpanded(qa.id)}
                            >
                              {isExpanded ? <Minus className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
                              {qa.answers.length} {qa.answers.length === 1 ? 'answer' : 'answers'}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Faculty Answer Preview */}
                    {facultyAnswer && !isExpanded && (
                      <div className="ml-11 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <Avatar className="h-6 w-6">
                            <AvatarFallback className="bg-amber-100 text-amber-800 text-xs">
                              {facultyAnswer.author.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <span className="font-semibold text-sm">{facultyAnswer.author.name}</span>
                          <Badge className="bg-amber-100 text-amber-800 border-amber-300">
                            <Award className="h-3 w-3 mr-1" />
                            Faculty
                          </Badge>
                          {facultyAnswer.isBestAnswer && (
                            <Badge className="bg-success/10 text-success border-success/20">
                              <CheckCircle className="h-3 w-3 mr-1" />
                              Best Answer
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-amber-900 line-clamp-2">
                          {facultyAnswer.content}
                        </p>
                        <button 
                          className="text-xs text-amber-600 hover:text-amber-800 mt-1"
                          onClick={() => toggleExpanded(qa.id)}
                        >
                          Show full answer
                        </button>
                      </div>
                    )}

                    {/* Reply Form */}
                    {activeReply === qa.id && (
                      <div className="ml-11 space-y-3">
                        <Textarea
                          placeholder="Write your answer..."
                          value={newAnswer}
                          onChange={(e) => setNewAnswer(e.target.value)}
                          className="min-h-[80px]"
                        />
                        <div className="flex justify-end gap-2">
                          <Button variant="outline" size="sm" onClick={() => setActiveReply(null)}>
                            Cancel
                          </Button>
                          <Button size="sm" onClick={() => handleSubmitAnswer(qa.id)} disabled={!newAnswer.trim()}>
                            <Send className="h-3 w-3 mr-2" />
                            Post Answer
                          </Button>
                        </div>
                      </div>
                    )}

                    {/* All Answers (when expanded) */}
                    {isExpanded && hasAnswers && (
                      <div className="ml-11 space-y-4">
                        {qa.answers.map((answer) => (
                          <div key={answer.id} className={`p-4 rounded-lg border ${
                            answer.author.role === 'faculty' 
                              ? 'bg-amber-50 border-amber-200' 
                              : 'bg-gray-50 border-gray-200'
                          }`}>
                            <div className="flex items-start gap-3">
                              <Avatar className="h-7 w-7">
                                <AvatarFallback className={`text-xs ${
                                  answer.author.role === 'faculty' 
                                    ? 'bg-amber-100 text-amber-800' 
                                    : 'bg-primary/10 text-primary'
                                }`}>
                                  {answer.author.name.split(' ').map(n => n[0]).join('')}
                                </AvatarFallback>
                              </Avatar>
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-2">
                                  <span className="font-semibold text-sm">{answer.author.name}</span>
                                  {answer.author.role === 'faculty' && (
                                    <Badge className="bg-amber-100 text-amber-800 border-amber-300">
                                      <Award className="h-3 w-3 mr-1" />
                                      Faculty
                                    </Badge>
                                  )}
                                  {answer.isBestAnswer && (
                                    <Badge className="bg-success/10 text-success border-success/20">
                                      <CheckCircle className="h-3 w-3 mr-1" />
                                      Best Answer
                                    </Badge>
                                  )}
                                  <span className="text-xs text-muted-foreground">
                                    {formatTimestamp(answer.timestamp)}
                                  </span>
                                </div>
                                <div className="text-sm whitespace-pre-line mb-2">
                                  {answer.content}
                                </div>
                                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                                  <button className="flex items-center gap-1 hover:text-primary">
                                    <ThumbsUp className="h-3 w-3" />
                                    {answer.likes}
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {qaData.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <MessageSquare className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No questions yet. Be the first to ask!</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

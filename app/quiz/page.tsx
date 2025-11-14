"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { 
  ArrowLeft, 
  Brain, 
  BarChart3,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Clock,
  Trophy
} from "lucide-react"
import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function QuizPage() {
  const router = useRouter()
  const [quiz, setQuiz] = useState<any[] | null>(null);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [timeElapsed, setTimeElapsed] = useState(0);

  useEffect(() => {
    // Load quiz from localStorage
    const savedQuiz = localStorage.getItem('currentQuiz');
    if (savedQuiz) {
      try {
        setQuiz(JSON.parse(savedQuiz));
      } catch (e) {
        console.error('Failed to load quiz:', e);
        router.push('/dashboard');
      }
    } else {
      router.push('/dashboard');
    }
  }, [router]);

  useEffect(() => {
    if (quiz && !quizSubmitted) {
      const timer = setInterval(() => {
        setTimeElapsed(prev => prev + 1);
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [quiz, quizSubmitted]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswerSelect = (questionIndex: number, answerIndex: number) => {
    if (!quizSubmitted) {
      setSelectedAnswers(prev => ({ ...prev, [questionIndex]: answerIndex }));
    }
  };

  const handleSubmit = () => {
    setQuizSubmitted(true);
    setShowResults(true);
  };

  const handleRetake = () => {
    setSelectedAnswers({});
    setShowResults(false);
    setQuizSubmitted(false);
    setCurrentQuestion(0);
    setTimeElapsed(0);
  };

  const handleNext = () => {
    if (currentQuestion < (quiz?.length || 0) - 1) {
      setCurrentQuestion(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  if (!quiz) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5 flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground">Loading quiz...</p>
        </div>
      </div>
    );
  }

  const currentQ = quiz[currentQuestion];
  const selectedAnswer = selectedAnswers[currentQuestion];
  const correctAnswer = currentQ.answer;
  const isAnswered = selectedAnswer !== undefined;
  const isCorrect = isAnswered && selectedAnswer === correctAnswer;
  const showFeedback = quizSubmitted && isAnswered;

  const totalCorrect = Object.keys(selectedAnswers).filter(
    (key) => selectedAnswers[Number(key)] === quiz[Number(key)].answer
  ).length;

  const score = Math.round((totalCorrect / quiz.length) * 100);
  const allAnswered = Object.keys(selectedAnswers).length === quiz.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <div className="max-w-4xl mx-auto p-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-6"
        >
          <Link href="/dashboard">
            <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
          </Link>
          <div className="flex items-center gap-4">
            {!quizSubmitted && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="w-4 h-4" />
                <span>{formatTime(timeElapsed)}</span>
              </div>
            )}
            {quizSubmitted && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleRetake}
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Retake Quiz
              </Button>
            )}
          </div>
        </motion.div>

        {/* Progress Bar */}
        {!quizSubmitted && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-6"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Progress</span>
              <span className="text-sm text-muted-foreground">
                {Object.keys(selectedAnswers).length} / {quiz.length} answered
              </span>
            </div>
            <div className="w-full bg-muted rounded-full h-2.5">
              <motion.div
                className="bg-gradient-to-r from-primary to-accent h-2.5 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${(Object.keys(selectedAnswers).length / quiz.length) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </motion.div>
        )}

        {/* Results Summary */}
        {showResults && quizSubmitted && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-6"
          >
            <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-2 border-primary/20">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                      <Trophy className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold">Quiz Complete!</h3>
                      <p className="text-sm text-muted-foreground">Time taken: {formatTime(timeElapsed)}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-4xl font-bold text-primary">{score}%</div>
                    <div className="text-sm text-muted-foreground">Score</div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-background rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">Correct Answers</p>
                    <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                      {totalCorrect} / {quiz.length}
                    </p>
                  </div>
                  <div className="p-4 bg-background rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">Accuracy</p>
                    <p className="text-2xl font-bold text-primary">
                      {score}%
                    </p>
                  </div>
                </div>
                <div className="mt-4 p-3 bg-background rounded-lg">
                  <p className="text-sm font-medium">
                    {totalCorrect === quiz.length
                      ? "🎉 Perfect score! Excellent work!"
                      : score >= 70
                      ? "👍 Great job! You're doing well!"
                      : "📚 Keep studying! Review the material and try again."}
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Question Card */}
        <motion.div
          key={currentQuestion}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="mb-6"
        >
          <Card className="shadow-lg">
            <CardContent className="p-6">
              {/* Question Header */}
              <div className="flex items-start gap-4 mb-6">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary text-lg">
                  {currentQuestion + 1}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2">{currentQ.question}</h3>
                  <p className="text-sm text-muted-foreground">
                    Question {currentQuestion + 1} of {quiz.length}
                  </p>
                </div>
              </div>

              {/* Answer Options */}
              <div className="space-y-3 mb-6">
                {currentQ.options.map((opt: string, i: number) => {
                  const isSelected = selectedAnswer === i;
                  const isCorrectOption = i === correctAnswer;
                  
                  let buttonClass = "w-full text-left p-4 rounded-lg border-2 transition-all duration-200 ";
                  
                  if (showFeedback) {
                    if (isCorrectOption) {
                      buttonClass += "border-green-500 bg-green-50 dark:bg-green-950/20 text-green-700 dark:text-green-400";
                    } else if (isSelected && !isCorrectOption) {
                      buttonClass += "border-red-500 bg-red-50 dark:bg-red-950/20 text-red-700 dark:text-red-400";
                    } else {
                      buttonClass += "border-muted bg-muted/30 text-muted-foreground";
                    }
                  } else {
                    if (isSelected) {
                      buttonClass += "border-primary bg-primary/10 text-primary font-medium shadow-md";
                    } else {
                      buttonClass += "border-muted hover:border-primary/50 hover:bg-muted/50 cursor-pointer";
                    }
                  }
                  
                  return (
                    <button
                      key={i}
                      onClick={() => handleAnswerSelect(currentQuestion, i)}
                      disabled={quizSubmitted}
                      className={buttonClass}
                    >
                      <div className="flex items-center justify-between">
                        <span className="flex-1 text-base">{opt}</span>
                        {showFeedback && (
                          <div className="ml-3">
                            {isCorrectOption && (
                              <CheckCircle2 className="w-5 h-5 text-green-500" />
                            )}
                            {isSelected && !isCorrectOption && (
                              <XCircle className="w-5 h-5 text-red-500" />
                            )}
                          </div>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Feedback for incorrect answer */}
              {showFeedback && !isCorrect && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-yellow-50 dark:bg-yellow-950/20 border border-yellow-200 dark:border-yellow-800 rounded-lg"
                >
                  <p className="text-sm font-medium text-yellow-800 dark:text-yellow-300">
                    <span className="font-bold">Correct answer:</span> {currentQ.options[correctAnswer]}
                  </p>
                </motion.div>
              )}

              {/* Navigation Buttons */}
              <div className="flex items-center justify-between mt-6 pt-6 border-t">
                <Button
                  variant="outline"
                  onClick={handlePrevious}
                  disabled={currentQuestion === 0}
                >
                  Previous
                </Button>
                
                <div className="flex gap-2">
                  {quiz.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentQuestion(idx)}
                      className={`w-8 h-8 rounded-full text-sm font-medium transition-colors ${
                        idx === currentQuestion
                          ? 'bg-primary text-primary-foreground'
                          : selectedAnswers[idx] !== undefined
                          ? 'bg-primary/20 text-primary'
                          : 'bg-muted text-muted-foreground hover:bg-muted/80'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  ))}
                </div>

                {currentQuestion < quiz.length - 1 ? (
                  <Button
                    onClick={handleNext}
                    disabled={!isAnswered && !quizSubmitted}
                  >
                    Next
                  </Button>
                ) : (
                  <Button
                    onClick={handleSubmit}
                    disabled={!allAnswered || quizSubmitted}
                    className="bg-gradient-to-r from-primary to-accent"
                  >
                    Submit Quiz
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Question Navigation Grid (Desktop) */}
        {!quizSubmitted && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="hidden md:block"
          >
            <Card>
              <CardContent className="p-4">
                <p className="text-sm font-medium mb-3 text-muted-foreground">All Questions</p>
                <div className="grid grid-cols-10 gap-2">
                  {quiz.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentQuestion(idx)}
                      className={`w-10 h-10 rounded-lg text-sm font-medium transition-all ${
                        idx === currentQuestion
                          ? 'bg-primary text-primary-foreground scale-110 shadow-md'
                          : selectedAnswers[idx] !== undefined
                          ? 'bg-primary/20 text-primary border-2 border-primary/50'
                          : 'bg-muted text-muted-foreground hover:bg-muted/80 border border-border'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  )
}


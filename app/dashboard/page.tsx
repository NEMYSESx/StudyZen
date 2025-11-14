"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { 
  ArrowLeft, 
  Upload, 
  FileText, 
  Brain, 
  BarChart3, 
  Clock, 
  Star,
  Plus,
  Search,
  Filter,
} from "lucide-react"
import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function DashboardPage() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")

  const recentQuizzes = [
    { id: 1, title: "Biology Chapter 5", score: 85, date: "2 hours ago", questions: 20 },
    { id: 2, title: "Chemistry Basics", score: 92, date: "1 day ago", questions: 15 },
    { id: 3, title: "Math Algebra", score: 78, date: "2 days ago", questions: 25 },
  ]

  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [studyMaterials, setStudyMaterials] = useState([
    { id: 1, title: "Biology Notes", type: "PDF", uploaded: "3 days ago", size: "2.4 MB" },
    { id: 2, title: "Chemistry Lab Report", type: "DOCX", uploaded: "1 week ago", size: "1.8 MB" },
    { id: 3, title: "Math Formulas", type: "TXT", uploaded: "2 weeks ago", size: "0.5 MB" },
  ]);

  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setUploadError("");
    const formData = new FormData();
    formData.append('file', file);
    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (data.success && data.quiz) {
        // Save quiz to localStorage and redirect to quiz page
        localStorage.setItem('currentQuiz', JSON.stringify(data.quiz));
        setStudyMaterials((prev) => [
          { id: Date.now(), title: file.name, type: file.type.split('/').pop()?.toUpperCase() || 'PDF', uploaded: 'just now', size: `${(file.size/1024/1024).toFixed(1)} MB` },
          ...prev
        ]);
        router.push('/quiz');
      } else {
        setUploadError('Failed to process file.');
      }
    } catch (err) {
      setUploadError('Error uploading file.');
    }
    setUploading(false);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8 pt-8"
        >
          <div className="flex items-center space-x-4">
            <Link href="/">
              <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold">Dashboard</h1>
              <p className="text-muted-foreground">Welcome back! Ready to study?</p>
            </div>
          </div>
          <Button className="bg-gradient-to-r from-primary to-accent">
            <Plus className="w-4 h-4 mr-2" />
            New Quiz
          </Button>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
        >
          {[
            { title: "Total Quizzes", value: "24", icon: Brain, color: "text-primary" },
            { title: "Average Score", value: "87%", icon: BarChart3, color: "text-accent" },
            { title: "Study Hours", value: "42h", icon: Clock, color: "text-secondary" },
            { title: "Streak", value: "7 days", icon: Star, color: "text-yellow-500" },
          ].map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + index * 0.1 }}
              >
                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">{stat.title}</p>
                        <p className="text-2xl font-bold">{stat.value}</p>
                      </div>
                      <Icon className={`w-8 h-8 ${stat.color}`} />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Quizzes */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Brain className="w-5 h-5" />
                  <span>Recent Quizzes</span>
                </CardTitle>
                <CardDescription>Your latest quiz results</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentQuizzes.map((quiz, index) => (
                  <motion.div
                    key={quiz.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="flex items-center justify-between p-4 bg-muted/50 rounded-lg hover:bg-muted/70 transition-colors"
                  >
                    <div>
                      <h4 className="font-semibold">{quiz.title}</h4>
                      <p className="text-sm text-muted-foreground">
                        {quiz.questions} questions • {quiz.date}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-primary">{quiz.score}%</p>
                      <p className="text-xs text-muted-foreground">Score</p>
                    </div>
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Study Materials */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <FileText className="w-5 h-5" />
                  <span>Study Materials</span>
                </CardTitle>
                <CardDescription>Your uploaded documents</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Upload Area */}
                  <div className="border-2 border-dashed border-primary/30 rounded-lg p-8 text-center hover:border-primary/50 transition-colors">
  <Upload className="w-12 h-12 text-primary mx-auto mb-4" />
  <input type="file" accept=".pdf,.docx,.txt" onChange={handleFileUpload} disabled={uploading} className="mb-2" />
  {uploading && <p className="text-sm text-muted-foreground">Uploading...</p>}
  {uploadError && <p className="text-sm text-red-500">{uploadError}</p>}
</div>

                  {/* Materials List */}
                  <div className="space-y-3">
                    {studyMaterials.map((material, index) => (
                      <motion.div
                        key={material.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 + index * 0.1 }}
                        className="flex items-center justify-between p-3 bg-muted/50 rounded-lg hover:bg-muted/70 transition-colors"
                      >
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-primary/10 rounded flex items-center justify-center">
                            <FileText className="w-4 h-4 text-primary" />
                          </div>
                          <div>
                            <h4 className="font-medium">{material.title}</h4>
                            <p className="text-xs text-muted-foreground">
                              {material.type} • {material.size} • {material.uploaded}
                            </p>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm">
                          Generate Quiz
                        </Button>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-8"
        >
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Get started with these common tasks</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { title: "Upload Notes", description: "Add new study materials", icon: Upload },
                  { title: "Create Quiz", description: "Generate from existing content", icon: Brain },
                  { title: "View Progress", description: "Check your learning stats", icon: BarChart3 },
                ].map((action, index) => {
                  const Icon = action.icon
                  return (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.05 }}
                      className="p-4 border rounded-lg hover:border-primary/50 transition-colors cursor-pointer"
                    >
                      <Icon className="w-8 h-8 text-primary mb-3" />
                      <h4 className="font-semibold mb-1">{action.title}</h4>
                      <p className="text-sm text-muted-foreground">{action.description}</p>
                    </motion.div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}

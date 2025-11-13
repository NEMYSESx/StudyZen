"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Database, CheckCircle, XCircle, Loader2 } from "lucide-react"
import Link from "next/link"

interface TestResult {
  message: string
  serverTime: any
  users: any[]
  timestamp: string
}

export default function TestDatabasePage() {
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState<TestResult | null>(null)
  const [error, setError] = useState<string | null>(null)

  const testDatabase = async () => {
    setIsLoading(true)
    setError(null)
    setResult(null)

    try {
      const response = await fetch('/api/test-db')
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to connect to database')
      }

      setResult(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error occurred')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8 pt-8"
        >
          <Link href="/">
            <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
          <h1 className="text-3xl font-bold">Database Test</h1>
        </motion.div>

        {/* Test Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-center mb-8"
        >
          <Button
            onClick={testDatabase}
            disabled={isLoading}
            size="lg"
            className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Testing Connection...
              </>
            ) : (
              <>
                <Database className="w-5 h-5 mr-2" />
                Test Database Connection
              </>
            )}
          </Button>
        </motion.div>

        {/* Results */}
        {error && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-6"
          >
            <Card className="border-red-200 bg-red-50">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3">
                  <XCircle className="w-6 h-6 text-red-500" />
                  <div>
                    <h3 className="font-semibold text-red-800">Connection Failed</h3>
                    <p className="text-red-600">{error}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {result && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-6"
          >
            {/* Success Message */}
            <Card className="border-green-200 bg-green-50">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-500" />
                  <div>
                    <h3 className="font-semibold text-green-800">Connection Successful!</h3>
                    <p className="text-green-600">{result.message}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Server Time */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Database className="w-5 h-5" />
                  <span>Server Information</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <p><strong>Server Time:</strong> {result.serverTime?.now}</p>
                  <p><strong>Test Timestamp:</strong> {result.timestamp}</p>
                </div>
              </CardContent>
            </Card>

            {/* Users Data */}
            <Card>
              <CardHeader>
                <CardTitle>Users in Database</CardTitle>
                <CardDescription>
                  Found {result.users.length} user(s) in the database
                </CardDescription>
              </CardHeader>
              <CardContent>
                {result.users.length > 0 ? (
                  <div className="space-y-3">
                    {result.users.map((user, index) => (
                      <motion.div
                        key={user.id || index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="p-3 bg-muted/50 rounded-lg"
                      >
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                          <div>
                            <span className="text-sm font-medium">ID:</span>
                            <p className="text-sm">{user.id}</p>
                          </div>
                          <div>
                            <span className="text-sm font-medium">Name:</span>
                            <p className="text-sm">{user.name || 'N/A'}</p>
                          </div>
                          <div>
                            <span className="text-sm font-medium">Email:</span>
                            <p className="text-sm">{user.email || 'N/A'}</p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground">No users found in the database.</p>
                )}
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  )
}

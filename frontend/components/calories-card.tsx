"use client"

import { useEffect, useState } from "react"
import { apiCall } from "@/lib/api"
import { getToken } from "@/lib/auth"

interface CaloriesPrediction {
  daily_calorie: number
}

interface FitnessSuggestion {
  daily_calorie_target: number
  suggestion: string
}

export const CaloriesCard = () => {
  const [calories, setCalories] = useState<CaloriesPrediction | null>(null)
  const [suggestion, setSuggestion] = useState<string>("")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const fetchCaloriesAndSuggestion = async () => {
      const token = getToken()
      if (!token) {
        setError("Authentication credentials were not provided.")
        setLoading(false)
        return
      }

      try {
        const profile = await apiCall("/api/users/profile/", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        })

        const calorieData: CaloriesPrediction = await apiCall("/api/ml/predict/", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            age: profile.age,
            weight: profile.weight,
            height: profile.height,
            gender: profile.gender,
            activity_level: profile.activity_level,
            goal: profile.goal,
            diet_preference: profile.diet_preference,
          }),
        })

        setCalories(calorieData)

        const suggestionData: FitnessSuggestion = await apiCall("/api/ml/suggestion/", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            goal: profile.goal,
            diet_preference: profile.diet_preference,
          }),
        })

        setSuggestion(suggestionData.suggestion || "No suggestion available.")
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch data.")
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    fetchCaloriesAndSuggestion()
  }, [])

  if (loading) {
    return (
      <div className="bg-card border border-border rounded-lg p-6">
        <p className="text-muted-foreground">Loading calorie data...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-card border border-border rounded-lg p-6">
        <p className="text-destructive">{error}</p>
      </div>
    )
  }

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <h2 className="text-2xl font-bold text-foreground mb-6">Calorie Prediction & Suggestion</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
          <p className="text-sm text-muted-foreground mb-2">Daily Calorie Target</p>
          <p className="text-3xl font-bold text-primary">{calories?.daily_calorie || 0}</p>
          <p className="text-xs text-muted-foreground mt-2">kcal/day</p>
        </div>

        <div className="bg-secondary/10 border border-secondary/20 rounded-lg p-4">
          <p className="text-sm text-muted-foreground mb-2">AI Suggestion</p>
          <p className="text-base font-medium text-foreground leading-relaxed">
            {suggestion || "Loading suggestion..."}
          </p>
        </div>
      </div>
    </div>
  )
}

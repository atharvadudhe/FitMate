"use client"

import { useEffect, useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProtectedRoute } from "@/components/protected-route"
import { ProfileCard } from "@/components/profile-card"
import { CaloriesCard } from "@/components/calories-card"
import { Chatbot } from "@/components/chatbot"
import { apiCall } from "@/lib/api"

interface UserProfile {
  username: string
  email: string
  age: number
  height: number
  weight: number
  gender: string
  activity_level: string
}

export default function DashboardPage() {
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await apiCall("/api/users/profile/")
        setProfile(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch profile")
      } finally {
        setLoading(false)
      }
    }

    fetchProfile()
  }, [refreshKey])

  const handleProfileUpdate = () => {
    setRefreshKey((prev) => prev + 1)
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1 py-12 px-4">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-4xl font-bold text-foreground mb-8">Dashboard</h1>

            {error && (
              <div className="p-4 bg-destructive/10 border border-destructive text-destructive rounded-lg mb-8">
                {error}
              </div>
            )}

            {loading ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">Loading your dashboard...</p>
              </div>
            ) : profile ? (
              <div className="space-y-8">
                <ProfileCard profile={profile} onUpdate={handleProfileUpdate} />
                <CaloriesCard key={refreshKey} />
              </div>
            ) : null}
          </div>
        </main>

        <Chatbot />
        <Footer />
      </div>
    </ProtectedRoute>
  )
}

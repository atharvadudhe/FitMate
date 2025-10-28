"use client"

import { useState, useEffect } from "react"
import { getToken, removeToken } from "@/lib/auth"

export const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = getToken()
    setIsAuthenticated(!!token)
    setLoading(false)
  }, [])

  const logout = () => {
    removeToken()
    setIsAuthenticated(false)
  }

  return { isAuthenticated, loading, logout }
}

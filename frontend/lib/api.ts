const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000"

export const apiCall = async (endpoint: string, options: RequestInit = {}) => {
  const url = `${API_URL}${endpoint}`
  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  }

  const token = typeof window !== "undefined" ? localStorage.getItem("authToken") : null
  if (token) {
    headers["Authorization"] = `Bearer ${token}`
  }

  const response = await fetch(url, {
    ...options,
    headers,
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({}))
    throw new Error(error.detail || error.message || "API Error")
  }

  return response.json()
}

export const getToken = (): string | null => {
  if (typeof window === "undefined") return null
  return localStorage.getItem("authToken")
}

export const setToken = (token: string): void => {
  localStorage.setItem("authToken", token)
}

export const removeToken = (): void => {
  localStorage.removeItem("authToken")
}

export const isAuthenticated = (): boolean => {
  return !!getToken()
}

export const getAuthHeader = () => {
  const token = getToken()
  return token ? { Authorization: `Bearer ${token}` } : {}
}

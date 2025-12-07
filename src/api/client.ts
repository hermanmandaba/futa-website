/**
 * Client API HTTP
 * Gère toutes les requêtes vers le backend avec authentification
 */

import type { ApiError } from '@/types'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001'

/**
 * Classe d'erreur personnalisée pour les erreurs API
 */
export class ApiErrorClass extends Error {
    statusCode: number
    code?: string
    errors?: Record<string, string[]>
  
    constructor(error: ApiError) {
      super(error.message)
      this.name = 'ApiError'
      this.statusCode = error.statusCode || 500
      if (error.code !== undefined) {
        this.code = error.code
      }
      if (error.errors !== undefined) {
        this.errors = error.errors
      }
    }
  }

/**
 * Gestionnaire de tokens JWT
 */
class TokenManager {
  private accessToken: string | null = null
  private refreshToken: string | null = null

  setTokens(access: string, refresh: string): void {
    this.accessToken = access
    this.refreshToken = refresh
    localStorage.setItem('accessToken', access)
    localStorage.setItem('refreshToken', refresh)
  }

  getAccessToken(): string | null {
    if (!this.accessToken) {
      this.accessToken = localStorage.getItem('accessToken')
    }
    return this.accessToken
  }

  getRefreshToken(): string | null {
    if (!this.refreshToken) {
      this.refreshToken = localStorage.getItem('refreshToken')
    }
    return this.refreshToken
  }

  clearTokens(): void {
    this.accessToken = null
    this.refreshToken = null
    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
  }

  hasToken(): boolean {
    return !!this.getAccessToken()
  }
}

export const tokenManager = new TokenManager()

/**
 * Configuration de base pour les requêtes
 */
interface RequestConfig extends RequestInit {
  requiresAuth?: boolean
}

/**
 * Fonction principale pour effectuer des requêtes HTTP
 */
async function request<T>(
  endpoint: string,
  config: RequestConfig = {}
): Promise<T> {
  const { requiresAuth = true, ...init } = config

  const headers = new Headers(init.headers)
  headers.set('Content-Type', 'application/json')

  // Ajouter le token d'authentification si requis
  if (requiresAuth) {
    const token = tokenManager.getAccessToken()
    if (token) {
      headers.set('Authorization', `Bearer ${token}`)
    }
  }

  const url = `${API_BASE_URL}${endpoint}`

  try {
    const response = await fetch(url, {
      ...init,
      headers,
    })

    // Gérer les réponses sans contenu (204)
    if (response.status === 204) {
      return undefined as T
    }

    const data = await response.json()

    if (!response.ok) {
      throw new ApiErrorClass({
        message: data.message || 'Une erreur est survenue',
        statusCode: response.status,
        code: data.code,
        errors: data.errors,
      })
    }

    return data
  } catch (error) {
    if (error instanceof ApiErrorClass) {
      throw error
    }

    // Gérer les erreurs réseau
    throw new ApiErrorClass({
      message: 'Erreur de connexion au serveur',
      statusCode: 0,
    })
  }
}

/**
 * Client API avec méthodes HTTP
 */
export const apiClient = {
    get: <T>(endpoint: string, config?: RequestConfig) =>
      request<T>(endpoint, { ...config, method: 'GET' }),
  
    post: <T>(endpoint: string, body?: unknown, config?: RequestConfig) => {
      const requestConfig: RequestConfig = {
        ...config,
        method: 'POST',
      }
      if (body !== undefined) {
        requestConfig.body = JSON.stringify(body)
      }
      return request<T>(endpoint, requestConfig)
    },
  
    put: <T>(endpoint: string, body?: unknown, config?: RequestConfig) => {
      const requestConfig: RequestConfig = {
        ...config,
        method: 'PUT',
      }
      if (body !== undefined) {
        requestConfig.body = JSON.stringify(body)
      }
      return request<T>(endpoint, requestConfig)
    },
  
    patch: <T>(endpoint: string, body?: unknown, config?: RequestConfig) => {
      const requestConfig: RequestConfig = {
        ...config,
        method: 'PATCH',
      }
      if (body !== undefined) {
        requestConfig.body = JSON.stringify(body)
      }
      return request<T>(endpoint, requestConfig)
    },
  
    delete: <T>(endpoint: string, config?: RequestConfig) =>
      request<T>(endpoint, { ...config, method: 'DELETE' }),
  }
/**
 * Point d'entrée central pour tous les types TypeScript
 * Permet des imports simplifiés : import { User, Wallet } from '@/types'
 */

// User & Auth
export * from './user.types'

// Wallet & Transactions
export * from './wallet.types'

// Transfers
export * from './transfer.types'

// Payroll
export * from './payroll.types'

// Employer
export * from './employer.types'

/**
 * Types utilitaires génériques
 */

export interface ApiError {
  message: string
  code?: string
  statusCode?: number
  errors?: Record<string, string[]>
}

export interface PaginationParams {
  page?: number
  limit?: number
}

export interface ApiResponse<T> {
  data: T
  message?: string
}
/**
 * Types du domaine - Wallet et Transactions
 */

export enum TransactionType {
    CREDIT_SALARY = 'CREDIT_SALARY',
    DEBIT_TRANSFER = 'DEBIT_TRANSFER',
    FEE = 'FEE',
    ADJUSTMENT = 'ADJUSTMENT',
  }
  
  export enum TransactionDirection {
    CREDIT = 'CREDIT',
    DEBIT = 'DEBIT',
  }
  
  export enum TransactionStatus {
    PENDING = 'PENDING',
    SUCCESS = 'SUCCESS',
    FAILED = 'FAILED',
  }
  
  export interface Wallet {
    id: string
    userId: string
    balance: number
    currency: string
    createdAt: string
    updatedAt: string
  }
  
  export interface Transaction {
    id: string
    walletId: string
    type: TransactionType
    amount: number
    direction: TransactionDirection
    reference: string
    status: TransactionStatus
    metadata: Record<string, unknown>
    createdAt: string
    updatedAt: string
  }
  
  export interface TransactionListResponse {
    transactions: Transaction[]
    total: number
    page: number
    limit: number
  }
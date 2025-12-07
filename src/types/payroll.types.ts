/**
 * Types du domaine - Gestion de la paie
 */

export enum PayrollBatchStatus {
    PENDING = 'PENDING',
    PROCESSING = 'PROCESSING',
    COMPLETED = 'COMPLETED',
    FAILED = 'FAILED',
  }
  
  export enum PayrollItemStatus {
    PENDING = 'PENDING',
    CREDITED = 'CREDITED',
    FAILED = 'FAILED',
  }
  
  export interface PayrollBatch {
    id: string
    employerId: string
    period: string
    totalAmount: number
    status: PayrollBatchStatus
    createdAt: string
    processedAt: string | null
    itemsCount?: number
    successCount?: number
    failureCount?: number
  }
  
  export interface PayrollItem {
    id: string
    batchId: string
    userId: string
    baseSalary: number
    netAmount: number
    details: {
      primes?: number
      retenues?: number
      [key: string]: unknown
    }
    status: PayrollItemStatus
    errorMessage: string | null
  }
  
  export interface PayrollBatchDetail extends PayrollBatch {
    items: PayrollItem[]
  }
  
  export interface ImportPayrollRequest {
    period: string
    file: File
  }
  
  export interface PayrollBatchListResponse {
    batches: PayrollBatch[]
    total: number
    page: number
    limit: number
  }
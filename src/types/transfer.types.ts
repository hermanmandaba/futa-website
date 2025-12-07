/**
 * Types du domaine - Transferts (Mobile Money, Banque, etc.)
 */

export enum TransferChannel {
    MOBILE_MONEY = 'MOBILE_MONEY',
    BANK = 'BANK',
    AGENT = 'AGENT',
  }
  
  export enum MobileMoneyProvider {
    ORANGE = 'ORANGE',
    MOOV = 'MOOV',
    OTHER = 'OTHER',
  }
  
  export enum TransferStatus {
    PENDING = 'PENDING',
    PROCESSING = 'PROCESSING',
    SUCCESS = 'SUCCESS',
    FAILED = 'FAILED',
  }
  
  export interface TransferRequest {
    id: string
    walletId: string
    channel: TransferChannel
    provider: MobileMoneyProvider | null
    destination: string
    amount: number
    status: TransferStatus
    externalReference: string | null
    errorMessage: string | null
    createdAt: string
    updatedAt: string
  }
  
  export interface CreateTransferRequest {
    amount: number
    provider: MobileMoneyProvider
    phoneNumber: string
  }
  
  export interface TransferResponse {
    transfer: TransferRequest
    message: string
  }
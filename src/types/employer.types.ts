/**
 * Types du domaine - Employeurs
 */

export enum EmployerType {
    GOVERNMENT = 'GOVERNMENT',
    PRIVATE = 'PRIVATE',
  }
  
  export enum EmployerStatus {
    ACTIVE = 'ACTIVE',
    SUSPENDED = 'SUSPENDED',
  }
  
  export interface Employer {
    id: string
    name: string
    type: EmployerType
    contactEmail: string
    status: EmployerStatus
    createdAt: string
    updatedAt: string
  }
  
  export interface CreateEmployerRequest {
    name: string
    type: EmployerType
    contactEmail: string
  }
  
  export interface UpdateEmployerRequest {
    name?: string
    contactEmail?: string
    status?: EmployerStatus
  }
  
  export interface EmployerListResponse {
    employers: Employer[]
    total: number
    page: number
    limit: number
  }
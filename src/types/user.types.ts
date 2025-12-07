/**
 * Types du domaine - Utilisateurs et Authentification
 * Ces types reflètent le modèle backend
 */

export enum UserRole {
    SALARY = 'SALARY',
    EMPLOYER_ADMIN = 'EMPLOYER_ADMIN',
    SUPER_ADMIN = 'SUPER_ADMIN',
  }
  
  export interface User {
    id: string
    role: UserRole
    email: string
    phone: string
    fullName: string
    matricule: string
    employerId: string | null
    createdAt: string
    updatedAt: string
  }
  
  export interface AuthTokens {
    accessToken: string
    refreshToken: string
  }
  
  export interface AuthResponse {
    user: User
    tokens: AuthTokens
  }
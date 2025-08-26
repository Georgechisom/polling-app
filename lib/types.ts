// User types
export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  createdAt: Date
  updatedAt: Date
}

// Poll types
export interface Poll {
  id: string
  title: string
  description?: string
  createdBy: string
  createdAt: Date
  updatedAt: Date
  expiresAt?: Date
  isActive: boolean
  allowMultipleVotes: boolean
  requireAuth: boolean
  options: PollOption[]
  votes: Vote[]
  settings: PollSettings
}

export interface PollOption {
  id: string
  pollId: string
  text: string
  order: number
  createdAt: Date
}

export interface Vote {
  id: string
  pollId: string
  optionId: string
  userId?: string
  ipAddress?: string
  userAgent?: string
  createdAt: Date
}

export interface PollSettings {
  allowAnonymousVotes: boolean
  showResults: 'always' | 'after_vote' | 'after_close'
  allowComments: boolean
  requireCaptcha: boolean
}

// Authentication types
export interface AuthUser {
  id: string
  email: string
  name: string
  avatar?: string
  provider: 'email' | 'google' | 'github'
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterCredentials {
  email: string
  password: string
  name: string
}

// API Response types
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

// Form types
export interface CreatePollForm {
  title: string
  description?: string
  options: string[]
  expiresAt?: Date
  allowMultipleVotes: boolean
  requireAuth: boolean
  settings: Partial<PollSettings>
}

export interface VoteForm {
  pollId: string
  optionIds: string[]
}

// Statistics types
export interface PollStats {
  totalVotes: number
  uniqueVoters: number
  optionStats: OptionStats[]
  votingTrend: VotingTrendData[]
}

export interface OptionStats {
  optionId: string
  optionText: string
  votes: number
  percentage: number
}

export interface VotingTrendData {
  timestamp: Date
  cumulativeVotes: number
  optionBreakdown: Record<string, number>
}

// QR Code types
export interface QRCodeData {
  pollId: string
  url: string
  size: number
  format: 'png' | 'svg'
}

// Notification types
export interface Notification {
  id: string
  userId: string
  type: 'poll_created' | 'poll_expired' | 'new_vote' | 'poll_shared'
  title: string
  message: string
  read: boolean
  createdAt: Date
  data?: Record<string, any>
}

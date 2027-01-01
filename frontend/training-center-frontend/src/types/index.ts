// Shared types for the application
// These interfaces map to the backend JPA entities and DTOs

export interface PaginatedResponse<T> {
  content: T[]
  totalElements: number
  totalPages: number
  number: number
  size: number
  first: boolean
  last: boolean
  empty: boolean
  sort?: {
    sorted: boolean
    unsorted: boolean
    ascending: boolean
  }
}

export interface Course {
  id?: number
  title: string
  description: string
  category?: string
  level?: string
  durationWeeks?: number
  durationHours?: number
  priceMad?: number
  capacity?: number
  currentEnrollment?: number
  status?: string
  trainerId?: number
  createdAt?: string
  updatedAt?: string
}

export interface Trainer {
  id?: number
  firstName: string
  lastName: string
  email?: string
  phone?: string
  specialization?: string
  bio?: string
  profilePhotoUrl?: string
  hireDate?: string
  status?: string
  workingSchedule?: string
  salaryMad?: number
  createdAt?: string
  updatedAt?: string
}

export interface Group {
  id?: number
  name: string
  description?: string
  courseId?: number
  trainerId?: number | null
  startDate?: string
  endDate?: string
  weeklySchedule?: string
  classroom?: string
  capacity?: number
  currentStudents?: number
  status?: string
  createdAt?: string
  updatedAt?: string
}

export interface Student {
  id?: number
  firstName: string
  lastName: string
  email?: string
  phone?: string
  address?: string
  city?: string
  postalCode?: string
  country?: string
  dateOfBirth?: string
  gender?: string
  profilePhotoUrl?: string
  registrationDate?: string
  status?: string
  level?: string
  emergencyContactName?: string
  emergencyContactPhone?: string
  notes?: string
  parentContactName?: string
  parentContactPhone?: string
  nationalId?: string
  createdAt?: string
  updatedAt?: string
}

export interface Lead {
  id?: number
  firstName: string
  lastName: string
  email: string
  phone?: string
  company?: string
  position?: string
  source?: string
  status?: string
  assignedTo?: number
  followUpDate?: string
  expectedConversionDate?: string
  notes?: string
  interactionHistory?: string
  convertedToStudentId?: number
  lostReason?: string
  createdAt?: string
  updatedAt?: string
}

export interface Enrollment {
  id?: number
  studentId: number
  courseId: number
  groupId?: number
  enrollmentDate?: string
  status?: string
  paidFeesMad?: number
  remainingFeesMad?: number
  installmentPlan?: string
  createdAt?: string
  updatedAt?: string
}

export interface Payment {
  id?: number
  studentId: number
  leadId?: number
  relatedEntityType?: string
  relatedEntityId?: number
  amountMad: number
  status?: string
  paymentMethod?: string
  paymentDate?: string
  dueDate?: string
  description?: string
  receiptNumber?: string
  transactionId?: string
  notes?: string
  createdAt?: string
  updatedAt?: string
}

export interface Attendance {
  id?: number
  studentId: number
  groupId?: number
  sessionDate?: string
  status?: string
  checkInTime?: string
  checkOutTime?: string
  notes?: string
  recordedBy?: number
  createdAt?: string
  updatedAt?: string
}

export interface Task {
  id?: number
  title: string
  description?: string
  assignedTo?: number
  priority?: string
  status?: string
  dueDate?: string
  completedDate?: string
  entityType?: string
  entityId?: number
  createdBy?: number
  createdAt?: string
  updatedAt?: string
}

export interface Conference {
  id?: number
  title: string
  description?: string
  meetingId: string
  bbbMeetingUrl?: string
  bbbAttendeeUrl?: string
  bbbModeratorUrl?: string
  groupId?: number | null
  trainerId?: number
  scheduledDate?: string | null
  durationMinutes?: number | null
  status?: string
  recordingId?: string | null
  recordingUrl?: string | null
  createdAt?: string
  updatedAt?: string
}

export interface Notification {
  id?: number
  userId: number
  type: string
  title: string
  message: string
  relatedEntityType?: string
  relatedEntityId?: number
  is_read?: boolean
  read?: boolean  // Alias for is_read from API response
  createdAt?: string
}

// Helper types for dropdown select options
export interface SimpleEntity {
  id: number
  name?: string
  firstName?: string
  lastName?: string
  email?: string
}

// Status badge types
export type BadgeVariant = 'default' | 'destructive' | 'outline' | 'secondary' | 'accent' | 'success'
export type PriorityLevel = 'low' | 'medium' | 'high' | 'urgent'

// Type alias for UserRole (imported from AuthContext)
export type { UserRole } from '../components/AuthContext'
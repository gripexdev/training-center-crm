// Shared types for the Moodle-style course portal (sections + content items).
// These mirror the backend Spring REST API (snake_case via Jackson).

export interface ConferenceInfo {
  id: number
  title: string
  meetingId: string
  scheduledDate: string | null
  durationMinutes: number | null
  status: string
  groupId: number | null
  bbbAttendeeUrl: string | null
  bbbModeratorUrl: string | null
  recordingId: string | null
  recordingUrl: string | null
}

export interface CourseSectionItem {
  id: number
  sectionId: number
  title: string
  description: string | null
  itemType: string
  contentUrl: string | null
  fileName: string | null
  fileSize: string | null
  conferenceId: number | null
  conference?: ConferenceInfo
  displayOrder: number
}

export interface CourseSection {
  id: number
  courseId: number
  title: string
  description: string | null
  displayOrder: number
  items: CourseSectionItem[]
}

// Roles that can create/modify course content
export const EDITOR_ROLES = ['ADMIN', 'MANAGER', 'TRAINER']
export const isEditorRole = (role: string | null | undefined): boolean =>
  !!role && EDITOR_ROLES.includes(role)

// Item type metadata for rendering icons/colors
export interface ItemTypeConfig {
  icon: string
  color: string
  label: string
}

export const ITEM_TYPES = [
  'DOCUMENT',
  'PRESENTATION',
  'IMAGE',
  'VIDEO',
  'FILE',
  'CONFERENCE',
  'LINK',
  'ANNOUNCEMENT',
] as const

export type ItemType = (typeof ITEM_TYPES)[number]

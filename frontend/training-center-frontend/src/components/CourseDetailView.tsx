import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowLeft, ChevronDown, ChevronRight, FileText, Presentation, Image, Video,
  Download, Link as LinkIcon, Megaphone, Video as VideoIcon, Loader2,
  ExternalLink, Calendar, Clock, Edit3
} from 'lucide-react'
import { Card } from './ui/card'
import { Button } from './ui/button'
import { Badge } from './ui/badge'
import { useAuth } from './AuthContext'
import { isEditorRole } from '../types/courseSection'

interface CourseSectionItem {
  id: number
  sectionId: number
  title: string
  description: string | null
  itemType: string
  contentUrl: string | null
  fileName: string | null
  fileSize: string | null
  conferenceId: number | null
  conference?: {
    id: number
    title: string
    meetingId: string
    scheduledDate: string
    durationMinutes: number
    status: string
    bbbAttendeeUrl: string | null
    bbbModeratorUrl: string | null
  }
  displayOrder: number
}

interface CourseSection {
  id: number
  courseId: number
  title: string
  description: string | null
  displayOrder: number
  items: CourseSectionItem[]
}

interface CourseDetailViewProps {
  courseId: number
  courseTitle: string
  onBack: () => void
  isEditor?: boolean
  onEdit?: () => void
}

const itemTypeConfig: Record<string, { icon: React.ElementType; color: string; label: string }> = {
  DOCUMENT: { icon: FileText, color: 'text-blue-600 bg-blue-50', label: 'Document' },
  PRESENTATION: { icon: Presentation, color: 'text-orange-600 bg-orange-50', label: 'Presentation' },
  IMAGE: { icon: Image, color: 'text-purple-600 bg-purple-50', label: 'Image' },
  VIDEO: { icon: Video, color: 'text-red-600 bg-red-50', label: 'Video' },
  FILE: { icon: Download, color: 'text-gray-600 bg-gray-50', label: 'File' },
  CONFERENCE: { icon: VideoIcon, color: 'text-emerald-600 bg-emerald-50', label: 'Live Conference' },
  LINK: { icon: LinkIcon, color: 'text-cyan-600 bg-cyan-50', label: 'Link' },
  ANNOUNCEMENT: { icon: Megaphone, color: 'text-amber-600 bg-amber-50', label: 'Announcement' },
}

export const CourseDetailView: React.FC<CourseDetailViewProps> = ({ courseId, courseTitle, onBack, isEditor, onEdit }) => {
  const [activeTab, setActiveTab] = React.useState<'course' | 'notes' | 'competences'>('course')
  const { token, userRole } = useAuth()
  const trainerRole = isEditorRole(userRole)
  const [sections, setSections] = useState<CourseSection[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [expandedSections, setExpandedSections] = useState<Set<number>>(new Set())
  const [previewImage, setPreviewImage] = useState<string | null>(null)

  useEffect(() => {
    const fetchSections = async () => {
      if (!token) return
      setLoading(true)
      try {
        const res = await fetch(`/api/course-sections/course/${courseId}`, {
          headers: { 'Authorization': `Bearer ${token}` }
        })
        if (!res.ok) throw new Error('Failed to load course content')
        const data: CourseSection[] = await res.json()
        setSections(data)
        // Expand first section by default
        if (data.length > 0) {
          setExpandedSections(new Set([data[0].id]))
        }
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to load')
      } finally {
        setLoading(false)
      }
    }
    fetchSections()
  }, [courseId, token])

  const toggleSection = (sectionId: number) => {
    setExpandedSections(prev => {
      const next = new Set(prev)
      if (next.has(sectionId)) next.delete(sectionId)
      else next.add(sectionId)
      return next
    })
  }

  const joinConference = async (conferenceId: number) => {
    if (!token) return
    try {
      // Trainers join as moderator to have management capabilities,
      // students join as attendee
      const role = trainerRole ? 'moderator' : 'attendee'
      const res = await fetch(`/api/conferences/${conferenceId}/join-url?role=${role}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      })
      if (res.ok) {
        const data = await res.json()
        window.open(data.joinUrl, '_blank')
      }
    } catch (e) {
      console.error('Failed to join conference:', e)
    }
  }

  const renderContentItem = (item: CourseSectionItem) => {
    const config = itemTypeConfig[item.itemType] || itemTypeConfig.FILE
    const Icon = config.icon

    if (item.itemType === 'ANNOUNCEMENT') {
      return (
        <div className="p-4 rounded-xl bg-amber-50 border border-amber-200">
          <div className="flex items-start gap-3">
            <Megaphone className="w-5 h-5 text-amber-600 mt-0.5 shrink-0" />
            <div>
              <h4 className="font-medium text-[#111111] text-sm">{item.title}</h4>
              {item.description && <p className="text-sm text-[#555555] mt-1">{item.description}</p>}
            </div>
          </div>
        </div>
      )
    }

    if (item.itemType === 'CONFERENCE' && item.conference) {
      const conf = item.conference
      const isLive = conf.status === 'RUNNING' || conf.status === 'LIVE'
      const isScheduled = conf.status === 'SCHEDULED'
      return (
        <div className="p-4 rounded-xl border border-[#EAEAEA] bg-white">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className={`p-2 rounded-lg ${isLive ? 'bg-emerald-50' : 'bg-gray-50'}`}>
                <VideoIcon className={`w-5 h-5 ${isLive ? 'text-emerald-600' : 'text-gray-500'}`} />
              </div>
              <div>
                <h4 className="font-medium text-[#111111] text-sm">{conf.title}</h4>
                <div className="flex items-center gap-3 mt-1 text-xs text-[#858585]">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {new Date(conf.scheduledDate).toLocaleDateString()}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {conf.durationMinutes} min
                  </span>
                </div>
                {item.description && <p className="text-xs text-[#858585] mt-1">{item.description}</p>}
              </div>
            </div>
            <Badge className={isLive ? 'bg-emerald-100 text-emerald-700' : isScheduled ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'}>
              {isLive ? 'LIVE NOW' : conf.status}
            </Badge>
          </div>
          {(isLive || isScheduled) && (
            <Button
              onClick={() => joinConference(conf.id)}
              className="mt-3 w-full gap-2"
              variant={isLive ? 'default' : 'outline'}
            >
              <VideoIcon className="w-4 h-4" />
              {isLive ? 'Join Live Session' : 'Join When Live'}
            </Button>
          )}
        </div>
      )
    }

    if (item.itemType === 'IMAGE' && item.contentUrl) {
      return (
        <div className="p-4 rounded-xl border border-[#EAEAEA] bg-white">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-purple-50">
              <Image className="w-5 h-5 text-purple-600" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-medium text-[#111111] text-sm">{item.title}</h4>
              {item.description && <p className="text-xs text-[#858585] mt-0.5">{item.description}</p>}
              <img
                src={item.contentUrl}
                alt={item.title}
                className="mt-3 rounded-lg max-h-48 object-cover cursor-pointer hover:opacity-90 transition-opacity"
                onClick={() => setPreviewImage(item.contentUrl)}
              />
            </div>
          </div>
        </div>
      )
    }

    if (item.itemType === 'VIDEO' && item.contentUrl) {
      const isYouTube = item.contentUrl.includes('youtube.com') || item.contentUrl.includes('youtu.be')
      const isVimeo = item.contentUrl.includes('vimeo.com')
      let embedUrl = item.contentUrl
      if (isYouTube) {
        const videoId = item.contentUrl.includes('youtu.be')
          ? item.contentUrl.split('/').pop()?.split('?')[0]
          : new URLSearchParams(new URL(item.contentUrl).search).get('v')
        embedUrl = `https://www.youtube.com/embed/${videoId}`
      } else if (isVimeo) {
        const videoId = item.contentUrl.split('/').pop()
        embedUrl = `https://player.vimeo.com/video/${videoId}`
      }

      return (
        <div className="p-4 rounded-xl border border-[#EAEAEA] bg-white">
          <div className="flex items-start gap-3 mb-3">
            <div className="p-2 rounded-lg bg-red-50">
              <Video className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <h4 className="font-medium text-[#111111] text-sm">{item.title}</h4>
              {item.description && <p className="text-xs text-[#858585] mt-0.5">{item.description}</p>}
            </div>
          </div>
          {(isYouTube || isVimeo) ? (
            <div className="aspect-video rounded-lg overflow-hidden bg-black">
              <iframe
                src={embedUrl}
                title={item.title}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : (
            <a
              href={item.contentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-blue-600 hover:underline"
            >
              <ExternalLink className="w-4 h-4" /> Open Video
            </a>
          )}
        </div>
      )
    }

    // Default: document, presentation, file, link
    return (
      <div className="p-4 rounded-xl border border-[#EAEAEA] bg-white hover:bg-[#FAFAF8] transition-colors">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg ${config.color.split(' ')[1]}`}>
            <Icon className={`w-5 h-5 ${config.color.split(' ')[0]}`} />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="font-medium text-[#111111] text-sm">{item.title}</h4>
            {item.description && <p className="text-xs text-[#858585] mt-0.5">{item.description}</p>}
            {item.fileName && (
              <p className="text-xs text-[#858585] mt-1">
                {item.fileName} {item.fileSize && `• ${item.fileSize}`}
              </p>
            )}
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {item.itemType === 'LINK' && item.contentUrl ? (
              <a
                href={item.contentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg hover:bg-[#EAEAEA] transition-colors"
              >
                <ExternalLink className="w-4 h-4 text-[#858585]" />
              </a>
            ) : item.contentUrl ? (
              <a
                href={item.contentUrl}
                target="_blank"
                rel="noopener noreferrer"
                download={item.fileName || undefined}
                className="p-2 rounded-lg hover:bg-[#EAEAEA] transition-colors"
              >
                <Download className="w-4 h-4 text-[#858585]" />
              </a>
            ) : null}
            <Badge className="text-xs border border-[#EAEAEA] bg-white text-[#858585]">
              {config.label}
            </Badge>
          </div>
        </div>
        {/* PDF inline preview */}
        {item.itemType === 'DOCUMENT' && item.contentUrl && item.contentUrl.toLowerCase().endsWith('.pdf') && (
          <div className="mt-3 rounded-lg overflow-hidden border border-[#EAEAEA]">
            <iframe
              src={item.contentUrl}
              title={item.title}
              className="w-full h-64"
            />
          </div>
        )}
      </div>
    )
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <Loader2 className="w-6 h-6 animate-spin text-[#858585]" />
        <span className="ml-2 text-sm text-[#858585]">Loading course content...</span>
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-16">
        <p className="text-red-600 text-sm">{error}</p>
        <Button variant="outline" onClick={onBack} className="mt-4">Go Back</Button>
      </div>
    )
  }

  const expandAll = () => setExpandedSections(new Set(sections.map(s => s.id)))
  const collapseAll = () => setExpandedSections(new Set())

  return (
    <div className="space-y-6">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-sm text-[#858585]">
        <button onClick={onBack} className="hover:text-[#111111] transition-colors">Dashboard</button>
        <ChevronRight className="w-3.5 h-3.5" />
        <button onClick={onBack} className="hover:text-[#111111] transition-colors">My Courses</button>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[#111111] font-medium truncate">{courseTitle}</span>
      </nav>

      {/* Header */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={onBack} className="gap-1">
            <ArrowLeft className="w-4 h-4" /> Back
          </Button>
          <div>
            <h2 className="text-xl font-bold text-[#111111]">{courseTitle}</h2>
            <p className="text-sm text-[#858585]">{sections.length} sections</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {isEditor && onEdit && (
            <Button onClick={onEdit} className="gap-2">
              <Edit3 className="w-4 h-4" /> Edit Content
            </Button>
          )}
          <Button variant="ghost" size="sm" onClick={expandAll}>Expand all</Button>
          <Button variant="ghost" size="sm" onClick={collapseAll}>Collapse all</Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 border-b border-[#EAEAEA]">
        {(['course', 'notes', 'competences'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors capitalize ${
              activeTab === tab
                ? 'border-[#A4E45B] text-[#111111]'
                : 'border-transparent text-[#858585] hover:text-[#111111]'
            }`}
          >
            {tab === 'course' ? 'Course' : tab === 'notes' ? 'Notes' : 'Competences'}
          </button>
        ))}
      </div>

      {activeTab !== 'course' && (
        <Card className="p-8 text-center">
          <p className="text-[#858585] text-sm">
            {activeTab === 'notes' ? 'Your grades and notes will appear here.' : 'Skills and competences will appear here.'}
          </p>
        </Card>
      )}

      {activeTab === 'course' && (
        <>
      {/* Sections */}
      {sections.length === 0 ? (
        <div className="text-center py-16">
          <FileText className="w-12 h-12 text-[#EAEAEA] mx-auto mb-4" />
          <p className="text-[#858585]">No content available yet</p>
        </div>
      ) : (
        <div className="space-y-4">
          {sections.map((section, sIdx) => {
            const isExpanded = expandedSections.has(section.id)
            return (
              <motion.div
                key={section.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: sIdx * 0.05 }}
              >
                <Card className="overflow-hidden">
                  <button
                    onClick={() => toggleSection(section.id)}
                    className="w-full flex items-center justify-between p-5 hover:bg-[#FAFAF8] transition-colors text-left"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#111111] text-[#A4E45B] flex items-center justify-center text-sm font-bold">
                        {sIdx + 1}
                      </div>
                      <div>
                        <h3 className="font-semibold text-[#111111]">{section.title}</h3>
                        {section.description && (
                          <p className="text-xs text-[#858585] mt-0.5">{section.description}</p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge className="text-xs border border-[#EAEAEA] bg-white text-[#858585]">
                        {section.items?.length || 0} items
                      </Badge>
                      {isExpanded ? (
                        <ChevronDown className="w-5 h-5 text-[#858585]" />
                      ) : (
                        <ChevronRight className="w-5 h-5 text-[#858585]" />
                      )}
                    </div>
                  </button>
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 space-y-3 border-t border-[#EAEAEA] pt-4">
                          {(section.items || []).length === 0 ? (
                            <p className="text-sm text-[#858585] text-center py-4">No content in this section yet</p>
                          ) : (
                            (section.items || []).map(item => (
                              <motion.div
                                key={item.id}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.2 }}
                              >
                                {renderContentItem(item)}
                              </motion.div>
                            ))
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Card>
              </motion.div>
            )
          })}
        </div>
      )}
        </>
      )}

      {/* Image Preview Modal */}
      {previewImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
          onClick={() => setPreviewImage(null)}
        >
          <img src={previewImage} alt="Preview" className="max-w-[90vw] max-h-[90vh] rounded-lg" />
        </div>
      )}
    </div>
  )
}

export default CourseDetailView
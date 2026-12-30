import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Plus, Trash2, Edit3, ChevronDown, ChevronRight, ChevronLeft, FileText, Presentation,
  Image, Video, Download, Link as LinkIcon, Megaphone, Video as VideoIcon,
  Upload, X, Save, Loader2, AlertCircle
} from 'lucide-react'
import { Card } from './ui/card'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Badge } from './ui/badge'
import { Dialog, DialogFooter } from './ui/dialog'
import { useAuth } from './AuthContext'
import type { CourseSection, CourseSectionItem, ItemType } from '../types/courseSection'

const ITEM_TYPE_META: Record<string, { icon: React.ElementType; color: string; label: string }> = {
  DOCUMENT: { icon: FileText, color: 'text-blue-600 bg-blue-50', label: 'Document' },
  PRESENTATION: { icon: Presentation, color: 'text-orange-600 bg-orange-50', label: 'Presentation' },
  IMAGE: { icon: Image, color: 'text-purple-600 bg-purple-50', label: 'Image' },
  VIDEO: { icon: Video, color: 'text-red-600 bg-red-50', label: 'Video' },
  FILE: { icon: Download, color: 'text-gray-600 bg-gray-50', label: 'File' },
  CONFERENCE: { icon: VideoIcon, color: 'text-emerald-600 bg-emerald-50', label: 'Live Conference' },
  LINK: { icon: LinkIcon, color: 'text-cyan-600 bg-cyan-50', label: 'Link' },
  ANNOUNCEMENT: { icon: Megaphone, color: 'text-amber-600 bg-amber-50', label: 'Announcement' },
}

interface ManagerProps {
  courseId: number
  courseTitle: string
  onBack: () => void
}

export const CourseSectionManager: React.FC<ManagerProps> = ({ courseId, courseTitle, onBack }) => {
  const { token } = useAuth()
  const [sections, setSections] = useState<CourseSection[]>([])
  const [loading, setLoading] = useState(true)
  const [expanded, setExpanded] = useState<Set<number>>(new Set())
  const [editingSection, setEditingSection] = useState<number | null>(null)
  const [sectionTitle, setSectionTitle] = useState('')
  const [sectionDesc, setSectionDesc] = useState('')
  const [showAddSection, setShowAddSection] = useState(false)
  const [newSectionTitle, setNewSectionTitle] = useState('')
  const [newSectionDesc, setNewSectionDesc] = useState('')

  // Item editor state
  const [editingItem, setEditingItem] = useState<{ sectionId: number; item: CourseSectionItem | null } | null>(null)
  const [itemForm, setItemForm] = useState({
    title: '', description: '', itemType: 'DOCUMENT' as ItemType,
    contentUrl: '', fileName: '', fileSize: '', conferenceId: null as number | null,
  })
  const [uploading, setUploading] = useState(false)
  const [uploadError, setUploadError] = useState('')
  const [conferences, setConferences] = useState<any[]>([])
  const [creatingConference, setCreatingConference] = useState(false)
  const [newConfTitle, setNewConfTitle] = useState('')
  const [newConfMeetingId, setNewConfMeetingId] = useState('')
  const [newConfStatus, setNewConfStatus] = useState('SCHEDULED')
  const [creatingConfLoading, setCreatingConfLoading] = useState(false)

  const authHeaders = (token ? { 'Authorization': `Bearer ${token}` } : {}) as Record<string, string>

  const fetchSections = async () => {
    if (!token) return
    setLoading(true)
    try {
      const res = await fetch(`/api/course-sections/course/${courseId}`, { headers: authHeaders })
      if (res.ok) {
        const data: CourseSection[] = await res.json()
        setSections(data)
        if (data.length > 0 && expanded.size === 0) {
          setExpanded(new Set([data[0].id]))
        }
      }
    } finally {
      setLoading(false)
    }
  }

  const fetchConferences = async () => {
    if (!token) return
    try {
      const res = await fetch('/api/conferences', { headers: authHeaders })
      if (res.ok) setConferences(await res.json())
    } catch { /* ignore */ }
  }

  const handleCreateConference = async () => {
    if (!newConfTitle.trim() || !token) return
    setCreatingConfLoading(true)
    try {
      const payload: any = {
        title: newConfTitle.trim(),
        meetingId: newConfMeetingId.trim() || `conf-${Date.now()}`,
        status: newConfStatus,
      }
      const res = await fetch('/api/conferences', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...authHeaders },
        body: JSON.stringify(payload),
      })
      if (res.ok) {
        const created = await res.json()
        await fetchConferences()
        setItemForm(prev => ({ ...prev, conferenceId: created.id }))
        setCreatingConference(false)
        setNewConfTitle('')
        setNewConfMeetingId('')
      }
    } catch (e) { console.error(e) } finally {
      setCreatingConfLoading(false)
    }
  }

  useEffect(() => {
    fetchSections()
    fetchConferences()
  }, [courseId, token])

  const toggle = (id: number) => {
    setExpanded(prev => {
      const n = new Set(prev)
      if (n.has(id)) n.delete(id); else n.add(id)
      return n
    })
  }

  // ---- Section CRUD ----
  const addSection = async () => {
    if (!newSectionTitle.trim()) return
    try {
      const res = await fetch('/api/course-sections', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...authHeaders },
        body: JSON.stringify({
          courseId,
          title: newSectionTitle,
          description: newSectionDesc || null,
          displayOrder: sections.length,
        }),
      })
      if (res.ok) {
        setNewSectionTitle('')
        setNewSectionDesc('')
        setShowAddSection(false)
        fetchSections()
      }
    } catch (e) { console.error(e) }
  }

  const startEditSection = (s: CourseSection) => {
    setEditingSection(s.id)
    setSectionTitle(s.title)
    setSectionDesc(s.description || '')
  }

  const saveSection = async (id: number) => {
    try {
      await fetch(`/api/course-sections/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', ...authHeaders },
        body: JSON.stringify({ title: sectionTitle, description: sectionDesc || null }),
      })
      setEditingSection(null)
      fetchSections()
    } catch (e) { console.error(e) }
  }

  const deleteSection = async (id: number) => {
    if (!confirm('Delete this section and all its content?')) return
    try {
      await fetch(`/api/course-sections/${id}`, { method: 'DELETE', headers: authHeaders })
      fetchSections()
    } catch (e) { console.error(e) }
  }

  // ---- Item CRUD ----
  const openItemEditor = (sectionId: number, item: CourseSectionItem | null) => {
    setEditingItem({ sectionId, item })
    setUploadError('')
    if (item) {
      setItemForm({
        title: item.title,
        description: item.description || '',
        itemType: item.itemType as ItemType,
        contentUrl: item.contentUrl || '',
        fileName: item.fileName || '',
        fileSize: item.fileSize || '',
        conferenceId: item.conferenceId,
      })
    } else {
      setItemForm({ title: '', description: '', itemType: 'DOCUMENT', contentUrl: '', fileName: '', fileSize: '', conferenceId: null })
    }
  }

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file || !token) return
    setUploading(true)
    setUploadError('')
    try {
      const formData = new FormData()
      formData.append('file', file)
      const res = await fetch('/api/course-sections/upload', {
        method: 'POST',
        headers: authHeaders,
        body: formData,
      })
      if (res.ok) {
        const data = await res.json()
        setItemForm(prev => ({ ...prev, contentUrl: data.url, fileName: data.fileName, fileSize: data.fileSize }))
      } else {
        const data = await res.json().catch(() => null)
        setUploadError(data?.error || `Upload failed (HTTP ${res.status})`)
      }
    } catch (err) {
      console.error(err)
      setUploadError('Network error: the file could not be uploaded. Please check your connection and try again.')
    } finally {
      setUploading(false)
      e.target.value = '' // allow selecting the same file again
    }
  }

  const saveItem = async () => {
    if (!editingItem || !itemForm.title.trim()) return
    const { sectionId, item } = editingItem
    const payload: any = {
      title: itemForm.title,
      description: itemForm.description || null,
      itemType: itemForm.itemType,
      contentUrl: itemForm.contentUrl || null,
      fileName: itemForm.fileName || null,
      fileSize: itemForm.fileSize || null,
      conferenceId: itemForm.conferenceId,
      displayOrder: item?.displayOrder ?? 0,
    }
    try {
      const url = item
        ? `/api/course-sections/items/${item.id}`
        : `/api/course-sections/${sectionId}/items`
      const method = item ? 'PUT' : 'POST'
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json', ...authHeaders },
        body: JSON.stringify(payload),
      })
      if (res.ok) {
        setEditingItem(null)
        fetchSections()
      }
    } catch (e) { console.error(e) }
  }

  const deleteItem = async (itemId: number) => {
    if (!confirm('Delete this content item?')) return
    try {
      await fetch(`/api/course-sections/items/${itemId}`, { method: 'DELETE', headers: authHeaders })
      fetchSections()
    } catch (e) { console.error(e) }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <Loader2 className="w-6 h-6 animate-spin text-[#858585]" />
        <span className="ml-2 text-sm text-[#858585]">Loading editor...</span>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={onBack} className="gap-1">
            <ChevronLeft className="w-4 h-4" /> Back
          </Button>
          <div>
            <h2 className="text-xl font-bold text-[#111111]">Edit Course Content</h2>
            <p className="text-sm text-[#858585]">{courseTitle} · {sections.length} sections</p>
          </div>
        </div>
        <Button onClick={() => setShowAddSection(true)} className="gap-2">
          <Plus className="w-4 h-4" /> Add Section
        </Button>
      </div>

      {/* Add Section Dialog */}
      {showAddSection && (
        <Card className="p-5 border-2 border-dashed border-[#A4E45B] bg-[#A4E45B]/5">
          <h3 className="font-semibold text-[#111111] mb-3">New Section</h3>
          <div className="space-y-3">
            <Input placeholder="Section title (e.g. Introduction)" value={newSectionTitle} onChange={e => setNewSectionTitle(e.target.value)} />
            <Input placeholder="Description (optional)" value={newSectionDesc} onChange={e => setNewSectionDesc(e.target.value)} />
            <div className="flex gap-2 justify-end">
              <Button variant="ghost" size="sm" onClick={() => setShowAddSection(false)}>Cancel</Button>
              <Button size="sm" onClick={addSection}>Create Section</Button>
            </div>
          </div>
        </Card>
      )}

      {/* Sections */}
      {sections.length === 0 && !showAddSection && (
        <div className="text-center py-16">
          <FileText className="w-12 h-12 text-[#EAEAEA] mx-auto mb-4" />
          <p className="text-[#858585] mb-4">No sections yet. Add your first section to start building course content.</p>
          <Button onClick={() => setShowAddSection(true)} className="gap-2">
            <Plus className="w-4 h-4" /> Add First Section
          </Button>
        </div>
      )}

      <div className="space-y-4">
        {sections.map((section, sIdx) => {
          const isExpanded = expanded.has(section.id)
          const isEditing = editingSection === section.id
          return (
            <motion.div key={section.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, delay: sIdx * 0.04 }}>
              <Card className="overflow-hidden">
                {/* Section Header */}
                <div className="flex items-center gap-3 p-5 hover:bg-[#FAFAF8] transition-colors">
                  <button onClick={() => toggle(section.id)} className="p-1 rounded hover:bg-[#EAEAEA]">
                    {isExpanded ? <ChevronDown className="w-5 h-5 text-[#858585]" /> : <ChevronRight className="w-5 h-5 text-[#858585]" />}
                  </button>
                  <div className="w-8 h-8 rounded-lg bg-[#111111] text-[#A4E45B] flex items-center justify-center text-sm font-bold shrink-0">
                    {sIdx + 1}
                  </div>

                  {isEditing ? (
                    <div className="flex-1 space-y-2">
                      <Input value={sectionTitle} onChange={e => setSectionTitle(e.target.value)} placeholder="Section title" />
                      <Input value={sectionDesc} onChange={e => setSectionDesc(e.target.value)} placeholder="Description (optional)" />
                      <div className="flex gap-2">
                        <Button size="sm" onClick={() => saveSection(section.id)} className="gap-1">
                          <Save className="w-3.5 h-3.5" /> Save
                        </Button>
                        <Button size="sm" variant="ghost" onClick={() => setEditingSection(null)}>Cancel</Button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-[#111111]">{section.title}</h3>
                      {section.description && <p className="text-xs text-[#858585] mt-0.5">{section.description}</p>}
                    </div>
                  )}

                  {!isEditing && (
                    <div className="flex items-center gap-2 shrink-0">
                      <Badge className="text-xs border border-[#EAEAEA] bg-white text-[#858585]">
                        {section.items?.length || 0} items
                      </Badge>
                      <button onClick={() => startEditSection(section)} className="p-2 rounded-lg hover:bg-[#EAEAEA] transition-colors" title="Edit section">
                        <Edit3 className="w-4 h-4 text-[#858585]" />
                      </button>
                      <button onClick={() => deleteSection(section.id)} className="p-2 rounded-lg hover:bg-red-50 transition-colors" title="Delete section">
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Section Content */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden">
                      <div className="px-5 pb-5 space-y-3 border-t border-[#EAEAEA] pt-4">
                        {(section.items || []).map(item => {
                          const meta = ITEM_TYPE_META[item.itemType] || ITEM_TYPE_META.FILE
                          const Icon = meta.icon
                          return (
                            <div key={item.id} className="flex items-center gap-3 p-3 rounded-xl border border-[#EAEAEA] bg-white hover:bg-[#FAFAF8] transition-colors group">
                              <div className={`p-2 rounded-lg ${meta.color.split(' ')[1]}`}>
                                <Icon className={`w-4 h-4 ${meta.color.split(' ')[0]}`} />
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-[#111111] truncate">{item.title}</p>
                                {item.description && <p className="text-xs text-[#858585] truncate">{item.description}</p>}
                                {item.fileName && <p className="text-xs text-[#858585]">{item.fileName} {item.fileSize && `• ${item.fileSize}`}</p>}
                              </div>
                              <Badge className="text-xs border border-[#EAEAEA] bg-white text-[#858585] shrink-0">{meta.label}</Badge>
                              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button onClick={() => openItemEditor(section.id, item)} className="p-1.5 rounded hover:bg-[#EAEAEA]" title="Edit">
                                  <Edit3 className="w-3.5 h-3.5 text-[#858585]" />
                                </button>
                                <button onClick={() => deleteItem(item.id)} className="p-1.5 rounded hover:bg-red-50" title="Delete">
                                  <Trash2 className="w-3.5 h-3.5 text-red-500" />
                                </button>
                              </div>
                            </div>
                          )
                        })}

                        {/* Add content button */}
                        <button
                          onClick={() => openItemEditor(section.id, null)}
                          className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-dashed border-[#EAEAEA] text-sm text-[#858585] hover:border-[#A4E45B] hover:text-[#111111] transition-colors"
                        >
                          <Plus className="w-4 h-4" /> Add content to this section
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Card>
            </motion.div>
          )
        })}
      </div>

      {/* Item Editor Dialog */}
      {editingItem && (
        <Dialog open={true} onOpenChange={() => setEditingItem(null)} title={editingItem.item ? 'Edit Content Item' : 'Add Content Item'}>
          <Card className="p-6">
            <div className="space-y-4 max-h-[70vh] overflow-y-auto">
              <div>
                <label className="text-sm font-medium text-[#111111] mb-2 block">Content Type</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {Object.entries(ITEM_TYPE_META).map(([k, m]) => {
                    const Icon = m.icon
                    const isSelected = itemForm.itemType === k
                    const [textColor, bgColor] = m.color.split(' ')
                    return (
                      <button
                        key={k}
                        type="button"
                        onClick={() => setItemForm(prev => ({ ...prev, itemType: k as ItemType }))}
                        className={`relative flex flex-col items-center gap-1 p-2.5 rounded-lg border-2 transition-all duration-200 ${
                          isSelected
                            ? `border-current ${textColor} ${bgColor} shadow-md`
                            : 'border-[#EAEAEA] hover:border-[#A4E45B] hover:bg-[#FAFAF8] text-[#858585]'
                        }`}
                        title={m.label}
                      >
                        <div className={`p-1.5 rounded-lg ${isSelected ? 'bg-white/30' : ''}`}>
                          <Icon className={`w-4 h-4 ${isSelected ? textColor : 'text-[#858585]'} transition-colors`} />
                        </div>
                        <span className="text-xs font-medium truncate max-w-[60px] text-center">{m.label}</span>
                        {isSelected && (
                          <div className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-current text-white flex items-center justify-center">
                            <svg className="w-2 h-2" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg></div>
                          )}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-[#111111] mb-1.5 block">Title *</label>
                <Input value={itemForm.title} onChange={e => setItemForm(prev => ({ ...prev, title: e.target.value }))} placeholder="e.g. Chapter 1 Notes" />
              </div>

              <div>
                <label className="text-sm font-medium text-[#111111] mb-1.5 block">Description</label>
                <Input value={itemForm.description} onChange={e => setItemForm(prev => ({ ...prev, description: e.target.value }))} placeholder="Optional description" />
              </div>

              {/* Conference picker - icon buttons */}
              {itemForm.itemType === 'CONFERENCE' && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 mb-2">
                    <label className="text-sm font-medium text-[#111111]">Select Conference</label>
                    <Button size="sm" onClick={() => setCreatingConference(true)} disabled={creatingConfLoading} className="gap-1.5">
                      <Plus className="w-3 h-3" /> New Conference
                    </Button>
                  </div>
                  <div className="grid grid-cols-1 gap-2">
                    {conferences.length > 0 ? (
                      conferences.map(c => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => setItemForm(prev => ({ ...prev, conferenceId: c.id }))}
                          className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${
                            itemForm.conferenceId === c.id
                              ? 'border-[#A4E45B] bg-[#FAFAF8]'
                              : 'border-[#EAEAEA] hover:border-[#A4E45B]'
                          }`}
                        >
                          <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center">
                            <VideoIcon className="w-4 h-4 text-emerald-600" />
                          </div>
                          <div className="flex-1 text-left">
                            <p className="text-sm font-medium text-[#111111] truncate">{c.title}</p>
                            {c.status && <p className="text-xs text-[#858585] capitalize">{c.status.toLowerCase()}</p>}
                          </div>
                          {itemForm.conferenceId === c.id && (
                            <svg className="w-4 h-4 text-[#A4E45B] mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                            </svg>
                          )}
                        </button>
                      ))
                    ) : (
                      <div className="p-3 rounded-xl border border-[#EAEAEA] bg-[#FAFAF8] text-center">
                        <p className="text-sm text-[#858585]">No conferences available</p>
                      </div>
                    )}
                  </div>
                  <p className="text-xs text-[#858585]">
                    Don't see your conference? Create one below or in the Conferences tab first.
                  </p>
                </div>
              )}

              {/* Create new live conference inline */}
              {itemForm.itemType === 'CONFERENCE' && creatingConference && (
                <div className="mt-3 p-3 rounded-xl border border-[#EAEAEA] bg-[#FAFAF8] space-y-3">
                  <h4 className="text-sm font-semibold text-[#111111]">Create Live Conference</h4>
                  <div className="space-y-2">
                    <div>
                      <label className="text-xs font-medium text-[#858585] mb-1 block">Conference Title</label>
                      <Input value={newConfTitle} onChange={e => setNewConfTitle(e.target.value)} placeholder="Weekly Live Session" />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-[#858585] mb-1 block">Meeting ID (optional)</label>
                      <Input value={newConfMeetingId} onChange={e => setNewConfMeetingId(e.target.value)} placeholder="weekly-session-101" />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-[#858585] mb-1 block">Status</label>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setNewConfStatus('SCHEDULED')}
                          className={`p-2.5 rounded-xl border text-sm font-medium transition-all ${
                            newConfStatus === 'SCHEDULED'
                              ? 'border-[#A4E45B] bg-[#FAFAF8] text-[#111111]'
                              : 'border-[#EAEAEA] text-[#858585] hover:border-[#A4E45B]'
                          }`}
                        >
                          Scheduled
                        </button>
                        <button
                          type="button"
                          onClick={() => setNewConfStatus('RUNNING')}
                          className={`p-2.5 rounded-xl border text-sm font-medium transition-all ${
                            newConfStatus === 'RUNNING'
                              ? 'border-[#A4E45B] bg-[#FAFAF8] text-[#111111]'
                              : 'border-[#EAEAEA] text-[#858585] hover:border-[#A4E45B]'
                          }`}
                        >
                          Running
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2 justify-end pt-2">
                    <Button size="sm" variant="ghost" onClick={() => setCreatingConference(false)}>Cancel</Button>
                    <Button size="sm" onClick={handleCreateConference} disabled={creatingConfLoading || !newConfTitle.trim()}>
                      {creatingConfLoading ? 'Creating...' : 'Create Conference'}
                    </Button>
                  </div>
                </div>
              )}

              {/* URL field for LINK / VIDEO */}
              {(itemForm.itemType === 'LINK' || itemForm.itemType === 'VIDEO') && (
                <div>
                  <label className="text-sm font-medium text-[#111111] mb-1.5 block">
                    {itemForm.itemType === 'VIDEO' ? 'Video URL (YouTube/Vimeo or direct link)' : 'Link URL'}
                  </label>
                  <Input value={itemForm.contentUrl} onChange={e => setItemForm(prev => ({ ...prev, contentUrl: e.target.value }))} placeholder="https://..." />
                </div>
              )}

              {/* File upload for DOCUMENT / PRESENTATION / IMAGE / FILE */}
              {['DOCUMENT', 'PRESENTATION', 'IMAGE', 'FILE'].includes(itemForm.itemType) && (
                <div>
                  <label className="text-sm font-medium text-[#111111] mb-1.5 block">Upload File</label>
                  {itemForm.contentUrl ? (
                    <div className="flex items-center gap-3 p-3 rounded-xl border border-[#EAEAEA] bg-[#FAFAF8]">
                      <FileText className="w-5 h-5 text-[#858585]" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-[#111111] truncate">{itemForm.fileName || 'Uploaded file'}</p>
                        {itemForm.fileSize && <p className="text-xs text-[#858585]">{itemForm.fileSize}</p>}
                      </div>
                      <button onClick={() => setItemForm(prev => ({ ...prev, contentUrl: '', fileName: '', fileSize: '' }))} className="p-1.5 rounded hover:bg-[#EAEAEA]">
                        <X className="w-4 h-4 text-[#858585]" />
                      </button>
                    </div>
                  ) : (
                    <label className="flex flex-col items-center justify-center gap-2 py-6 rounded-xl border-2 border-dashed border-[#EAEAEA] cursor-pointer hover:border-[#A4E45B] transition-colors">
                      {uploading ? (
                        <>
                          <Loader2 className="w-6 h-6 animate-spin text-[#858585]" />
                          <span className="text-sm text-[#858585]">Uploading...</span>
                        </>
                      ) : (
                        <>
                          <Upload className="w-6 h-6 text-[#858585]" />
                          <span className="text-sm text-[#858585]">Click to upload a file</span>
                          <span className="text-xs text-[#858585]">PDF, images, presentations, etc.</span>
                        </>
                      )}
                      <input
                        type="file"
                        className="hidden"
                        accept="image/png,image/jpeg,image/gif,image/webp,application/pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.mp4,.webm,.zip"
                        onChange={handleFileUpload}
                        disabled={uploading}
                      />
                    </label>
                  )}
                  {uploadError && (
                    <p role="alert" className="mt-2 flex items-start gap-1.5 text-xs text-red-600">
                      <AlertCircle className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                      <span>{uploadError}</span>
                    </p>
                  )}
                </div>
              )}

              {/* Announcement: no file needed, just title/description */}
              {itemForm.itemType === 'ANNOUNCEMENT' && (
                <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-800">
                  Announcements appear as highlighted cards to students. Use the title and description above.
                </div>
              )}

              <DialogFooter>
                <Button variant="ghost" onClick={() => setEditingItem(null)}>Cancel</Button>
                <Button onClick={saveItem} disabled={!itemForm.title.trim() || (['DOCUMENT','PRESENTATION','IMAGE','FILE'].includes(itemForm.itemType) && !itemForm.contentUrl)}>
                  {editingItem.item ? 'Save Changes' : 'Add Content'}
                </Button>
              </DialogFooter>
            </div>
          </Card>
        </Dialog>
      )}
    </div>
  )
}

export default CourseSectionManager
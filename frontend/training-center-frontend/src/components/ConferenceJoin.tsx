import React, { useState, useEffect } from 'react'
import { Button } from './ui/button'
import { Dialog, DialogFooter } from './ui/dialog'
import { Card } from './ui/card'
import type { Conference, UserRole } from '../types'

interface ConferenceJoinProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  conference: Conference
  userRole: UserRole
}

export const ConferenceJoin: React.FC<ConferenceJoinProps> = ({ open, onOpenChange, conference, userRole }) => {
  const [joinUrl, setJoinUrl] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [username, setUsername] = useState('')

  const isTrainer = userRole === 'ADMIN' || userRole === 'MANAGER' || userRole === 'TRAINER'

  useEffect(() => {
    setUsername('')
    setJoinUrl(null)
    setError(null)
  }, [conference, open])

  const handleJoin = async () => {
    if (!conference.id) return
    setLoading(true)
    setError(null)
    try {
      const role = isTrainer ? 'moderator' : 'attendee'
      const response = await fetch(`/api/conferences/${conference.id}/join-url?role=${role}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      })
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: 'Failed to generate join URL' }))
        throw new Error(errorData.message || 'Failed to generate join URL')
      }
      const data = await response.json()
      setJoinUrl(data.joinUrl)
    } catch (e: any) {
      setError(e.message || 'Failed to join conference')
    } finally {
      setLoading(false)
    }
  }

  const isJoinButtonDisabled = !username.trim()

  return (
    <Dialog open={open} onOpenChange={onOpenChange} title={`Join Conference: ${conference.title}`}>
      <Card className="p-6">
        <div className="space-y-4 max-h-[70vh] overflow-y-auto">
          <div>
            <label className="text-sm font-medium text-[#111111] mb-1.5 block">Conference Title</label>
            <p className="text-xs text-[#858585]">{conference.title}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-[#111111] mb-1.5 block">Meeting ID</label>
            <p className="text-xs text-[#858585] font-mono">{conference.meetingId}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-[#111111] mb-1.5 block">Your Name *</label>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your name to join"
              className="w-full pl-4 pr-4 py-2 rounded-xl border border-[#EAEAEA] bg-[#FAFAF8] text-xs text-[#111111] outline-none focus:border-[#111111] transition-colors"
            />
            {isJoinButtonDisabled && <p className="text-xs text-rose-600 mt-1">Please enter your name</p>}
          </div>
          {error && <p className="text-xs text-rose-600">{error}</p>}
          {joinUrl && (
            <div>
              <label className="text-sm font-medium text-[#111111] mb-1.5 block">Join Link</label>
              <div className="flex gap-2">
                <input
                  value={joinUrl}
                  readOnly
                  className="flex-1 pl-4 pr-4 py-2 rounded-xl border border-[#EAEAEA] bg-[#FAFAF8] text-xs text-[#111111] outline-none"
                />
                <button
                  onClick={() => navigator.clipboard.writeText(joinUrl)}
                  className="px-4 py-2 rounded-xl border border-[#EAEAEA] bg-[#FAFAF8] text-xs font-medium text-[#111111] hover:bg-[#EAEAEA]/50 transition-colors"
                >
                  Copy
                </button>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button type="button" onClick={handleJoin} disabled={loading || isJoinButtonDisabled}>
              {loading ? 'Generating...' : 'Join Conference'}
            </Button>
          </DialogFooter>
        </div>
      </Card>
    </Dialog>
  )
}
import React, { useState, useEffect } from 'react'
import { Button } from './ui/button'
import { Card } from './ui/card'
import { useAuth } from './AuthContext'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Video, User, Users, Settings, Mic, MicOff, VideoOff, Share2 } from 'lucide-react'

interface MockMeetingState {
  participants: Array<{ id: number; name: string; role: string; joinedAt: string }>
  messages: Array<{ id: number; user: string; text: string; time: string }>
  isMuted: boolean
  isVideoOff: boolean
}

export const MockMeeting: React.FC = () => {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const { displayName } = useAuth()

  const meetingId = searchParams.get('meetingId') || 'unknown-meeting'
  const userName = searchParams.get('userName') || displayName || 'User'
  const role = searchParams.get('role') || 'attendee'

  const [state, setState] = useState<MockMeetingState>({
    participants: [
      { id: 1, name: userName, role: role, joinedAt: new Date().toISOString() }
    ],
    messages: [],
    isMuted: false,
    isVideoOff: false
  })

  const [newMessage, setNewMessage] = useState('')

  // Simulate other participants joining
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.85 && state.participants.length < 10) {
        const otherParticipants = ['Sarah Johnson', 'Michael Chen', 'Emily Davis', 'David Wilson', 'Lisa Anderson']
        const randomName = otherParticipants[Math.floor(Math.random() * otherParticipants.length)]
        const newParticipant = {
          id: Date.now() + Math.random(),
          name: randomName,
          role: Math.random() > 0.8 ? 'moderator' : 'attendee',
          joinedAt: new Date().toISOString()
        }
        setState(prev => ({
          ...prev,
          participants: [...prev.participants, newParticipant]
        }))
      }
    }, 3000)
    return () => clearInterval(interval)
  }, [state.participants.length])

  const toggleMute = () => {
    setState(prev => ({ ...prev, isMuted: !prev.isMuted }))
  }

  const toggleVideo = () => {
    setState(prev => ({ ...prev, isVideoOff: !prev.isVideoOff }))
  }

  const sendMessage = () => {
    if (!newMessage.trim()) return
    const message = {
      id: Date.now(),
      user: userName,
      text: newMessage,
      time: new Date().toLocaleTimeString()
    }
    setState(prev => ({
      ...prev,
      messages: [...prev.messages, message]
    }))
    setNewMessage('')
  }

  const leaveMeeting = () => {
    // In a real app, this would notify the BBB server
    // For mock, we just navigate back
    navigate(-1)
  }

  if (!meetingId) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <Card className="p-6">
          <p className="text-error">Meeting ID is required</p>
          <Button onClick={() => navigate('/')} className="mt-4">
            Go Back
          </Button>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Meeting Header */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-border z-10 flex items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <Video className="w-6 h-6 text-info" />
          <div>
            <h1 className="text-lg font-semibold">Mock Meeting: {meetingId}</h1>
            <p className="text-xs text-secondary">Role: {role}</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 rounded-full hover:bg-border/50">
            <Settings size={20} />
          </button>
          <button className="p-2 rounded-full hover:bg-border/50">
            <Share2 size={20} />
          </button>
          <button className="p-2 rounded-full hover:bg-border/50">
            <Users size={20} />
          </button>
          <Button variant="destructive" size="sm" onClick={leaveMeeting}>
            Leave Meeting
          </Button>
        </div>
      </header>

      {/* Main Content - Video Grid */}
      <main className="flex-1 pt-16 pb-24" style={{ marginLeft: '64px' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Presenter View (Current User) */}
            <Card className="relative aspect-video overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-info/20 to-accent/20 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-2">
                    <User className="w-12 h-12 text-info" />
                  </div>
                  <p className="font-semibold text-foreground">{userName}</p>
                  <p className="text-xs text-secondary">You ({role})</p>
                </div>
              </div>
              <div className="absolute bottom-4 right-4 flex gap-2">
                <Button size="sm" variant="ghost" onClick={toggleMute}>
                  {state.isMuted ? <MicOff size={16} /> : <Mic size={16} />}
                </Button>
                <Button size="sm" variant="ghost" onClick={toggleVideo}>
                  {state.isVideoOff ? <VideoOff size={16} /> : <Video size={16} />}
                </Button>
              </div>
            </Card>

            {/* Other Participants */}
            {state.participants.slice(1, 4).map((participant) => (
              <Card key={participant.id} className="relative aspect-video overflow-hidden">
                <div className="absolute inset-0 bg-background flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-1 mx-auto">
                      <User className="w-8 h-8 text-secondary" />
                    </div>
                    <p className="text-sm font-medium text-foreground">{participant.name}</p>
                    <p className="text-xs text-secondary">{participant.role}</p>
                  </div>
                </div>
              </Card>
            ))}

            {/* Participants List */}
            <Card className="p-4">
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <Users size={18} />
                Participants ({state.participants.length})
              </h3>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {state.participants.map(p => (
                  <div key={p.id} className="flex items-center gap-2 p-2 bg-border/30 rounded">
                    <User className="w-4 h-4" />
                    <span className="text-sm">{p.name}</span>
                    {p.role === 'moderator' && <Settings className="w-3 h-3 text-info" />}
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </main>

      {/* Chat Panel */}
      <div className="fixed bottom-0 left-0 right-0 h-72 bg-white border-t border-border">
        <div className="max-w-7xl mx-auto px-6 h-full flex flex-col">
          <div className="border-b border-border p-3">
            <h4 className="font-semibold">Chat</h4>
          </div>
          <div className="flex-1 overflow-y-auto p-3 space-y-2">
            {state.messages.map(msg => (
              <div key={msg.id} className="bg-border/20 rounded-lg p-2 max-w-xs">
                <p className="text-xs text-secondary">{msg.user}</p>
                <p className="text-sm">{msg.text}</p>
                <p className="text-xs text-secondary">{msg.time}</p>
              </div>
            ))}
          </div>
          <div className="p-3 border-t">
            <div className="flex gap-2">
              <input
                type="text"
                value={newMessage}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewMessage(e.target.value)}
                onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => e.key === 'Enter' && sendMessage()}
                placeholder="Type a message..."
                className="flex-1 px-3 py-2 border border-border rounded-lg bg-white text-sm outline-none focus:ring-2 focus:ring-accent"
              />
              <Button size="sm" onClick={sendMessage}>
                Send
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
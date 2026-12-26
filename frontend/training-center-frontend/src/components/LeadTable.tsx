import React from 'react'
import {
  Users, UserPlus, UserCheck, Loader2, XCircle,
  Search, Edit, Trash, Star, CheckCircle,
  Calendar, Clock, FileText, FileMinus, Shield,
  Filter, Menu, Map, Folder, FolderOpen,
  Location, Phone as PhoneIcon, Mail, ExternalLink,
  Info, MoreHorizontal, Export, Save, RefreshCcw
} from 'lucide-react'

export const LeadTable: React.FC = () => {
  const mockLeads = [
    { id: '1', firstName: 'Mohammed', lastName: 'Said', email: 'mohammed@email.ma', phone: '+212 6 55 44 33 22', company: 'Tech Solutions', position: 'CEO', source: 'Website', status: 'New', assignedTo: 'Ahmed', followUpDate: '2024-01-20', expectedConversion: '2024-02-15', notes: 'Interested in advanced course' },
    { id: '2', firstName: 'Fatima', lastName: 'El', email: 'fatima@contact.ma', phone: '+212 6 77 88 99 00', company: 'Design Studio', position: 'Creative Director', source: 'Instagram', status: 'Contacted', assignedTo: 'Fatima', followUpDate: '2024-01-25', expectedConversion: '2024-02-20', notes: 'Design course inquiry' },
  ]

  return (
    <div className="rounded-lg bg-card border border-border p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-primary">Leads & Admissions CRM</h2>
          <p className="text-muted text-sm">2 leads in pipeline</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-white hover:opacity-90 transition-opacity">
            <UserPlus className="w-4 h-4" /> New Lead
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border/50">
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Name</th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Company</th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Position</th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Source</th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Status</th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Assigned To</th>
              <th className="text-right text-xs font-medium text-muted uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody>
            {mockLeads.map((lead) => (
              <tr key={lead.id} className="border-b border-border/50 hover:bg-border/5 transition-colors">
                <td className="font-medium">{lead.firstName} {lead.lastName}</td>
                <td>{lead.company}</td>
                <td>{lead.position}</td>
                <td>
                  <span className={`px-2 py-1 rounded text-xs ${lead.source === 'Website' ? 'bg-info/10 text-info' : lead.source === 'Instagram' ? 'bg-primary/10 text-primary' : 'bg-warning/10 text-warning'}`}>
                    {lead.source}
                  </span>
                </td>
                <td>
                  <span className={`px-2 py-1 rounded text-xs ${lead.status === 'New' ? 'bg-warning/10 text-warning' : lead.status === 'Contacted' ? 'bg-primary/10 text-primary' : 'bg-success/10 text-success'}`}>
                    {lead.status}
                  </span>
                </td>
                <td>{lead.assignedTo}</td>
                <td className="text-right">
                  <button className="text-info hover:text-primary text-sm underline">Follow up</button>
                  <button className="text-error text-sm hover:text-warning underline ml-3">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="py-8 text-center">
        <p className="text-muted/60">Track and manage leads through the admissions pipeline</p>
      </div>
    </div>
  )
}
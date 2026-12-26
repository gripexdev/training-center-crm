import React from 'react'
import {
  Users, UserPlus, UserCheck, Loader2, XCircle,
  Search, Edit, Trash, Star, CheckCircle,
  Calendar, Clock, FileText, FileMinus, Shield,
  Filter, Menu, Map, Folder, FolderOpen,
  Location, Phone as PhoneIcon, Mail, ExternalLink,
  Info, MoreHorizontal, Export, Save, RefreshCcw
} from 'lucide-react'

export const TaskTable: React.FC = () => {
  const mockTasks = [
    { id: '1', title: 'Follow up with new leads', description: 'Contact 10 new leads this week', assignedTo: 'Ahmed', status: 'Pending', dueDate: '2024-01-20', priority: 'High', createdAt: '2024-01-15' },
    { id: '2', title: 'Prepare course materials', description: 'Lesson plans for Advanced Web Development', assignedTo: 'Dr Elami', status: 'In Progress', dueDate: '2024-01-18', priority: 'Medium', createdAt: '2024-01-16' },
    { id: '3', title: 'Parent meeting', description: 'Meeting with Fatima Zahra regarding progress', assignedTo: 'Reception', status: 'Pending', dueDate: '2024-01-22', priority: 'Low', createdAt: '2024-01-17' },
  ]

  return (
    <div className="rounded-lg bg-card border border-border p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-primary">Tasks & Follow-ups</h2>
          <p className="text-muted text-sm">3 active tasks</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-white hover:opacity-90 transition-opacity">
            <UserPlus className="w-4 h-4" /> New Task
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border/50">
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Task</th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Assigned To</th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Status</th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Priority</th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Due Date</th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Created</th>
              <th className="text-right text-xs font-medium text-muted uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody>
            {mockTasks.map((task) => (
              <tr key={task.id} className="border-b border-border/50 hover:bg-border/5 transition-colors">
                <td className="font-medium">{task.title}</td>
                <td>{task.assignedTo}</td>
                <td>
                  <span className={`px-2 py-1 rounded text-xs ${task.status === 'Pending' ? 'bg-warning/10 text-warning' : 'bg-success/10 text-success'}`}>
                    {task.status}
                  </span>
                </td>
                <td>
                  <span className={`px-2 py-1 rounded text-xs ${task.priority === 'High' ? 'bg-error/10 text-error' : task.priority === 'Medium' ? 'bg-warning/10 text-warning' : 'bg-success/10 text-success'}`}>
                    {task.priority}
                  </span>
                </td>
                <td>{task.dueDate}</td>
                <td>{task.createdAt}</td>
                <td className="text-right">
                  <button className="text-info hover:text-primary text-sm underline">Complete</button>
                  <button className="text-error text-sm hover:text-warning underline ml-3">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="py-8 text-center">
        <p className="text-muted/60">Manage tasks and follow-ups for training center operations</p>
      </div>
    </div>
  )
}
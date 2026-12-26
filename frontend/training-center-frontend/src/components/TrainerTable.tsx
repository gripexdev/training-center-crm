import React from 'react'
import {
  Users, UserPlus, UserCheck, Loader2, XCircle,
  Search, Edit, Trash, Star, CheckCircle,
  Calendar, Clock, FileText, FileMinus, Shield,
  Filter, Menu, Map, Folder, FolderOpen,
  Location, Phone as PhoneIcon, Mail, ExternalLink,
  Info, MoreHorizontal, Export, Save, RefreshCcw
} from 'lucide-react'

export const TrainerTable: React.FC = () => {
  const mockTrainers = [
    { id: '1', firstName: 'Dr', lastName: 'Elami', email: 'dr@training.ma', phone: '+212 5 22 33 44 55', specialization: 'Web Development', bio: '10 years experience in full-stack development', hireDate: '2023-06-15', status: 'Active', workingSchedule: 'Mon-Fri 09:00-17:00', salaryMad: 35000 },
    { id: '2', firstName: 'Ms', lastName: 'Amrani', email: 'amrani@training.ma', phone: '+212 5 33 44 55 66', specialization: 'Digital Marketing', bio: '8 years experience in social media and SEO', hireDate: '2023-09-01', status: 'Active', workingSchedule: 'Tue-Thu-Sat 10:00-18:00', salaryMad: 28000 },
  ]

  return (
    <div className="rounded-lg bg-card border border-border p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-primary">Trainers & Employees</h2>
          <p className="text-muted text-sm">2 active trainers</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-white hover:opacity-90 transition-opacity">
            <UserPlus className="w-4 h-4" /> Add Trainer
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border/50">
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Name</th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Specialization</th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Email</th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Phone</th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Hire Date</th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider">Status</th>
              <th className="text-right text-xs font-medium text-muted uppercase tracking-wider">Salary (MAD)</th>
              <th className="text-right text-xs font-medium text-muted uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody>
            {mockTrainers.map((trainer) => (
              <tr key={trainer.id} className="border-b border-border/50 hover:bg-border/5 transition-colors">
                <td className="font-medium">{trainer.firstName} {trainer.lastName}</td>
                <td>{trainer.specialization}</td>
                <td>{trainer.email}</td>
                <td>{trainer.phone}</td>
                <td>{trainer.hireDate}</td>
                <td>
                  <span className={`px-2 py-1 rounded text-xs ${trainer.status === 'Active' ? 'bg-success/10 text-success' : 'bg-error/10 text-error'}`}>
                    {trainer.status}
                  </span>
                </td>
                <td>{trainer.salaryMad.toLocaleString()} MAD</td>
                <td className="text-right">
                  <button className="text-info hover:text-primary text-sm underline">Edit</button>
                  <button className="text-error text-sm hover:text-warning underline ml-3">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="py-8 text-center">
        <p className="text-muted/60">Manage your training center's teaching staff</p>
      </div>
    </div>
  )
}
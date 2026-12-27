# Contributing Guidelines

This document outlines the **mandatory rules** and **design standards** for contributing to this project. All contributions must follow these guidelines without exception.

**For the full UI library rules (Tailwind, shadcn/ui, Lucide, Motion, Aceternity UI), see `frontend/training-center-frontend/DESIGN_RULES.md`.**

---

## 🎨 Design System Enforcement

### Component Styles (Frontend)

All frontend components **MUST** follow the established design system. Use these patterns:

```tsx
// ✅ CORRECT: Table Card Container
<div className="bg-white rounded-2xl p-6 border border-[#EAEAEA] shadow-sm">
  {/* Content here */}
</div>

// ✅ CORRECT: Table Header
<h1 className="text-2xl font-bold tracking-tight text-[#111111]">Title</h1>
<p className="text-sm text-[#858585]">Subtitle</p>

// ✅ CORRECT: Status Badges
<span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700">
  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
  Active
</span>

// ✅ CORRECT: Action Buttons
<button className="p-1.5 text-[#858585] hover:text-[#111111] hover:bg-[#FAFAF8] rounded-lg transition-all">
  <Edit2 size={16} />
</button>

// ✅ CORRECT: Primary Button
<button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#111111] text-white text-xs font-semibold hover:bg-black transition-all shadow-sm">
  <UserPlus size={16} /> Add Item
</button>

// ✅ CORRECT: Filter Button
<button className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-[#EAEAEA] bg-[#FAFAF8] text-xs font-medium text-[#111111] hover:bg-[#EAEAEA]/50 transition-colors">
  <Filter size={14} /> Filter
</button>
```

### Color Variables

| Purpose | Class/Value | Usage |
|---------|-------------|-------|
| Primary Text | `text-[#111111]` | Headings, primary text |
| Secondary Text | `text-[#858585]` | Subtitles, body text |
| Background | `bg-[#FAFAF8]` | Light backgrounds |
| Border | `border-[#EAEAEA]` | Borders, dividers |
| Card | `bg-white` | Card backgrounds |

### Status Badge Patterns

| Status | Classes |
|--------|---------|
| Active/Completed | `bg-emerald-50/700 text-emerald-700`, dot: `bg-emerald-500` |
| Pending/Warning | `bg-amber-50/600 text-amber-700`, dot: `bg-amber-500` |
| Inactive/Failed | `bg-rose-50/700 text-rose-700`, dot: `bg-rose-500` |

---

## 🔄 Git Workflow Rules

### Branch Strategy

```bash
# Feature branches start from main
git checkout -b feature/component-name

# Always pull latest main before starting
git pull origin master

# Push feature by feature, NOT all at once
git add specific-file.ext
git commit -m "Redesign ComponentName with professional dashboard styling"
git push origin feature/component-name
```

### Commit Messages

- ✅ One sentence describing what changed
- ✅ Start with action verb (Redesign, Add, Fix, Update)
- ✅ No Claude collaboration
- ✅ Only push tested code

```bash
# ✅ CORRECT
git commit -m "Redesign StudentTable with professional SaaS dashboard styling"

# ❌ INCORRECT
git commit -m "fixed stuff"
git commit -m "update tables and some other things"
```

### Push Rules

1. **Feature-by-Feature**: Push each component/table as a separate commit
2. **Tested Only**: Never push untested or broken code
3. **No Claude Collaboration**: Do NOT add Claude as repository collaborator

---

## 📁 File Organization

### Frontend Structure

```
src/
├── components/           # Reusable UI components (tables, cards, forms)
│   ├── *Table.tsx        # Table components (StudentTable, CourseTable, etc.)
│   └── *.tsx             # Other components
├── pages/                # Page-level routes (if any)
└── App.tsx               # Main router (NEVER modify without design approval)
```

### Backend Structure

```
src/main/java/com/trainingcenter/
├── config/               # Spring configuration
├── controller/           # REST API controllers
├── dto/                  # Data Transfer Objects
├── entity/               # JPA entities
├── repository/           # Database repositories
└── service/              # Business logic
```

---

## ⚠️ AUTOMATED ENFORCEMENT

### Pre-commit Checks (MUST PASS)

1. **TypeScript Compilation**: `npx tsc --noEmit`
2. **ESLint**: `npm run lint`
3. **Build**: `npm run build`

### Component Template (Copy for New Tables)

```tsx
import React from 'react'
import { IconName, Edit2, Trash2, Search, Filter, AddIcon, Plus } from 'lucide-react'

export const NewTable: React.FC = () => {
  const mockData = [
    { id: '1', /* fields */ }
  ]

  return (
    <div className="space-y-6 pb-12">
      {/* Header with title and actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#111111]">Title</h1>
          <p className="text-sm text-[#858585]">Subtitle describing the data</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#111111] text-white text-xs font-semibold hover:bg-black transition-all shadow-sm">
            <Plus size={16} /> Add Item
          </button>
        </div>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-2xl p-6 border border-[#EAEAEA] shadow-sm">
        {/* Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-6">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-[#858585]" />
            <input
              type="text"
              placeholder="Search..."
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-[#EAEAEA] bg-[#FAFAF8] text-xs text-[#111111] outline-none focus:border-[#111111] transition-colors"
            />
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <button className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-[#EAEAEA] bg-[#FAFAF8] text-xs font-medium text-[#111111] hover:bg-[#EAEAEA]/50 transition-colors">
              <Filter size={14} /> Filter
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#EAEAEA] text-xs font-semibold text-[#858585] uppercase tracking-wider">
                <th className="pb-3 font-medium">Column 1</th>
                <th className="pb-3 font-medium">Column 2</th>
                <th className="pb-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAEAEA] text-sm">
              {mockData.map((item) => (
                <tr key={item.id} className="hover:bg-[#FAFAF8]/60 transition-colors">
                  <td className="py-3.5 font-medium text-[#111111]">{item.field1}</td>
                  <td className="py-3.5 text-[#858585]">{item.field2}</td>
                  <td className="py-3.5 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button className="p-1.5 text-[#858585] hover:text-[#111111] hover:bg-[#FAFAF8] rounded-lg transition-all">
                        <Edit2 size={16} />
                      </button>
                      <button className="p-1.5 text-[#858585] hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between pt-4 mt-4 border-t border-[#EAEAEA] text-xs text-[#858585]">
          <span>Showing 1 to X of X entries</span>
          <div className="flex items-center gap-2">
            <button disabled className="px-3 py-1.5 rounded-lg border border-[#EAEAEA] bg-[#FAFAF8] text-[#858585] opacity-50 cursor-not-allowed font-medium">Previous</button>
            <button disabled className="px-3 py-1.5 rounded-lg border border-[#EAEAEA] bg-[#FAFAF8] text-[#858585] opacity-50 cursor-not-allowed font-medium">Next</button>
          </div>
        </div>
      </div>
    </div>
  )
}
```

---

## 🔒 CODE REVIEW REQUIREMENTS

Before any merge, reviewers MUST verify:

- [ ] Component follows design system (rounded-2xl cards, proper colors)
- [ ] Status badges use correct color patterns
- [ ] Action buttons have proper hover states
- [ ] Search/filter bar is present and styled
- [ ] Pagination footer is included
- [ ] TypeScript compiles without errors
- [ ] Build completes successfully
- [ ] Lint passes with no warnings
- [ ] **Backend: @Valid DTOs with Jakarta validation annotations**
- [ ] **Backend: @PreAuthorize on write endpoints, no open endpoints for writes**
- [ ] **Database: V2+ migration has UNIQUE constraints on email fields**
- [ ] **Database: CHECK constraints match enum values in V1 schema**
- [ ] **Frontend: No mock data - all test data seeded into database via DataLoader**
- [ ] **Frontend: Validation errors displayed from backend 400 responses**

---

## 🚨 VIOLATION CONSEQUENCES

Failure to follow these rules will result in:

1. **First violation**: Revert and request re-submission
2. **Second violation**: Block pull request until fixed
3. **Third violation**: Escalate to team lead

---

## 📌 REMEMBER

- Design is NOT optional - it's MANDATORY
- Code without review = rejected code
- Push working features, not broken experiments
- Every table component must look like it belongs in the same dashboard
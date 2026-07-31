import { Check } from 'lucide-react'

export default function RoleCard({ icon: Icon, title, description, selected, onSelect }) {
  return <button type="button" className={`role-card ${selected ? 'selected' : ''}`} onClick={onSelect} aria-pressed={selected}><span className="role-icon"><Icon size={21} /></span><span><strong>{title}</strong><small>{description}</small></span>{selected && <span className="role-check"><Check size={13} /></span>}</button>
}

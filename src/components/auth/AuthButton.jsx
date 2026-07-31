import { ArrowUpRight } from 'lucide-react'

export default function AuthButton({ children, ...props }) {
  return <button className="primary-button" {...props}>{children}<ArrowUpRight size={18} /></button>
}

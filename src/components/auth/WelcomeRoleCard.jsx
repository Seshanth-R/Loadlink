import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function WelcomeRoleCard({ icon: Icon, title, description, to }) {
  return <Link className="welcome-role-card" to={to}><span className="welcome-role-icon"><Icon size={25} /></span><span className="welcome-role-copy"><strong>{title}</strong><small>{description}</small></span><span className="welcome-role-action">Continue as {title} <ArrowRight size={16} /></span></Link>
}

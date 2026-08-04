import { Package, Truck } from 'lucide-react'
import AuthLayout from '../../components/auth/AuthLayout'
import WelcomeRoleCard from '../../components/auth/WelcomeRoleCard'

export default function WelcomeSelection() {
  return <AuthLayout cardClassName="welcome-card"><div className="welcome-header"><h1>Welcome to LoadLink</h1><p>Choose how you want to use LoadLink today.</p></div><div className="welcome-role-list"><WelcomeRoleCard icon={Package} title="Merchant" description="Book available cargo space and manage your shipments with ease." to="/auth?role=merchant" /><WelcomeRoleCard icon={Truck} title="Transporter" description="Publish truck or container capacity and receive booking requests." to="/auth?role=transporter" /></div></AuthLayout>
}

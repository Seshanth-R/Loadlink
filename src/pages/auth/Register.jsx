import { useState } from 'react'
import { Building2, Mail, Phone, Store, Truck, UserRound } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '../../components/auth/AuthLayout'
import InputField from '../../components/auth/InputField'
import PasswordInput from '../../components/auth/PasswordInput'
import RoleCard from '../../components/auth/RoleCard'
import AuthButton from '../../components/auth/AuthButton'

export default function Register() {
  const [role, setRole] = useState('merchant'); const navigate = useNavigate()
  return <AuthLayout cardClassName="auth-card-wide"><div className="login-header"><h1>Create your account</h1><p>Join LoadLink and start moving cargo smarter.</p></div><form onSubmit={(event) => { event.preventDefault(); navigate('/verify-otp') }}><div className="form-grid"><InputField label="Full name" id="name" icon={UserRound} placeholder="Your full name" required /><InputField label="Company name" id="company" icon={Building2} placeholder="Company name" required /></div><div className="form-grid"><InputField label="Email address" id="email" icon={Mail} type="email" placeholder="you@company.com" required /><InputField label="Phone number" id="phone" icon={Phone} type="tel" placeholder="+91 00000 00000" required /></div><div className="form-grid"><PasswordInput label="Password" id="password" placeholder="Create a password" required /><PasswordInput label="Confirm password" id="confirm-password" placeholder="Repeat password" required /></div><fieldset className="role-fieldset"><legend>Choose your role</legend><div className="role-grid"><RoleCard icon={Store} title="Merchant" description="Ship cargo with ease." selected={role === 'merchant'} onSelect={() => setRole('merchant')} /><RoleCard icon={Truck} title="Transporter" description="Put unused space to work." selected={role === 'transporter'} onSelect={() => setRole('transporter')} /></div></fieldset><AuthButton type="submit">Create account</AuthButton></form><p className="signup">Already have an account? <Link to="/login">Sign in</Link></p></AuthLayout>
}

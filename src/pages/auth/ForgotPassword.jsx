import { Mail, ArrowLeft } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '../../components/auth/AuthLayout'
import InputField from '../../components/auth/InputField'
import AuthButton from '../../components/auth/AuthButton'

export default function ForgotPassword() {
  const navigate = useNavigate()
  return <AuthLayout><div className="login-header"><h1>Forgot password?</h1><p>Enter your email address to receive a verification code.</p></div><form onSubmit={(event) => { event.preventDefault(); navigate('/verify-otp') }}><InputField label="Email address" id="email" icon={Mail} type="email" autoComplete="email" placeholder="you@company.com" required /><AuthButton type="submit">Send OTP</AuthButton></form><Link className="back-link" to="/login"><ArrowLeft size={15} />Back to login</Link></AuthLayout>
}

import { useState } from 'react'
import { Check, Mail } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '../../components/auth/AuthLayout'
import InputField from '../../components/auth/InputField'
import PasswordInput from '../../components/auth/PasswordInput'
import AuthButton from '../../components/auth/AuthButton'
import SocialButton from '../../components/auth/SocialButton'

export default function Login() {
  const navigate = useNavigate(); const [submitted, setSubmitted] = useState(false)
  function submit(event) { event.preventDefault(); setSubmitted(true); setTimeout(() => navigate('/register'), 550) }
  return <AuthLayout><div className="login-header"><span className="hello-icon" role="img" aria-label="waving hand">👋</span><h1>Welcome back</h1><p>Sign in to your LoadLink account.</p></div><form onSubmit={submit}><InputField label="Email address" id="email" icon={Mail} type="email" autoComplete="email" placeholder="you@company.com" required /><div className="label-row"><label htmlFor="password">Password</label><Link to="/forgot-password">Forgot password?</Link></div><PasswordInput label="" id="password" autoComplete="current-password" placeholder="Enter your password" required className="password-with-external-label" /><label className="remember"><input type="checkbox" defaultChecked /><span className="checkmark"><Check size={12} /></span><span>Remember me for 30 days</span></label><AuthButton type="submit">{submitted ? 'Signed in!' : 'Sign in to LoadLink'}</AuthButton></form><div className="divider"><span>or continue with</span></div><SocialButton /><p className="signup">New to LoadLink? <Link to="/register">Create an account</Link></p></AuthLayout>
}

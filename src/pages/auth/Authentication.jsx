import { useState } from 'react'
import { Building2, Check, Mail, Package, Phone, Truck, UserRound } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '../../components/auth/AuthLayout'
import AuthButton from '../../components/auth/AuthButton'
import InputField from '../../components/auth/InputField'
import PasswordInput from '../../components/auth/PasswordInput'
import RoleCard from '../../components/auth/RoleCard'
import SocialButton from '../../components/auth/SocialButton'

function SignInForm({ email, setEmail }) {
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(true)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  function submit(event) {
    event.preventDefault()
    if (!email.trim() || !password.trim()) { setError('Please enter your email and password.'); return }
    // TODO: Connect to Spring Boot Login API
    // TODO: Store JWT Token
    navigate('/merchant/dashboard')
  }

  return <form className="auth-form" noValidate onSubmit={submit}><InputField label="Email" id="sign-in-email" icon={Mail} type="email" autoComplete="email" placeholder="you@company.com" value={email} onChange={(event) => setEmail(event.target.value)} aria-invalid={Boolean(error && !email)} required /><div className="label-row"><label htmlFor="sign-in-password">Password</label><Link to="/forgot-password">Forgot password?</Link></div><PasswordInput label="" id="sign-in-password" autoComplete="current-password" placeholder="Enter your password" value={password} onChange={(event) => setPassword(event.target.value)} aria-invalid={Boolean(error && !password)} required className="password-with-external-label" /><p className={`form-validation ${error ? 'error' : ''}`} aria-live="polite">{error || ' '}</p><label className="remember"><input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} /><span className="checkmark"><Check size={12} /></span><span>Remember me for 30 days</span></label><AuthButton type="submit">Sign In</AuthButton><div className="divider"><span>or continue with</span></div><SocialButton /></form>
}

function SignUpForm({ onRegistrationComplete, onSwitchToSignIn }) {
  const [role, setRole] = useState('merchant')
  const [form, setForm] = useState({ name: '', company: '', email: '', phone: '', password: '', confirmPassword: '' })
  const [error, setError] = useState('')
  const updateField = (field) => (event) => setForm((current) => ({ ...current, [field]: event.target.value }))
  const updatePhone = (event) => setForm((current) => ({ ...current, phone: event.target.value.replace(/\D/g, '').slice(0, 10) }))
  const passwordsMatch = !form.confirmPassword || form.password === form.confirmPassword
  const isPhoneNumberValid = form.phone.length === 10
  const showPhoneValidation = form.phone.length > 0 && !isPhoneNumberValid

  function submit(event) {
    event.preventDefault()
    const allFieldsFilled = Object.values(form).every((value) => value.trim())
    const validEmail = /^\S+@\S+\.\S+$/.test(form.email)
    if (!allFieldsFilled || !validEmail || !isPhoneNumberValid || !passwordsMatch) { setError('Please complete all required fields correctly.'); return }
    // TODO: Connect Registration API
    onRegistrationComplete(form.email)
    setForm({ name: '', company: '', email: '', phone: '', password: '', confirmPassword: '' })
    setRole('merchant')
    setError('')
  }

  return <form className="auth-form" noValidate onSubmit={submit}><div className="form-grid"><InputField label="Full Name" id="full-name" icon={UserRound} autoComplete="name" placeholder="Your full name" value={form.name} onChange={updateField('name')} required /><InputField label="Company Name" id="company-name" icon={Building2} autoComplete="organization" placeholder="Your company name" value={form.company} onChange={updateField('company')} required /></div><div className="form-grid"><InputField label="Business Email" id="business-email" icon={Mail} type="email" autoComplete="email" placeholder="you@company.com" value={form.email} onChange={updateField('email')} required /><div><InputField className="phone-number-group" label="Phone Number" id="phone-number" icon={Phone} type="tel" inputMode="numeric" pattern="[0-9]{10}" autoComplete="tel" placeholder="Enter 10-digit mobile number" value={form.phone} onChange={updatePhone} maxLength={10} aria-invalid={showPhoneValidation} aria-describedby="phone-number-validation" required /><p id="phone-number-validation" className={`phone-validation ${showPhoneValidation ? 'error' : ''}`} aria-live="polite">{showPhoneValidation ? 'Mobile number must contain exactly 10 digits.' : ' '}</p></div></div><div className="form-grid"><PasswordInput label="Password" id="new-password" autoComplete="new-password" placeholder="Create a password" value={form.password} onChange={updateField('password')} required /><div className="confirm-password"><PasswordInput label="Confirm Password" id="confirm-password" autoComplete="new-password" placeholder="Repeat your password" value={form.confirmPassword} onChange={updateField('confirmPassword')} aria-invalid={!passwordsMatch} required /><p className={`password-validation ${passwordsMatch ? '' : 'error'}`} aria-live="polite">{passwordsMatch ? ' ' : 'Passwords do not match yet.'}</p></div></div><fieldset className="role-fieldset"><legend>Choose your role</legend><div className="role-grid"><RoleCard icon={Package} title="Merchant" description="Book available cargo space for your business." selected={role === 'merchant'} onSelect={() => setRole('merchant')} /><RoleCard icon={Truck} title="Transporter" description="Publish available truck or container capacity." selected={role === 'transporter'} onSelect={() => setRole('transporter')} /></div></fieldset><p className={`form-validation ${error ? 'error' : ''}`} aria-live="polite">{error || ' '}</p><AuthButton type="submit" disabled={!isPhoneNumberValid}>Create Account</AuthButton><p className="signup">Already have an account? <button type="button" onClick={onSwitchToSignIn}>Sign In</button></p></form>
}

export default function Authentication() {
  const [mode, setMode] = useState('sign-in')
  const [signInEmail, setSignInEmail] = useState('')
  const [toast, setToast] = useState('')
  const isSignIn = mode === 'sign-in'
  function completeRegistration(email) { setSignInEmail(email); setMode('sign-in'); setToast('Account created successfully!'); window.setTimeout(() => setToast(''), 3500) }
  return <AuthLayout cardClassName={isSignIn ? 'auth-card-tabbed' : 'auth-card-wide auth-card-tabbed'}><div className="auth-tabs" role="tablist" aria-label="Authentication options"><span className={`tab-indicator ${isSignIn ? 'sign-in' : 'sign-up'}`} aria-hidden="true" /><button type="button" role="tab" aria-selected={isSignIn} className={isSignIn ? 'active' : ''} onClick={() => setMode('sign-in')}>Sign In</button><button type="button" role="tab" aria-selected={!isSignIn} className={!isSignIn ? 'active' : ''} onClick={() => setMode('sign-up')}>Sign Up</button></div>{toast && <div className="auth-toast" role="status"><Check size={16} />{toast}</div>}<div className="auth-panel" key={mode} role="tabpanel">{isSignIn ? <><div className="login-header"><span className="hello-icon" role="img" aria-label="waving hand">👋</span><h1>Welcome Back</h1><p>Sign in to your LoadLink account.</p></div><SignInForm email={signInEmail} setEmail={setSignInEmail} /></> : <><div className="login-header register-header"><span className="register-icon" role="img" aria-label="rocket">🚀</span><h1>Create Account</h1><p>Join LoadLink and start moving cargo smarter.</p></div><SignUpForm onRegistrationComplete={completeRegistration} onSwitchToSignIn={() => setMode('sign-in')} /></>}</div></AuthLayout>
}

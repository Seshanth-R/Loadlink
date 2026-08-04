import { useState } from 'react'
import { Building2, Check, Mail, Phone, Truck, UserRound } from 'lucide-react'
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import AuthLayout from '../../components/auth/AuthLayout'
import AuthButton from '../../components/auth/AuthButton'
import InputField from '../../components/auth/InputField'
import PasswordInput from '../../components/auth/PasswordInput'
import SocialButton from '../../components/auth/SocialButton'

const roleDetails = {
  merchant: { label: 'Merchant', signUpTitle: 'Create your Merchant account', signUpCopy: 'Start booking cargo space for your business.' },
  transporter: { label: 'Transporter', signUpTitle: 'Create your Transporter account', signUpCopy: 'Start publishing capacity and receiving bookings.' },
}

function SignInForm({ email, setEmail, role }) {
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(true)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  function submit(event) {
    event.preventDefault()
    if (!email.trim() || !password.trim()) { setError('Please enter your email and password.'); return }
    // TODO: Connect to Spring Boot Login API
    // TODO: Store JWT Token
    navigate(role.label === 'Transporter' ? '/transporter/dashboard' : '/merchant/dashboard')
  }

  return <form className="auth-form" noValidate onSubmit={submit}><InputField label="Email" id="sign-in-email" icon={Mail} type="email" autoComplete="email" placeholder="you@company.com" value={email} onChange={(event) => setEmail(event.target.value)} aria-invalid={Boolean(error && !email)} required /><div className="label-row"><label htmlFor="sign-in-password">Password</label><Link to="/forgot-password">Forgot password?</Link></div><PasswordInput label="" id="sign-in-password" autoComplete="current-password" placeholder="Enter your password" value={password} onChange={(event) => setPassword(event.target.value)} aria-invalid={Boolean(error && !password)} required className="password-with-external-label" /><p className={`form-validation ${error ? 'error' : ''}`} aria-live="polite">{error || ' '}</p><label className="remember"><input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} /><span className="checkmark"><Check size={12} /></span><span>Remember me for 30 days</span></label><AuthButton type="submit">Sign In as {role.label}</AuthButton><div className="divider"><span>or continue with</span></div><SocialButton /></form>
}

function SignUpForm({ role, onRegistrationComplete, onSwitchToSignIn }) {
  const isMerchant = role === 'merchant'
  const [form, setForm] = useState({ businessName: '', ownerName: '', email: '', phone: '', truckRegistration: '', password: '', confirmPassword: '' })
  const [error, setError] = useState('')
  const updateField = (field) => (event) => setForm((current) => ({ ...current, [field]: event.target.value }))
  const updatePhone = (event) => setForm((current) => ({ ...current, phone: event.target.value.replace(/\D/g, '').slice(0, 10) }))
  const requiredFields = isMerchant ? ['businessName', 'email', 'phone', 'password', 'confirmPassword'] : ['businessName', 'ownerName', 'email', 'phone', 'truckRegistration', 'password', 'confirmPassword']
  const isEmailValid = /^\S+@\S+\.\S+$/.test(form.email)
  const isPhoneValid = form.phone.length === 10
  const passwordsMatch = form.password === form.confirmPassword
  const formIsValid = requiredFields.every((field) => form[field].trim()) && isEmailValid && isPhoneValid && passwordsMatch
  const fields = isMerchant ? [
    { key: 'businessName', label: 'Business Name', id: 'business-name', icon: Building2, autoComplete: 'organization', placeholder: 'Your business name' },
    { key: 'email', label: 'Business Email Address', id: 'business-email', icon: Mail, type: 'email', autoComplete: 'email', placeholder: 'you@company.com' },
    { key: 'phone', label: 'Mobile Number', id: 'mobile-number', icon: Phone, type: 'tel', inputMode: 'numeric', autoComplete: 'tel', placeholder: 'Enter 10-digit mobile number' },
  ] : [
    { key: 'businessName', label: 'Transport Company Name', id: 'transport-company-name', icon: Building2, autoComplete: 'organization', placeholder: 'Your transport company name' },
    { key: 'ownerName', label: 'Owner Full Name', id: 'owner-full-name', icon: UserRound, autoComplete: 'name', placeholder: 'Owner full name' },
    { key: 'email', label: 'Business Email Address', id: 'business-email', icon: Mail, type: 'email', autoComplete: 'email', placeholder: 'you@company.com' },
    { key: 'phone', label: 'Mobile Number', id: 'mobile-number', icon: Phone, type: 'tel', inputMode: 'numeric', autoComplete: 'tel', placeholder: 'Enter 10-digit mobile number' },
    { key: 'truckRegistration', label: 'Truck Registration Number', id: 'truck-registration-number', icon: Truck, autoComplete: 'off', placeholder: 'TN09AB1234' },
  ]

  function submit(event) {
    event.preventDefault()
    if (!formIsValid) { setError('Please complete all required fields correctly.'); return }
    // TODO: Connect Registration API
    onRegistrationComplete(form.email)
  }

  return <form className="auth-form" noValidate onSubmit={submit}><div className="role-form">{fields.map((field) => <div key={field.key}>{field.key === 'phone' ? <><InputField {...field} className="phone-number-group" pattern="[0-9]{10}" value={form.phone} onChange={updatePhone} maxLength={10} aria-invalid={form.phone.length > 0 && !isPhoneValid} required /><p className={`phone-validation ${form.phone.length > 0 && !isPhoneValid ? 'error' : ''}`} aria-live="polite">{form.phone.length > 0 && !isPhoneValid ? 'Mobile number must contain exactly 10 digits.' : ' '}</p></> : <><InputField {...field} className={field.key === 'email' ? 'email-group' : ''} value={form[field.key]} onChange={updateField(field.key)} aria-invalid={field.key === 'email' && form.email.length > 0 && !isEmailValid} required />{field.key === 'email' && <p className={`field-validation ${form.email.length > 0 && !isEmailValid ? 'error' : ''}`} aria-live="polite">{form.email.length > 0 && !isEmailValid ? 'Enter a valid business email address.' : ' '}</p>}</>}</div>)}<div className="password-grid"><PasswordInput label="Password" id="new-password" autoComplete="new-password" placeholder="Create a password" value={form.password} onChange={updateField('password')} required /><div className="confirm-password"><PasswordInput label="Confirm Password" id="confirm-password" autoComplete="new-password" placeholder="Repeat your password" value={form.confirmPassword} onChange={updateField('confirmPassword')} aria-invalid={form.confirmPassword.length > 0 && !passwordsMatch} required /><p className={`password-validation ${form.confirmPassword.length > 0 && !passwordsMatch ? 'error' : ''}`} aria-live="polite">{form.confirmPassword.length > 0 && !passwordsMatch ? 'Passwords do not match yet.' : ' '}</p></div></div></div><p className={`form-validation ${error ? 'error' : ''}`} aria-live="polite">{error || ' '}</p><AuthButton type="submit" disabled={!formIsValid}>Create Account</AuthButton><p className="signup">Already have an account? <button type="button" onClick={onSwitchToSignIn}>Sign In</button></p></form>
}

export default function Authentication() {
  const [searchParams] = useSearchParams()
  const role = searchParams.get('role')
  const [mode, setMode] = useState('sign-in')
  const [signInEmail, setSignInEmail] = useState('')
  const [toast, setToast] = useState('')
  const roleInfo = roleDetails[role]
  const isSignIn = mode === 'sign-in'

  if (!roleInfo) return <Navigate to="/" replace />

  function completeRegistration(email) { setSignInEmail(email); setMode('sign-in'); setToast('Account created successfully!'); window.setTimeout(() => setToast(''), 3500) }

  return <AuthLayout cardClassName={isSignIn ? 'auth-card-tabbed' : 'auth-card-wide auth-card-tabbed'}><div className="auth-tabs" role="tablist" aria-label={`${roleInfo.label} authentication options`}><span className={`tab-indicator ${isSignIn ? 'sign-in' : 'sign-up'}`} aria-hidden="true" /><button type="button" role="tab" aria-selected={isSignIn} className={isSignIn ? 'active' : ''} onClick={() => setMode('sign-in')}>{roleInfo.label} Login</button><button type="button" role="tab" aria-selected={!isSignIn} className={!isSignIn ? 'active' : ''} onClick={() => setMode('sign-up')}>{roleInfo.label} Sign Up</button></div>{toast && <div className="auth-toast" role="status"><Check size={16} />{toast}</div>}<div className="auth-panel" key={mode} role="tabpanel">{isSignIn ? <><div className="login-header"><span className="hello-icon" role="img" aria-label="waving hand">👋</span><h1>Welcome Back</h1><p>Sign in to your {roleInfo.label} LoadLink account.</p></div><SignInForm email={signInEmail} setEmail={setSignInEmail} role={roleInfo} /></> : <><div className="login-header register-header"><span className="register-icon" role="img" aria-label="rocket">🚀</span><h1>{roleInfo.signUpTitle}</h1><p>{roleInfo.signUpCopy}</p></div><SignUpForm role={role} onRegistrationComplete={completeRegistration} onSwitchToSignIn={() => setMode('sign-in')} /></>}</div></AuthLayout>
}

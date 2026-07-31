import { useMemo, useState } from 'react'
import { ArrowLeft, Check } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '../../components/auth/AuthLayout'
import PasswordInput from '../../components/auth/PasswordInput'
import AuthButton from '../../components/auth/AuthButton'

export default function ResetPassword() {
  const [password, setPassword] = useState(''); const navigate = useNavigate()
  const rules = useMemo(() => [{ label: '8+ characters', pass: password.length >= 8 }, { label: 'Uppercase letter', pass: /[A-Z]/.test(password) }, { label: 'Lowercase letter', pass: /[a-z]/.test(password) }, { label: 'Number', pass: /\d/.test(password) }, { label: 'Special character', pass: /[^A-Za-z0-9]/.test(password) }], [password])
  const strength = rules.filter((rule) => rule.pass).length
  return <AuthLayout><div className="login-header"><h1>Create new password</h1><p>Choose a strong password to secure your account.</p></div><form onSubmit={(event) => { event.preventDefault(); navigate('/login') }}><PasswordInput label="New password" id="new-password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Create a new password" required /><PasswordInput label="Confirm password" id="confirm-password" placeholder="Repeat your new password" required /><div className="strength"><div className="strength-label"><span>Password strength</span><strong>{['Very weak', 'Weak', 'Fair', 'Good', 'Strong'][strength]}</strong></div><div className="strength-bars">{[1, 2, 3, 4, 5].map((bar) => <i className={bar <= strength ? `active level-${strength}` : ''} key={bar} />)}</div></div><ul className="requirements">{rules.map((rule) => <li className={rule.pass ? 'pass' : ''} key={rule.label}><span><Check size={12} /></span>{rule.label}</li>)}</ul><AuthButton type="submit">Reset password</AuthButton></form><Link className="back-link" to="/login"><ArrowLeft size={15} />Back to login</Link></AuthLayout>
}

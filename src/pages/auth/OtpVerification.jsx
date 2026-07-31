import { useEffect, useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '../../components/auth/AuthLayout'
import OtpInput from '../../components/auth/OtpInput'
import AuthButton from '../../components/auth/AuthButton'

export default function OtpVerification() {
  const [seconds, setSeconds] = useState(59); const [code, setCode] = useState(''); const navigate = useNavigate()
  useEffect(() => { if (!seconds) return; const timer = setInterval(() => setSeconds((value) => value - 1), 1000); return () => clearInterval(timer) }, [seconds])
  const resend = () => setSeconds(59)
  return <AuthLayout><div className="login-header"><div className="otp-badge">✦</div><h1>Verify your email</h1><p>Enter the 6-digit verification code we sent to your inbox.</p></div><form onSubmit={(event) => { event.preventDefault(); navigate('/reset-password') }}><OtpInput onComplete={setCode} /><p className="otp-note">Didn't receive a code? {seconds ? <span>Resend in 00:{String(seconds).padStart(2, '0')}</span> : <button type="button" onClick={resend}>Resend OTP</button>}</p><AuthButton type="submit" disabled={code.length !== 6}>Verify email</AuthButton></form><Link className="back-link" to="/login"><ArrowLeft size={15} />Back to login</Link></AuthLayout>
}

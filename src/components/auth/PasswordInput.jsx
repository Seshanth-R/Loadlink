import { useState } from 'react'
import { Eye, EyeOff, LockKeyhole } from 'lucide-react'

export default function PasswordInput({ label, id, className = '', ...props }) {
  const [visible, setVisible] = useState(false)
  return <div className={`input-group ${className}`}>{label && <label htmlFor={id}>{label}</label>}<div className="field"><LockKeyhole size={18} /><input id={id} type={visible ? 'text' : 'password'} {...props} /><button className="toggle-password" type="button" onClick={() => setVisible(!visible)} aria-label={visible ? 'Hide password' : 'Show password'}>{visible ? <EyeOff size={18} /> : <Eye size={18} />}</button></div></div>
}

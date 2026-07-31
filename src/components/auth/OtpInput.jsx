import { useRef, useState } from 'react'

export default function OtpInput({ onComplete }) {
  const [digits, setDigits] = useState(Array(6).fill(''))
  const refs = useRef([])
  const update = (index, value) => {
    const digit = value.replace(/\D/g, '').slice(-1)
    const next = [...digits]; next[index] = digit; setDigits(next)
    if (digit && index < 5) refs.current[index + 1]?.focus()
    if (digit && next.every(Boolean)) onComplete?.(next.join(''))
  }
  const keyDown = (index, event) => { if (event.key === 'Backspace' && !digits[index] && index > 0) refs.current[index - 1]?.focus() }
  return <div className="otp-row" aria-label="Six digit verification code">{digits.map((digit, index) => <input key={index} ref={(node) => { refs.current[index] = node }} value={digit} onChange={(event) => update(index, event.target.value)} onKeyDown={(event) => keyDown(index, event)} inputMode="numeric" maxLength="1" aria-label={`Verification digit ${index + 1}`} />)}</div>
}

import { forwardRef } from 'react'

const InputField = forwardRef(function InputField({ label, id, icon: Icon, className = '', ...props }, ref) {
  return <div className={`input-group ${className}`}><label htmlFor={id}>{label}</label><div className="field">{Icon && <Icon size={18} />}<input ref={ref} id={id} {...props} /></div></div>
})

export default InputField

import type { InputHTMLAttributes } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
}

export function Input({ label, className = '', id, ...props }: InputProps) {
  const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-')

  return (
    <label className="flex flex-col gap-1.5 text-sm text-zinc-300" htmlFor={inputId}>
      {label && <span>{label}</span>}
      <input
        id={inputId}
        className={`rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-zinc-100 placeholder:text-zinc-500 focus:border-violet-500 focus:outline-none ${className}`}
        {...props}
      />
    </label>
  )
}

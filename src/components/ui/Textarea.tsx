import type { TextareaHTMLAttributes } from 'react'

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
}

export function Textarea({ label, className = '', id, ...props }: TextareaProps) {
  const textareaId = id ?? label?.toLowerCase().replace(/\s+/g, '-')

  return (
    <label className="flex flex-col gap-1.5 text-sm text-zinc-300" htmlFor={textareaId}>
      {label && <span>{label}</span>}
      <textarea
        id={textareaId}
        className={`min-h-24 resize-y rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-zinc-100 placeholder:text-zinc-500 focus:border-violet-500 focus:outline-none ${className}`}
        {...props}
      />
    </label>
  )
}

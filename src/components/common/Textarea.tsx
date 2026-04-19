import { forwardRef, type TextareaHTMLAttributes } from 'react'

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string
  error?: string
  hint?: string
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, hint, className = '', id, ...props }, ref) => {
    const inputId = id ?? `textarea-${label.toLowerCase().replace(/\s+/g, '-')}`
    return (
      <div className="flex flex-col gap-1">
        <label htmlFor={inputId} className="text-sm font-medium text-[#0f1111]">
          {label}
        </label>
        <textarea
          ref={ref}
          id={inputId}
          rows={4}
          className={`w-full border rounded px-3 py-2 text-sm text-[#0f1111] placeholder:text-gray-400 transition-colors focus:outline-none focus:border-[#e77600] focus:ring-2 focus:ring-[#e77600]/30 bg-white resize-none ${
            error ? 'border-red-500 focus:border-red-500 focus:ring-red-200' : 'border-[#888c8c]'
          } ${className}`}
          {...props}
        />
        {error && (
          <p className="text-xs text-red-600 flex items-start gap-1">
            <svg className="w-3 h-3 shrink-0 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            {error}
          </p>
        )}
        {hint && !error && <p className="text-xs text-gray-500">{hint}</p>}
      </div>
    )
  }
)

Textarea.displayName = 'Textarea'
export default Textarea

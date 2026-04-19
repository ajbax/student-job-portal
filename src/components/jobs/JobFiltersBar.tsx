import { useForm } from 'react-hook-form'
import type { JobFilters } from '../../types'
import { JOB_TYPES } from '../../utils/constants'
import Button from '../common/Button'

interface JobFiltersBarProps {
  onFilter: (filters: JobFilters) => void
}

const typeOptions = ['', ...JOB_TYPES] as const
const typeLabels: Record<string, string> = {
  '': 'All types',
  'full-time': 'Full-time',
  'part-time': 'Part-time',
  'internship': 'Internship',
  'co-op': 'Co-op',
}

export default function JobFiltersBar({ onFilter }: JobFiltersBarProps) {
  const { register, handleSubmit, reset, watch } = useForm<JobFilters>()
  const selectedType = watch('type') ?? ''

  return (
    <form onSubmit={handleSubmit(onFilter)}>
      <div className="flex gap-2 mb-3">
        <div className="flex flex-1 border border-[#888c8c] rounded overflow-hidden focus-within:border-[#e77600] focus-within:ring-2 focus-within:ring-[#e77600]/30">
          <div className="flex items-center pl-3 text-gray-400">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
          </div>
          <input
            placeholder="Job title, company, or skill…"
            className="flex-1 px-2 py-2 text-sm text-[#0f1111] bg-white focus:outline-none placeholder:text-gray-400"
            {...register('search')}
          />
        </div>
        <div className="flex w-44 border border-[#888c8c] rounded overflow-hidden focus-within:border-[#e77600] focus-within:ring-2 focus-within:ring-[#e77600]/30">
          <div className="flex items-center pl-3 text-gray-400">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0zM19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
            </svg>
          </div>
          <input
            placeholder="Location"
            className="flex-1 px-2 py-2 text-sm text-[#0f1111] bg-white focus:outline-none placeholder:text-gray-400"
            {...register('location')}
          />
        </div>
        <Button type="submit" size="md">Search</Button>
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-xs text-[#565959] font-medium">Type:</span>
        {typeOptions.map((t) => (
          <label
            key={t}
            className={`flex items-center gap-1 px-2.5 py-1 rounded text-xs font-medium cursor-pointer border transition-colors select-none ${
              selectedType === t
                ? 'bg-[#232F3E] text-white border-[#232F3E]'
                : 'bg-white text-[#565959] border-[#d5d9d9] hover:border-[#888c8c]'
            }`}
          >
            <input type="radio" value={t} className="sr-only" {...register('type')} />
            {typeLabels[t]}
          </label>
        ))}
        <button
          type="button"
          onClick={() => { reset(); onFilter({}) }}
          className="text-xs text-[#0066c0] hover:text-[#c45500] hover:underline ml-1"
        >
          Clear all
        </button>
      </div>
    </form>
  )
}

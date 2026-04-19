import type { Application } from '../../types'

const STEPS: { key: Application['status'] | 'submitted'; label: string; desc: string }[] = [
  { key: 'submitted', label: 'Submitted', desc: 'Application received' },
  { key: 'pending', label: 'Pending', desc: 'Awaiting initial review' },
  { key: 'reviewed', label: 'Under Review', desc: 'Employer is reviewing' },
  { key: 'accepted', label: 'Accepted', desc: 'Offer extended!' },
]

const STATUS_ORDER: Record<Application['status'], number> = {
  pending: 1,
  reviewed: 2,
  accepted: 3,
  rejected: 3,
}

interface ApplicationTimelineProps {
  application: Application
}

export default function ApplicationTimeline({ application }: ApplicationTimelineProps) {
  const currentOrder = STATUS_ORDER[application.status]
  const isRejected = application.status === 'rejected'

  return (
    <div className="mt-3 pt-3 border-t border-[#f0f2f2]">
      <div className="flex items-start">
        {STEPS.map((step, i) => {
          const stepOrder = i
          const isDone = !isRejected && stepOrder <= currentOrder
          const isCurrent = !isRejected && stepOrder === currentOrder
          const isLast = i === STEPS.length - 1

          return (
            <div key={step.key} className="flex items-start flex-1">
              <div className="flex flex-col items-center">
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs font-bold transition-colors ${
                  isRejected && stepOrder >= currentOrder
                    ? 'border-[#d5d9d9] bg-white text-[#888c8c]'
                    : isDone
                    ? isCurrent
                      ? 'border-[#2CA5FF] bg-[#2CA5FF] text-white'
                      : 'border-green-500 bg-green-500 text-white'
                    : 'border-[#d5d9d9] bg-white text-[#888c8c]'
                }`}>
                  {isDone && !isCurrent ? (
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  ) : (
                    <span>{i + 1}</span>
                  )}
                </div>
                <p className={`text-[10px] mt-1 text-center leading-tight font-medium ${
                  isCurrent ? 'text-[#2CA5FF]' : isDone ? 'text-green-600' : 'text-[#888c8c]'
                }`}>
                  {step.label}
                </p>
              </div>
              {!isLast && (
                <div className={`h-0.5 flex-1 mt-3 mx-1 transition-colors ${
                  !isRejected && stepOrder < currentOrder ? 'bg-green-400' : 'bg-[#d5d9d9]'
                }`} />
              )}
            </div>
          )
        })}

        {isRejected && (
          <div className="flex flex-col items-center ml-1">
            <div className="w-6 h-6 rounded-full border-2 border-red-400 bg-red-400 flex items-center justify-center">
              <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <p className="text-[10px] mt-1 text-red-500 font-medium text-center">Rejected</p>
          </div>
        )}
      </div>
    </div>
  )
}

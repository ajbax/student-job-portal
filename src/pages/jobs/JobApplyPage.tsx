import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useState } from 'react'
import { applyToJob } from '../../services/jobService'
import Textarea from '../../components/common/Textarea'
import Button from '../../components/common/Button'

const schema = z.object({
  coverLetter: z.string().min(50, 'Cover letter must be at least 50 characters').optional(),
})

type FormValues = z.infer<typeof schema>

export default function JobApplyPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [serverError, setServerError] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  const onSubmit = async (data: FormValues) => {
    if (!id) return
    setServerError(null)
    try {
      await applyToJob(id, data)
      setSubmitted(true)
    } catch {
      setServerError('Unable to submit application. You may have already applied to this position.')
    }
  }

  if (submitted) {
    return (
      <div className="min-h-[calc(100vh-93px)] flex items-center justify-center px-4 bg-[#f2f3f3]">
        <div className="bg-white border border-[#d5d9d9] rounded-lg p-8 max-w-md w-full text-center shadow-sm">
          <div className="w-14 h-14 rounded-full bg-green-100 border-2 border-green-400 flex items-center justify-center mx-auto mb-4">
            <svg className="w-7 h-7 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
          </div>
          <h1 className="text-xl font-bold text-[#0f1111] mb-2">Application submitted</h1>
          <p className="text-[#565959] text-sm mb-1">Order placed · {new Date().toLocaleDateString()}</p>
          <p className="text-[#565959] text-sm mb-6 leading-relaxed">
            Your application is now pending review. You'll receive an email update when the employer responds.
          </p>
          <div className="flex flex-col gap-2">
            <Button onClick={() => navigate('/applications')} size="lg" className="w-full">
              View your applications
            </Button>
            <Button variant="secondary" onClick={() => navigate('/jobs')} size="lg" className="w-full">
              Continue browsing jobs
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="bg-[#232F3E] px-4 py-5">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-lg font-bold text-white">Apply for position</h1>
          <p className="text-gray-400 text-xs mt-0.5">Complete your application below</p>
        </div>
      </div>

      <div className="bg-white border-b border-[#d5d9d9]">
        <div className="max-w-7xl mx-auto px-4 py-2">
          <nav className="text-xs text-[#565959] flex items-center gap-1">
            <Link to="/jobs" className="text-[#0066c0] hover:underline">Jobs</Link>
            <span>›</span>
            <Link to={`/jobs/${id}`} className="text-[#0066c0] hover:underline">Job details</Link>
            <span>›</span>
            <span>Apply</span>
          </nav>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-6">
        <div className="bg-white border border-[#d5d9d9] rounded overflow-hidden">
          <div className="bg-[#fffbf0] border-b border-[#e6a817] px-5 py-4 flex items-start gap-3">
            <svg className="w-5 h-5 text-[#FF9900] shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            <div>
              <p className="text-sm font-semibold text-[#0f1111]">Review before submitting</p>
              <p className="text-xs text-[#565959] mt-0.5">Applications cannot be edited after submission. Make sure your details are correct.</p>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="p-5 space-y-4">
            <Textarea
              label="Cover letter (optional)"
              placeholder="Introduce yourself and explain why you're a great fit for this role. Highlight relevant experience, skills, or accomplishments…"
              rows={8}
              error={errors.coverLetter?.message}
              hint="A strong cover letter significantly improves your chances. Minimum 50 characters if provided."
              {...register('coverLetter')}
            />

            {serverError && (
              <div className="bg-red-50 border border-red-300 text-red-700 px-3 py-2 rounded text-sm">
                {serverError}
              </div>
            )}

            <div className="flex gap-3 pt-2 border-t border-[#e7e7e7]">
              <Button type="submit" isLoading={isSubmitting} size="lg">
                Submit application
              </Button>
              <Button type="button" variant="secondary" size="lg" onClick={() => navigate(`/jobs/${id}`)}>
                Cancel
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

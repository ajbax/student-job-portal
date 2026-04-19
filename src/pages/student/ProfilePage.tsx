import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { getProfile, updateProfile } from '../../services/studentService'
import { useAuth } from '../../context/AuthContext'
import Input from '../../components/common/Input'
import Button from '../../components/common/Button'
import { logger } from '../../utils/logger'

const schema = z.object({
  firstName: z.string().min(1, 'Required'),
  lastName: z.string().min(1, 'Required'),
  program: z.string().min(1, 'Required'),
  graduationYear: z.number().int(),
  skills: z.string(),
})

type FormValues = z.infer<typeof schema>

export default function ProfilePage() {
  const { user } = useAuth()
  const [serverMessage, setServerMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  useEffect(() => {
    getProfile()
      .then((res) => {
        const p = res.data
        reset({ firstName: p.firstName, lastName: p.lastName, program: p.program, graduationYear: p.graduationYear, skills: p.skills.join(', ') })
      })
      .catch((err) => logger.error('Failed to load profile', err))
  }, [reset])

  const onSubmit = async (data: FormValues) => {
    setServerMessage(null)
    try {
      await updateProfile({ ...data, skills: data.skills.split(',').map((s) => s.trim()).filter(Boolean) })
      setServerMessage({ type: 'success', text: 'Your changes have been saved.' })
      reset(data)
    } catch {
      setServerMessage({ type: 'error', text: 'Unable to save changes. Please try again.' })
    }
  }

  return (
    <div>
      <div className="bg-[#232F3E] px-4 py-5">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-lg font-bold text-white">Account settings</h1>
          <p className="text-gray-400 text-xs mt-0.5">Manage your profile information</p>
        </div>
      </div>

      <div className="bg-white border-b border-[#d5d9d9]">
        <div className="max-w-7xl mx-auto px-4 py-2">
          <nav className="text-xs text-[#565959] flex items-center gap-1">
            <Link to="/" className="text-[#0066c0] hover:underline">Home</Link>
            <span>›</span>
            <Link to="/dashboard" className="text-[#0066c0] hover:underline">Dashboard</Link>
            <span>›</span>
            <span>Profile</span>
          </nav>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="flex gap-6 items-start">
          {/* Form */}
          <div className="flex-1 bg-white border border-[#d5d9d9] rounded overflow-hidden">
            <div className="bg-[#f7f8f8] border-b border-[#d5d9d9] px-5 py-3">
              <h2 className="text-sm font-bold text-[#0f1111]">Personal information</h2>
            </div>
            <form onSubmit={handleSubmit(onSubmit)} className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Input label="First name" error={errors.firstName?.message} {...register('firstName')} />
                <Input label="Last name" error={errors.lastName?.message} {...register('lastName')} />
              </div>
              <Input label="Program" placeholder="e.g. Computer Science" error={errors.program?.message} {...register('program')} />
              <Input label="Graduation year" type="number" error={errors.graduationYear?.message} {...register('graduationYear', { valueAsNumber: true })} />
              <Input
                label="Skills"
                placeholder="React, TypeScript, Python, SQL…"
                hint="Enter skills separated by commas"
                error={errors.skills?.message}
                {...register('skills')}
              />

              {serverMessage && (
                <div className={`flex items-center gap-2 px-3 py-2 rounded text-sm border ${
                  serverMessage.type === 'success'
                    ? 'bg-green-50 border-green-300 text-green-700'
                    : 'bg-red-50 border-red-300 text-red-700'
                }`}>
                  {serverMessage.text}
                </div>
              )}

              <div className="flex items-center gap-3 pt-1 border-t border-[#e7e7e7]">
                <Button type="submit" isLoading={isSubmitting} disabled={!isDirty}>
                  Save changes
                </Button>
                {isDirty && (
                  <Button type="button" variant="secondary" onClick={() => reset()}>
                    Cancel
                  </Button>
                )}
              </div>
            </form>
          </div>

          {/* Sidebar */}
          <aside className="w-56 shrink-0 hidden md:block space-y-3">
            <div className="bg-white border border-[#d5d9d9] rounded p-4">
              <div className="flex items-center gap-3 mb-3 pb-3 border-b border-[#e7e7e7]">
                <div className="w-10 h-10 rounded-full bg-[#FF9900] flex items-center justify-center text-[#232F3E] font-bold">
                  {user?.firstName?.[0]}
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#0f1111]">{user?.firstName}</p>
                  <p className="text-xs text-[#565959]">Student</p>
                </div>
              </div>
              <ul className="space-y-1.5 text-xs">
                <li><Link to="/dashboard" className="text-[#0066c0] hover:underline">Dashboard</Link></li>
                <li><Link to="/applications" className="text-[#0066c0] hover:underline">My applications</Link></li>
                <li><Link to="/jobs" className="text-[#0066c0] hover:underline">Browse jobs</Link></li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}

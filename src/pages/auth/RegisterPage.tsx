import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { register as registerService } from '../../services/authService'
import { useAuth } from '../../context/AuthContext'
import Input from '../../components/common/Input'
import Button from '../../components/common/Button'

const schema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Enter a valid email'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  studentId: z.string().min(1, 'Student ID is required'),
  program: z.string().min(1, 'Program is required'),
  graduationYear: z
    .number()
    .int()
    .min(new Date().getFullYear(), 'Enter a valid graduation year'),
})

type FormValues = z.infer<typeof schema>

export default function RegisterPage() {
  const { setUser } = useAuth()
  const navigate = useNavigate()
  const [serverError, setServerError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  const onSubmit = async (data: FormValues) => {
    setServerError(null)
    try {
      const res = await registerService(data)
      setUser(res.data.user)
      navigate('/dashboard', { replace: true })
    } catch {
      setServerError('Registration failed. This email may already be in use.')
    }
  }

  return (
    <div className="min-h-[calc(100vh-93px)] flex items-start justify-center px-4 py-8 bg-[#F1F1F1]">
      <div className="w-full max-w-lg">
        <div className="bg-white border border-[#d5d9d9] rounded-lg shadow-sm overflow-hidden">
          {/* Header */}
          <div className="bg-[#2CA5FF] px-6 py-4">
            <h1 className="text-lg font-bold text-white">Create your Student account</h1>
            <p className="text-white/80 text-xs mt-0.5">
              Already have an account?{' '}
              <Link to="/login" className="text-[#F1F1F1] font-semibold hover:underline">Sign in</Link>
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
            <div>
              <p className="text-xs font-semibold text-[#565959] uppercase tracking-wide mb-3">Personal information</p>
              <div className="grid grid-cols-2 gap-3">
                <Input
                  label="First name"
                  autoComplete="given-name"
                  placeholder="Alex"
                  error={errors.firstName?.message}
                  {...register('firstName')}
                />
                <Input
                  label="Last name"
                  autoComplete="family-name"
                  placeholder="Smith"
                  error={errors.lastName?.message}
                  {...register('lastName')}
                />
              </div>
            </div>

            <div className="border-t border-[#e7e7e7] pt-4">
              <p className="text-xs font-semibold text-[#565959] uppercase tracking-wide mb-3">Sign-in credentials</p>
              <div className="space-y-3">
                <Input
                  label="Email address"
                  type="email"
                  autoComplete="email"
                  placeholder="you@university.edu"
                  error={errors.email?.message}
                  {...register('email')}
                />
                <Input
                  label="Password"
                  type="password"
                  autoComplete="new-password"
                  placeholder="At least 8 characters"
                  error={errors.password?.message}
                  {...register('password')}
                />
              </div>
            </div>

            <div className="border-t border-[#e7e7e7] pt-4">
              <p className="text-xs font-semibold text-[#565959] uppercase tracking-wide mb-3">Academic information</p>
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <Input
                    label="Student ID"
                    placeholder="e.g. 20241234"
                    error={errors.studentId?.message}
                    {...register('studentId')}
                  />
                  <Input
                    label="Graduation year"
                    type="number"
                    placeholder={String(new Date().getFullYear() + 1)}
                    error={errors.graduationYear?.message}
                    {...register('graduationYear', { valueAsNumber: true })}
                  />
                </div>
                <Input
                  label="Program"
                  placeholder="e.g. Computer Science"
                  error={errors.program?.message}
                  {...register('program')}
                />
              </div>
            </div>

            {serverError && (
              <div className="bg-red-50 border border-red-300 text-red-700 px-3 py-2 rounded text-sm">
                {serverError}
              </div>
            )}

            <div className="border-t border-[#e7e7e7] pt-4">
              <Button type="submit" isLoading={isSubmitting} size="lg" className="w-full">
                Create your Student account
              </Button>
              <p className="text-xs text-[#565959] mt-3 leading-relaxed">
                By creating an account, you agree to our{' '}
                <span className="text-[#0066c0] cursor-pointer hover:underline">Terms of Service</span>
                {' '}and{' '}
                <span className="text-[#0066c0] cursor-pointer hover:underline">Privacy Notice</span>.
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

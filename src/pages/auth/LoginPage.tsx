import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useState } from 'react'
import { login } from '../../services/authService'
import { useAuth } from '../../context/AuthContext'
import Input from '../../components/common/Input'
import Button from '../../components/common/Button'

const schema = z.object({
  email: z.string().email('Enter a valid email'),
  password: z.string().min(1, 'Password is required'),
})

type FormValues = z.infer<typeof schema>

export default function LoginPage() {
  const { setUser } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = (location.state as { from?: string })?.from ?? '/dashboard'
  const [serverError, setServerError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  const onSubmit = async (data: FormValues) => {
    setServerError(null)
    try {
      const res = await login(data)
      setUser(res.data.user)
      navigate(from, { replace: true })
    } catch {
      setServerError('Invalid email or password. Please try again.')
    }
  }

  return (
    <div className="min-h-[calc(100vh-93px)] flex items-center justify-center px-4 py-10 bg-[#F1F1F1]">
      <div className="w-full max-w-sm">
        <div className="bg-white border border-[#d5d9d9] rounded-lg p-6 shadow-sm">
          <h1 className="text-xl font-bold text-[#0f1111] mb-1">Sign in</h1>
          <p className="text-sm text-[#565959] mb-5">New to the portal?{' '}
            <Link to="/register" className="text-[#0066c0] hover:text-[#1a8fd4] hover:underline font-medium">
              Create your Student account
            </Link>
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
            <Input
              label="Email"
              type="email"
              autoComplete="email"
              placeholder="you@university.edu"
              error={errors.email?.message}
              {...register('email')}
            />
            <Input
              label="Password"
              type="password"
              autoComplete="current-password"
              placeholder="••••••••"
              error={errors.password?.message}
              {...register('password')}
            />

            {serverError && (
              <div className="bg-red-50 border border-red-300 text-red-700 px-3 py-2 rounded text-sm">
                {serverError}
              </div>
            )}

            <Button type="submit" isLoading={isSubmitting} size="lg" className="w-full mt-1">
              Sign in
            </Button>
          </form>

          <div className="mt-4 pt-4 border-t border-[#e7e7e7] text-xs text-[#565959]">
            By signing in, you agree to our{' '}
            <span className="text-[#0066c0] cursor-pointer hover:underline">Terms of Service</span>
            {' '}and{' '}
            <span className="text-[#0066c0] cursor-pointer hover:underline">Privacy Notice</span>.
          </div>
        </div>

        <div className="mt-4 bg-white border border-[#d5d9d9] rounded-lg p-4 shadow-sm text-sm">
          <p className="font-semibold text-[#0f1111] mb-1">New to Student Job Portal?</p>
          <p className="text-[#565959] text-xs mb-3">Create an account to start applying to positions and track your applications.</p>
          <Link to="/register">
            <Button variant="secondary" size="md" className="w-full">
              Create your Student account
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}

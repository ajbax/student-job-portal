import { http, HttpResponse, delay } from 'msw'
import { API_BASE_URL } from '../utils/constants'
import {
  DEMO_USER,
  DEMO_STUDENT,
  MOCK_JOBS,
  MOCK_APPLICATIONS,
  APPLIED_JOB_IDS,
} from './data'
import type { Job, Application } from '../types'

let currentUser = DEMO_USER
let isLoggedIn = false
let studentProfile = { ...DEMO_STUDENT }
const applications: Application[] = [...MOCK_APPLICATIONS]

const url = (path: string) => `${API_BASE_URL}${path}`

export const handlers = [
  // Auth
  http.post(url('/auth/login'), async ({ request }) => {
    await delay(400)
    const body = await request.json() as { email: string; password: string }
    if (body.email === 'demo@student.edu' && body.password === 'password123') {
      isLoggedIn = true
      return HttpResponse.json({ user: currentUser })
    }
    return HttpResponse.json({ message: 'Invalid credentials' }, { status: 401 })
  }),

  http.post(url('/auth/register'), async ({ request }) => {
    await delay(500)
    const body = await request.json() as typeof DEMO_USER & { firstName: string; lastName: string }
    currentUser = { id: 'user-new', email: body.email, firstName: body.firstName, lastName: body.lastName }
    isLoggedIn = true
    return HttpResponse.json({ user: currentUser })
  }),

  http.post(url('/auth/logout'), async () => {
    await delay(200)
    isLoggedIn = false
    return HttpResponse.json({ ok: true })
  }),

  http.get(url('/auth/me'), async () => {
    await delay(300)
    if (!isLoggedIn) return HttpResponse.json({ message: 'Unauthorized' }, { status: 401 })
    return HttpResponse.json(currentUser)
  }),

  // Jobs
  http.get(url('/jobs'), async ({ request }) => {
    await delay(500)
    const { searchParams } = new URL(request.url)
    const search = searchParams.get('search')?.toLowerCase() ?? ''
    const type = searchParams.get('type') ?? ''
    const location = searchParams.get('location')?.toLowerCase() ?? ''
    const page = parseInt(searchParams.get('page') ?? '1', 10)
    const limit = parseInt(searchParams.get('limit') ?? '9', 10)

    let filtered = MOCK_JOBS.filter((job) => {
      const matchesSearch =
        !search ||
        job.title.toLowerCase().includes(search) ||
        job.company.toLowerCase().includes(search) ||
        job.requirements.some((r) => r.toLowerCase().includes(search))
      const matchesType = !type || job.type === type
      const matchesLocation = !location || job.location.toLowerCase().includes(location)
      return matchesSearch && matchesType && matchesLocation
    })

    const total = filtered.length
    const totalPages = Math.ceil(total / limit)
    const items = filtered.slice((page - 1) * limit, page * limit)

    return HttpResponse.json({ items, total, page, totalPages, limit })
  }),

  http.get(url('/jobs/:id'), async ({ params }) => {
    await delay(300)
    const job = MOCK_JOBS.find((j) => j.id === params.id)
    if (!job) return HttpResponse.json({ message: 'Not found' }, { status: 404 })
    return HttpResponse.json(job)
  }),

  http.post(url('/jobs/:id/apply'), async ({ params }) => {
    await delay(600)
    if (!isLoggedIn) return HttpResponse.json({ message: 'Unauthorized' }, { status: 401 })
    const jobId = params.id as string
    if (APPLIED_JOB_IDS.has(jobId)) {
      return HttpResponse.json({ message: 'Already applied' }, { status: 409 })
    }
    const job = MOCK_JOBS.find((j) => j.id === jobId)
    const newApp: Application = {
      id: `app-${Date.now()}`,
      studentId: currentUser.id,
      jobId,
      status: 'pending',
      submittedAt: new Date().toISOString(),
      job: job ?? undefined,
    }
    applications.push(newApp)
    APPLIED_JOB_IDS.add(jobId)
    return HttpResponse.json(newApp)
  }),

  // Student
  http.get(url('/student/profile'), async () => {
    await delay(300)
    if (!isLoggedIn) return HttpResponse.json({ message: 'Unauthorized' }, { status: 401 })
    return HttpResponse.json(studentProfile)
  }),

  http.put(url('/student/profile'), async ({ request }) => {
    await delay(400)
    if (!isLoggedIn) return HttpResponse.json({ message: 'Unauthorized' }, { status: 401 })
    const body = await request.json() as Partial<typeof studentProfile>
    studentProfile = { ...studentProfile, ...body }
    return HttpResponse.json(studentProfile)
  }),

  http.get(url('/student/applications'), async () => {
    await delay(400)
    if (!isLoggedIn) return HttpResponse.json({ message: 'Unauthorized' }, { status: 401 })
    return HttpResponse.json(applications)
  }),

  // Recommendations
  http.get(url('/student/recommendations'), async () => {
    await delay(350)
    if (!isLoggedIn) return HttpResponse.json({ message: 'Unauthorized' }, { status: 401 })
    const skills = studentProfile.skills.map((s) => s.toLowerCase())
    const scored = MOCK_JOBS
      .filter((job) => !APPLIED_JOB_IDS.has(job.id))
      .map((job) => {
        const matches = job.requirements.filter((r) =>
          skills.some((s) => r.toLowerCase().includes(s) || s.includes(r.toLowerCase()))
        ).length
        return { job, score: matches / job.requirements.length }
      })
      .filter(({ score }) => score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 4)
      .map(({ job, score }) => ({ ...job, matchScore: Math.round(score * 100) } as Job & { matchScore: number }))
    return HttpResponse.json(scored)
  }),
]

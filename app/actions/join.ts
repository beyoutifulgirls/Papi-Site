'use server'

import { db } from '@/lib/db'
import { members } from '@/lib/db/schema'

export type JoinState = {
  status: 'idle' | 'success' | 'error'
  message: string
}

export async function joinClub(
  _prevState: JoinState,
  formData: FormData,
): Promise<JoinState> {
  const girlName = String(formData.get('girlName') ?? '').trim()
  const ageRaw = String(formData.get('age') ?? '').trim()
  const parentName = String(formData.get('parentName') ?? '').trim()
  const parentEmail = String(formData.get('parentEmail') ?? '').trim()
  const city = String(formData.get('city') ?? '').trim()
  const interests = String(formData.get('interests') ?? '').trim()

  const age = Number.parseInt(ageRaw, 10)

  if (!girlName || !parentName || !parentEmail) {
    return { status: 'error', message: 'Please fill in all required fields.' }
  }

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(parentEmail)
  if (!emailOk) {
    return { status: 'error', message: 'Please enter a valid parent email address.' }
  }

  if (!Number.isFinite(age) || age < 8 || age > 13) {
    return { status: 'error', message: 'Please enter an age between 8 and 13.' }
  }

  try {
    await db.insert(members).values({
      girlName,
      age,
      parentName,
      parentEmail,
      city: city || null,
      interests: interests || null,
    })

    return {
      status: 'success',
      message: `Yay! Welcome to the club, ${girlName}! We'll be in touch soon.`,
    }
  } catch (error) {
    console.log('[v0] joinClub error:', error)
    return {
      status: 'error',
      message: 'Something went wrong on our end. Please try again in a moment.',
    }
  }
}

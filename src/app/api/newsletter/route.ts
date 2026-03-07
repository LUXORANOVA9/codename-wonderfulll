import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { email, name } = body

    if (!email) {
      return NextResponse.json(
        { success: false, error: 'Email is required' },
        { status: 400 }
      )
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid email address' },
        { status: 400 }
      )
    }

    // Check if already subscribed
    const existing = await db.subscriber.findUnique({
      where: { email },
    })

    if (existing) {
      if (existing.active) {
        return NextResponse.json({
          success: true,
          message: 'You are already subscribed to our updates!',
        })
      } else {
        // Reactivate subscription
        await db.subscriber.update({
          where: { email },
          data: { active: true, name: name || null },
        })
        return NextResponse.json({
          success: true,
          message: 'Welcome back! Your subscription has been reactivated.',
        })
      }
    }

    // Create new subscriber
    await db.subscriber.create({
      data: {
        email,
        name: name || null,
        active: true,
      },
    })

    return NextResponse.json({
      success: true,
      message: 'Thank you for subscribing! You will receive updates about Shree Tisai Grand.',
    })
  } catch (error) {
    console.error('Newsletter subscription error:', error)
    return NextResponse.json(
      { success: false, error: 'Something went wrong. Please try again.' },
      { status: 500 }
    )
  }
}

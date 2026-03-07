import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    
    const {
      name,
      phone,
      email,
      message,
      unitType,
      budget,
      timeline,
      purpose,
      source,
      utmSource,
      utmMedium,
      utmCampaign,
    } = body

    // Validate required fields
    if (!name || !phone) {
      return NextResponse.json(
        { success: false, error: 'Name and phone are required' },
        { status: 400 }
      )
    }

    // Validate phone format (Indian mobile number)
    const phoneRegex = /^[6-9]\d{9}$/
    const cleanPhone = phone.replace(/\D/g, '')
    if (!phoneRegex.test(cleanPhone)) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid 10-digit Indian mobile number' },
        { status: 400 }
      )
    }

    // Calculate lead score
    let leadScore = 0
    if (unitType) leadScore += 10
    if (budget) leadScore += 10
    if (timeline) leadScore += 15
    if (purpose === 'self-use') leadScore += 15
    if (purpose === 'investment') leadScore += 20
    if (email) leadScore += 5

    // Create lead in database
    const lead = await db.lead.create({
      data: {
        name,
        phone: cleanPhone,
        email: email || null,
        message: message || null,
        unitType: unitType || null,
        budget: budget || null,
        timeline: timeline || null,
        purpose: purpose || null,
        source: source || 'website',
        utmSource: utmSource || null,
        utmMedium: utmMedium || null,
        utmCampaign: utmCampaign || null,
        leadScore,
        status: 'new',
      },
    })

    // In production, you would send notifications here:
    // - Send WhatsApp message via WhatsApp Business API
    // - Send email notification to sales team
    // - Send auto-reply email to user
    // - Add to CRM

    return NextResponse.json({
      success: true,
      message: 'Thank you for your inquiry! Our team will contact you shortly.',
      leadId: lead.id,
    })
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      { success: false, error: 'Something went wrong. Please try again.' },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json(
    { success: false, error: 'Method not allowed' },
    { status: 405 }
  )
}

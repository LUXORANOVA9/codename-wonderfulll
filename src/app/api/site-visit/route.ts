import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

// Available time slots
const TIME_SLOTS = [
  { value: '10:00', label: '10:00 AM' },
  { value: '11:00', label: '11:00 AM' },
  { value: '12:00', label: '12:00 PM' },
  { value: '14:00', label: '2:00 PM' },
  { value: '15:00', label: '3:00 PM' },
  { value: '16:00', label: '4:00 PM' },
  { value: '17:00', label: '5:00 PM' },
  { value: '18:00', label: '6:00 PM' },
]

// GET available slots for a date
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const date = searchParams.get('date')
  
  if (!date) {
    // Return available time slots
    return NextResponse.json({
      success: true,
      timeSlots: TIME_SLOTS,
    })
  }
  
  try {
    // Get bookings for the date
    const startOfDay = new Date(date)
    startOfDay.setHours(0, 0, 0, 0)
    const endOfDay = new Date(date)
    endOfDay.setHours(23, 59, 59, 999)
    
    const bookings = await db.siteVisit.findMany({
      where: {
        visitDate: {
          gte: startOfDay,
          lte: endOfDay,
        },
        status: {
          not: 'cancelled',
        },
      },
      select: {
        timeSlot: true,
      },
    })
    
    // Count bookings per slot (max 3 per slot)
    const slotCounts: Record<string, number> = {}
    bookings.forEach((b) => {
      slotCounts[b.timeSlot] = (slotCounts[b.timeSlot] || 0) + 1
    })
    
    // Mark slots as available or full
    const availableSlots = TIME_SLOTS.map((slot) => ({
      ...slot,
      available: (slotCounts[slot.value] || 0) < 3,
      bookings: slotCounts[slot.value] || 0,
    }))
    
    return NextResponse.json({
      success: true,
      date,
      slots: availableSlots,
    })
  } catch (error) {
    console.error('Error fetching available slots:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch available slots' },
      { status: 500 }
    )
  }
}

// POST - Book a site visit
export async function POST(request: Request) {
  try {
    const body = await request.json()
    
    const {
      name,
      phone,
      email,
      visitDate,
      timeSlot,
      visitorCount,
      unitPreference,
      specialRequests,
    } = body

    // Validate required fields
    if (!name || !phone || !visitDate || !timeSlot) {
      return NextResponse.json(
        { success: false, error: 'Name, phone, date, and time slot are required' },
        { status: 400 }
      )
    }

    // Validate phone format
    const phoneRegex = /^[6-9]\d{9}$/
    const cleanPhone = phone.replace(/\D/g, '')
    if (!phoneRegex.test(cleanPhone)) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid 10-digit Indian mobile number' },
        { status: 400 }
      )
    }

    // Validate time slot
    const validSlots = TIME_SLOTS.map((s) => s.value)
    if (!validSlots.includes(timeSlot)) {
      return NextResponse.json(
        { success: false, error: 'Invalid time slot selected' },
        { status: 400 }
      )
    }

    // Validate date (must be today or future)
    const bookingDate = new Date(visitDate)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    
    if (bookingDate < today) {
      return NextResponse.json(
        { success: false, error: 'Please select a future date' },
        { status: 400 }
      )
    }

    // Check if Sunday
    if (bookingDate.getDay() === 0) {
      return NextResponse.json(
        { success: false, error: 'Site visits are not available on Sundays' },
        { status: 400 }
      )
    }

    // Check slot availability (max 3 per slot)
    const startOfDay = new Date(visitDate)
    startOfDay.setHours(0, 0, 0, 0)
    const endOfDay = new Date(visitDate)
    endOfDay.setHours(23, 59, 59, 999)
    
    const existingBookings = await db.siteVisit.count({
      where: {
        visitDate: {
          gte: startOfDay,
          lte: endOfDay,
        },
        timeSlot,
        status: {
          not: 'cancelled',
        },
      },
    })
    
    if (existingBookings >= 3) {
      return NextResponse.json(
        { success: false, error: 'This time slot is fully booked. Please select another slot.' },
        { status: 400 }
      )
    }

    // Create booking
    const siteVisit = await db.siteVisit.create({
      data: {
        name,
        phone: cleanPhone,
        email: email || null,
        visitDate: bookingDate,
        timeSlot,
        visitorCount: visitorCount || 2,
        unitPreference: unitPreference || null,
        specialRequests: specialRequests || null,
        status: 'scheduled',
      },
    })

    // In production, you would:
    // 1. Send confirmation email
    // 2. Send WhatsApp confirmation
    // 3. Add to calendar
    // 4. Notify sales team

    return NextResponse.json({
      success: true,
      message: 'Your site visit has been scheduled successfully!',
      booking: {
        id: siteVisit.id,
        date: visitDate,
        timeSlot,
        name,
      },
    })
  } catch (error) {
    console.error('Site visit booking error:', error)
    return NextResponse.json(
      { success: false, error: 'Something went wrong. Please try again.' },
      { status: 500 }
    )
  }
}

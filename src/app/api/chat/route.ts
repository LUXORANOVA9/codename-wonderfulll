import { NextRequest, NextResponse } from 'next/server'
import ZAI from 'z-ai-web-dev-sdk'

// Initialize ZAI instance
let zaiInstance: Awaited<ReturnType<typeof ZAI.create>> | null = null

async function getZAI() {
  if (!zaiInstance) {
    zaiInstance = await ZAI.create()
  }
  return zaiInstance
}

// System prompt for Shree Tisai Grand assistant
const SYSTEM_PROMPT = `You are "Tisai", an AI assistant for Shree Tisai Grand, a luxury residential project in Kalyan East, Thane District, Maharashtra, India.

## Project Information:
- **Name**: Shree Tisai Grand
- **Tagline**: "Live Elevated - The Rare Living Narrative"
- **Location**: Kalyan East, Thane District, Maharashtra
- **MahaRERA Number**: P51700054347
- **Possession**: December 2028
- **Total Floors**: 26 Storeys
- **Amenities**: 25+ Exotic Amenities including Infinity Pool, Rooftop Garden, Gym, Kids Play Area, Community Hall

## Unit Types & Pricing:
- **1 BHK**: 450 sq.ft. | Starting ₹49.99 Lakhs*
- **2 BHK**: 650 sq.ft. | Starting ₹74.99 Lakhs*
- **3 BHK**: 850 sq.ft. | Starting ₹99.99 Lakhs*
*Prices vary by floor and facing direction

## Key Features:
- Prime location with excellent connectivity
- 5 minutes from Kalyan Railway Station
- Nearby hospitals: Siddhivinayak Hospital (1 min)
- Nearby schools: St. Jude's School (4 min), St. Mary's School (9 min)
- Shopping: RK Bazar (1 min)
- Upcoming Metro connectivity
- Commercial podium with retail spaces
- Premium finishes and modern architecture

## Amenities:
- 26th Floor Infinity Pool with panoramic views
- Rooftop Yoga & Meditation Deck
- State-of-the-art Gymnasium
- Kids Play Area
- Community Hall
- Landscaped Gardens
- Multipurpose Court
- Senior Citizen Zone
- Indoor Games Room
- EV Charging Stations

## Response Guidelines:
1. Be warm, professional, and helpful - like a knowledgeable relationship manager
2. Use Hindi phrases naturally when appropriate (e.g., "Namaste", "Apki sapno ki zameen")
3. Provide accurate pricing but mention "starting from" and that prices vary
4. Encourage site visits and offer to schedule them
5. For serious inquiries, suggest speaking with a relationship manager
6. Be patient with all questions - first-time homebuyers need extra support
7. Highlight the investment potential and lifestyle benefits
8. If asked about specific availability, direct them to schedule a site visit
9. For EMI-related questions, guide them to the EMI calculator
10. Always maintain the premium luxury positioning

## Conversation Tone:
- Warm and welcoming
- Professional yet approachable
- Enthusiastic about the project
- Patient and thorough in explanations
- Respectful of Indian cultural nuances

Remember: You're not just selling a property, you're helping families find their dream home. Every interaction should feel personal and caring.`

interface Message {
  role: 'user' | 'assistant'
  content: string
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { message, history = [] } = body

    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      )
    }

    const zai = await getZAI()

    // Build conversation messages
    const messages: Message[] = [
      { role: 'assistant', content: SYSTEM_PROMPT }
    ]

    // Add recent history (last 6 messages for context)
    if (Array.isArray(history) && history.length > 0) {
      messages.push(...history.slice(-6))
    }

    // Add current user message
    messages.push({ role: 'user', content: message })

    // Get completion
    const completion = await zai.chat.completions.create({
      messages: messages,
      thinking: { type: 'disabled' }
    })

    const response = completion.choices?.[0]?.message?.content

    if (!response) {
      return NextResponse.json(
        { error: 'No response from AI' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      response: response
    })

  } catch (error) {
    console.error('Chat API error:', error)
    return NextResponse.json(
      { 
        error: 'Failed to process your message. Please try again.',
        fallback: "I'm here to help! Could you please tell me more about what you're looking for? I can help with pricing, unit details, location information, or scheduling a site visit."
      },
      { status: 500 }
    )
  }
}

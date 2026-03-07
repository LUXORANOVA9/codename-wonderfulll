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

// Design data for Shree Tisai Grand
const DESIGN_DATA = {
  unitTypes: {
    '1BHK': { area: 450, rooms: ['living', 'bedroom', 'kitchen', 'bathroom'] },
    '2BHK': { area: 650, rooms: ['living', 'master', 'bedroom2', 'kitchen', 'bathroom'] },
    '3BHK': { area: 850, rooms: ['living', 'master', 'bedroom2', 'bedroom3', 'kitchen', 'bathroom'] }
  },
  styles: {
    modern: { colors: ['#FFFFFF', '#2C3E50', '#3498DB'], materials: ['marble', 'glass', 'steel'], furniture: 'minimal' },
    minimal: { colors: ['#F5F5F5', '#333333', '#FFFFFF'], materials: ['wood', 'concrete', 'fabric'], furniture: 'functional' },
    classic: { colors: ['#F5E6D3', '#8B4513', '#D2691E'], materials: ['teak', 'brass', 'silk'], furniture: 'ornate' },
    indian: { colors: ['#FFF8E7', '#C41E3A', '#FFD700'], materials: ['sheesham', 'copper', 'cotton'], furniture: 'ethnic' }
  },
  materials: {
    flooring: [
      { id: 'marble', name: 'Italian Marble', price: 350, unit: 'sq.ft' },
      { id: 'vitrified', name: 'Vitrified Tiles', price: 120, unit: 'sq.ft' },
      { id: 'wood', name: 'Engineered Wood', price: 280, unit: 'sq.ft' },
      { id: 'granite', name: 'Granite', price: 200, unit: 'sq.ft' }
    ],
    walls: [
      { id: 'paint', name: 'Premium Paint', price: 35, unit: 'sq.ft' },
      { id: 'wallpaper', name: 'Designer Wallpaper', price: 150, unit: 'sq.ft' },
      { id: 'texture', name: 'Textured Finish', price: 80, unit: 'sq.ft' }
    ]
  },
  furniture: {
    living: [
      { id: 'sofa-set', name: 'Sofa Set (3+2)', price: 85000 },
      { id: 'center-table', name: 'Center Table', price: 25000 },
      { id: 'tv-unit', name: 'TV Unit', price: 45000 },
      { id: 'showcase', name: 'Wall Showcase', price: 35000 }
    ],
    bedroom: [
      { id: 'king-bed', name: 'King Size Bed', price: 75000 },
      { id: 'wardrobe', name: 'Sliding Wardrobe', price: 95000 },
      { id: 'dressing', name: 'Dressing Table', price: 35000 },
      { id: 'bedside', name: 'Bedside Tables (2)', price: 20000 }
    ],
    kitchen: [
      { id: 'modular-kitchen', name: 'Modular Kitchen', price: 250000 },
      { id: 'chimney', name: 'Designer Chimney', price: 35000 },
      { id: 'hob', name: 'Built-in Hob', price: 25000 }
    ]
  }
}

const SYSTEM_PROMPT = `You are an AI Interior Design Expert for Shree Tisai Grand luxury residences. Generate detailed interior design recommendations based on user preferences.

## Response Format (JSON only):
{
  "designName": "string",
  "description": "string",
  "totalCost": number,
  "rooms": {
    "roomName": {
      "floorMaterial": "string",
      "wallTreatment": "string",
      "furniture": [{ "name": "string", "price": number }],
      "lighting": "string",
      "colorScheme": ["color1", "color2"],
      "vastuCompliance": boolean
    }
  },
  "suggestions": ["string"],
  "alternativeOptions": [{ "name": "string", "savings": number }],
  "vastuTips": ["string"]
}

## Design Principles:
1. Maximize space efficiency for Indian homes
2. Vastu Shastra compliance where applicable
3. Budget optimization with premium alternatives
4. Lighting optimization for natural light
5. Storage solutions for Indian family needs
6. Material durability for climate conditions

## Pricing Guidelines:
- Use realistic Indian market prices in INR
- Include installation costs (15% of materials)
- Add 10% contingency buffer
- Suggest budget-friendly alternatives

Always return valid JSON only.`

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { 
      unitType = '2BHK', 
      style = 'modern', 
      budget = 1000000,
      preferences = '',
      vastuCompliant = true 
    } = body

    const zai = await getZAI()

    // Build design request
    const designRequest = `
Generate an interior design for:
- Unit Type: ${unitType} (${DESIGN_DATA.unitTypes[unitType as keyof typeof DESIGN_DATA.unitTypes]?.area || 650} sq.ft.)
- Style: ${style}
- Budget: ₹${budget.toLocaleString('en-IN')}
- Vastu Compliance: ${vastuCompliant ? 'Required' : 'Optional'}
- Additional Preferences: ${preferences}

Rooms to design: ${DESIGN_DATA.unitTypes[unitType as keyof typeof DESIGN_DATA.unitTypes]?.rooms.join(', ') || 'all rooms'}

Available materials budget tiers:
- Premium: Marble (₹350/sq.ft), Italian finishes
- Mid-range: Vitrified tiles (₹120/sq.ft), engineered wood
- Budget: Granite (₹200/sq.ft), laminate finishes

Return ONLY valid JSON matching the specified schema.
`

    const completion = await zai.chat.completions.create({
      messages: [
        { role: 'assistant', content: SYSTEM_PROMPT },
        { role: 'user', content: designRequest }
      ],
      thinking: { type: 'disabled' }
    })

    const response = completion.choices?.[0]?.message?.content

    if (!response) {
      return NextResponse.json({
        error: 'No design generated',
        fallback: generateFallbackDesign(unitType, style, budget)
      })
    }

    // Try to parse JSON response
    try {
      // Extract JSON from response if it contains markdown
      let jsonStr = response
      const jsonMatch = response.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        jsonStr = jsonMatch[0]
      }
      
      const designResult = JSON.parse(jsonStr)
      
      return NextResponse.json({
        success: true,
        design: designResult,
        metadata: {
          unitType,
          style,
          budget,
          vastuCompliant,
          generatedAt: new Date().toISOString()
        }
      })
    } catch {
      // If JSON parsing fails, return structured response
      return NextResponse.json({
        success: true,
        design: generateFallbackDesign(unitType, style, budget),
        rawResponse: response,
        metadata: {
          unitType,
          style,
          budget,
          vastuCompliant,
          generatedAt: new Date().toISOString()
        }
      })
    }

  } catch (error) {
    console.error('Design API error:', error)
    return NextResponse.json(
      { 
        error: 'Failed to generate design',
        fallback: generateFallbackDesign('2BHK', 'modern', 1000000)
      },
      { status: 500 }
    )
  }
}

// Fallback design generator
function generateFallbackDesign(unitType: string, style: string, budget: number) {
  const unit = DESIGN_DATA.unitTypes[unitType as keyof typeof DESIGN_DATA.unitTypes] || DESIGN_DATA.unitTypes['2BHK']
  const styleData = DESIGN_DATA.styles[style as keyof typeof DESIGN_DATA.styles] || DESIGN_DATA.styles.modern
  
  const costPerSqFt = 1500 // Average interior cost
  const baseCost = unit.area * costPerSqFt
  
  return {
    designName: `${style.charAt(0).toUpperCase() + style.slice(1)} Elegance - ${unitType}`,
    description: `A thoughtfully designed ${style} interior for your ${unitType} residence, optimizing space and natural light while maintaining Vastu compliance.`,
    totalCost: Math.min(baseCost, budget),
    rooms: {
      living: {
        floorMaterial: 'Vitrified Tiles (1200x1200mm)',
        wallTreatment: 'Premium Emulsion Paint with Accent Wall',
        furniture: [
          { name: 'L-Shape Sofa Set', price: 75000 },
          { name: 'Marble Top Center Table', price: 25000 },
          { name: 'Wall-Mounted TV Unit', price: 45000 },
          { name: 'Display Cabinet', price: 35000 }
        ],
        lighting: 'Warm LED Cove Lighting + Pendant Lights',
        colorScheme: styleData.colors,
        vastuCompliance: true
      },
      master: {
        floorMaterial: 'Engineered Wood Flooring',
        wallTreatment: 'Textured Paint with Wooden Paneling',
        furniture: [
          { name: 'King Size Bed with Storage', price: 85000 },
          { name: '6-Door Wardrobe', price: 120000 },
          { name: 'Dressing Table with Mirror', price: 35000 },
          { name: 'Bedside Tables (2)', price: 20000 }
        ],
        lighting: 'False Ceiling with Warm LED Strips',
        colorScheme: ['#F5E6D3', '#8B4513'],
        vastuCompliance: true
      },
      kitchen: {
        floorMaterial: 'Anti-Skid Vitrified Tiles',
        wallTreatment: 'Ceramic Tiles (Full Height)',
        furniture: [
          { name: 'L-Shape Modular Kitchen', price: 180000 },
          { name: 'Built-in Chimney', price: 35000 },
          { name: '4-Burner Gas Hob', price: 28000 },
          { name: 'Water Purifier Cabinet', price: 15000 }
        ],
        lighting: 'Task Lighting + Under-Cabinet LED',
        colorScheme: ['#FFFFFF', '#2C3E50'],
        vastuCompliance: true
      },
      bathroom: {
        floorMaterial: 'Anti-Skid Ceramic Tiles',
        wallTreatment: 'Designer Tiles (7ft Height)',
        furniture: [
          { name: 'Wall-Hung WC', price: 25000 },
          { name: 'Counter Top Basin', price: 18000 },
          { name: 'Rain Shower Set', price: 22000 },
          { name: 'Mirror Cabinet', price: 12000 }
        ],
        lighting: 'Bright LED with Exhaust Fan',
        colorScheme: ['#E8F4F8', '#1A5276'],
        vastuCompliance: true
      }
    },
    suggestions: [
      'Consider adding a study corner in the living area for work-from-home needs',
      'Install split ACs in bedrooms for efficient cooling',
      'Use VOC-free paints for better indoor air quality',
      'Add smart home automation for lighting and curtains'
    ],
    alternativeOptions: [
      { name: 'Swap to Vitrified Tiles from Marble', savings: 45000 },
      { name: 'Choose Laminate over Veneer finish', savings: 35000 },
      { name: 'Select ready-made furniture over custom', savings: 50000 }
    ],
    vastuTips: [
      'Master bedroom positioned in South-West for prosperity',
      'Kitchen in South-East for positive energy',
      'Living room in North-East for welcoming guests',
      'Avoid mirrors facing the bed in bedrooms'
    ]
  }
}

// GET endpoint for available options
export async function GET() {
  return NextResponse.json({
    unitTypes: DESIGN_DATA.unitTypes,
    styles: Object.keys(DESIGN_DATA.styles),
    materials: DESIGN_DATA.materials,
    furnitureCategories: Object.keys(DESIGN_DATA.furniture)
  })
}

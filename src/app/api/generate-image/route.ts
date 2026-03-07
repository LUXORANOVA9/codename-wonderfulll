import { NextRequest, NextResponse } from 'next/server'
import ZAI from 'z-ai-web-dev-sdk'
import fs from 'fs'
import path from 'path'

// Initialize ZAI instance
let zaiInstance: Awaited<ReturnType<typeof ZAI.create>> | null = null

async function getZAI() {
  if (!zaiInstance) {
    zaiInstance = await ZAI.create()
  }
  return zaiInstance
}

// Ensure output directory exists
const outputDir = path.join(process.cwd(), 'public', 'generated-designs')
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true })
}

// Room-specific prompt templates
const ROOM_PROMPTS: Record<string, string> = {
  living: `Photorealistic luxury living room interior design, {style} style, {flooring} flooring, {wallColor} walls, 
    featuring {furniture}, large panoramic windows with natural light, {lighting} lighting setup,
    high-end residential apartment in Mumbai India, architectural photography, 8k ultra HD quality, 
    interior design magazine quality, warm inviting atmosphere, professional real estate photography`,
  
  master: `Photorealistic luxury master bedroom interior design, {style} style, {flooring} flooring, {wallColor} walls,
    featuring {furniture}, soft ambient lighting, king-size bed with premium linens,
    walk-in wardrobe visible, large windows with city view, high-end residential apartment in Mumbai India,
    architectural photography, 8k ultra HD quality, cozy and elegant atmosphere`,
  
  bedroom: `Photorealistic luxury bedroom interior design, {style} style, {flooring} flooring, {wallColor} walls,
    featuring {furniture}, natural light from windows, built-in wardrobes,
    modern Indian home interior, architectural photography, 8k ultra HD quality, peaceful atmosphere`,
  
  kitchen: `Photorealistic luxury modular kitchen interior design, {style} style, {flooring} flooring, {wallColor} walls,
    featuring {furniture}, modern appliances, chimney, granite countertops,
    high-end residential apartment in Mumbai India, architectural photography, 8k ultra HD quality,
    clean and organized, task lighting, professional interior design`,
  
  bathroom: `Photorealistic luxury bathroom interior design, {style} style, {flooring} flooring, {wallColor} walls,
    featuring {furniture}, rain shower, modern sanitary fittings, large mirror,
    high-end residential apartment in Mumbai India, architectural photography, 8k ultra HD quality,
    spa-like atmosphere, soft lighting, premium finishes`
}

// Style mappings for prompts
const STYLE_PROMPTS: Record<string, string> = {
  modern: 'contemporary modern minimalist with clean lines, neutral tones',
  minimal: 'minimalist Scandinavian with simple forms, white and wood',
  warm: 'warm earth tones with wooden accents, cozy and inviting',
  cool: 'cool blue and grey tones, contemporary chic',
  nature: 'natural green and organic materials, biophilic design',
  indian: 'Indian classic with traditional motifs, rich colors, ethnic elegance'
}

// Flooring mappings
const FLOORING_PROMPTS: Record<string, string> = {
  marble: 'Italian marble flooring with elegant veining',
  wood: 'premium oak wood flooring with natural grain',
  tiles: 'large format vitrified tiles',
  granite: 'polished black granite flooring',
  concrete: 'polished concrete flooring with modern finish'
}

// Wall color mappings
const WALL_PROMPTS: Record<string, string> = {
  white: 'crisp white painted walls',
  cream: 'warm cream colored walls',
  grey: 'elegant light grey walls',
  blue: 'sophisticated ocean blue accent walls',
  green: 'calming sage green walls',
  terracotta: 'warm terracotta accent walls'
}

// Furniture prompts by room
const FURNITURE_PROMPTS: Record<string, Record<string, string>> = {
  living: {
    default: 'L-shaped sectional sofa, marble center table, wall-mounted TV unit, accent chairs, floor lamp',
    sofa: 'luxury L-shaped sectional sofa with premium upholstery',
    centertable: 'elegant marble center table with gold accents',
    tvunit: 'modern wall-mounted TV unit with ambient backlighting',
    armchair: 'designer accent armchair with side table',
    floorlamp: 'contemporary floor lamp with warm light'
  },
  master: {
    default: 'king-size bed with tufted headboard, sliding door wardrobe, dressing table, bedside tables',
    kingbed: 'luxurious king-size bed with premium mattress and tufted headboard',
    wardrobe: 'floor-to-ceiling sliding door wardrobe with mirror finish',
    bedside: 'pair of matching bedside tables with designer lamps',
    dressing: 'elegant dressing table with Hollywood mirror'
  },
  bedroom: {
    default: 'queen-size bed, built-in wardrobes, study desk, bedside tables'
  },
  kitchen: {
    default: 'L-shaped modular kitchen with island, designer chimney, built-in appliances',
    counter: 'marble countertop with waterfall edge',
    chimney: ' designer hood chimney',
    fridge: 'built-in refrigerator with panel finish'
  },
  bathroom: {
    default: 'wall-hung WC, countertop basin with mirror cabinet, rain shower, premium fittings',
    wc: 'modern wall-hung WC with concealed cistern',
    basin: 'designer countertop basin with brass fixtures',
    shower: 'luxury rain shower with handheld option'
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { 
      room = 'living',
      style = 'modern',
      flooring = 'marble',
      wallColor = 'white',
      furniture = [],
      customPrompt = '',
      size = '1344x768'
    } = body

    const zai = await getZAI()

    // Build the prompt
    let prompt: string

    if (customPrompt) {
      prompt = customPrompt
    } else {
      // Get room template
      const roomTemplate = ROOM_PROMPTS[room] || ROOM_PROMPTS.living

      // Get style description
      const styleDesc = STYLE_PROMPTS[style] || STYLE_PROMPTS.modern

      // Get flooring description
      const flooringDesc = FLOORING_PROMPTS[flooring] || FLOORING_PROMPTS.marble

      // Get wall description
      const wallDesc = WALL_PROMPTS[wallColor] || WALL_PROMPTS.white

      // Build furniture description
      let furnitureDesc = 'premium designer furniture'
      if (furniture && furniture.length > 0) {
        const furnitureLookup = FURNITURE_PROMPTS[room] || {}
        const items = furniture.map((item: string) => 
          furnitureLookup[item] || item
        ).join(', ')
        furnitureDesc = items || furnitureLookup.default || 'premium designer furniture'
      } else {
        furnitureDesc = FURNITURE_PROMPTS[room]?.default || 'premium designer furniture'
      }

      // Lighting based on room
      const lighting = room === 'kitchen' ? 'bright task and ambient' : 
                       room === 'bathroom' ? 'soft diffused' :
                       'warm ambient and accent'

      // Fill in the template
      prompt = roomTemplate
        .replace('{style}', styleDesc)
        .replace('{flooring}', flooringDesc)
        .replace('{wallColor}', wallDesc)
        .replace('{furniture}', furnitureDesc)
        .replace('{lighting}', lighting)
    }

    console.log('Generating image with prompt:', prompt.substring(0, 200) + '...')

    // Generate the image
    const response = await zai.images.generations.create({
      prompt: prompt,
      size: size
    })

    if (!response.data || !response.data[0] || !response.data[0].base64) {
      throw new Error('Invalid response from image generation API')
    }

    const imageBase64 = response.data[0].base64
    const buffer = Buffer.from(imageBase64, 'base64')

    // Generate unique filename
    const timestamp = Date.now()
    const filename = `design_${room}_${timestamp}.png`
    const filepath = path.join(outputDir, filename)

    // Save the image
    fs.writeFileSync(filepath, buffer)

    console.log(`Image saved to ${filepath}`)

    return NextResponse.json({
      success: true,
      imageUrl: `/generated-designs/${filename}`,
      prompt: prompt,
      size: size,
      generatedAt: new Date().toISOString()
    })

  } catch (error) {
    console.error('Image generation error:', error)
    return NextResponse.json(
      { 
        success: false,
        error: 'Failed to generate image',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

// GET endpoint to check available options
export async function GET() {
  return NextResponse.json({
    rooms: Object.keys(ROOM_PROMPTS),
    styles: Object.keys(STYLE_PROMPTS),
    floorings: Object.keys(FLOORING_PROMPTS),
    wallColors: Object.keys(WALL_PROMPTS),
    sizes: ['1024x1024', '768x1344', '864x1152', '1344x768', '1152x864', '1440x720', '720x1440']
  })
}

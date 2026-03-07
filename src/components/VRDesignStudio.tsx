'use client'

import { Suspense, useRef, useState, useEffect, useMemo, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Canvas, useFrame, useThree 
} from '@react-three/fiber'
import { 
  OrbitControls, PerspectiveCamera, Environment, 
  ContactShadows, useGLTF, Html, TransformControls,
  RoundedBox, Text, Float
} from '@react-three/drei'
import * as THREE from 'three'
import { 
  Home, Sofa, Bed, Bath, ChefHat, Tv, Lamp, 
  Palette, RotateCcw, ZoomIn, ZoomOut, Eye, 
  EyeOff, Download, Share2, Sparkles, Loader2,
  Check, X, ChevronRight, ChevronLeft, Brush,
  Sun, Moon, Maximize2, Minimize2, Settings,
  Volume2, VolumeX, Info, Camera, Move3D, MousePointer2,
  RefreshCw, Save, ShoppingCart, Calculator, Compass,
  Image, Wand2, DownloadCloud, XCircle
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

// ============================================
// TYPES & INTERFACES
// ============================================
interface FurnitureItem {
  id: string
  name: string
  price: number
  category: string
  position: [number, number, number]
  rotation: [number, number, number]
  scale: [number, number, number]
  color: string
}

interface RoomConfig {
  name: string
  floorColor: string
  wallColor: string
  width: number
  depth: number
  height: number
  furniture: FurnitureItem[]
}

interface DesignConfig {
  name: string
  style: string
  rooms: RoomConfig[]
  totalCost: number
}

// ============================================
// MATERIAL PRESETS
// ============================================
const MATERIAL_PRESETS = {
  flooring: [
    { id: 'marble', name: 'Italian Marble', color: '#E8E8E8', price: 350 },
    { id: 'wood', name: 'Oak Wood', color: '#C4A77D', price: 280 },
    { id: 'tiles', name: 'Vitrified Tiles', color: '#F5F5F5', price: 120 },
    { id: 'granite', name: 'Black Granite', color: '#2C2C2C', price: 200 },
    { id: 'concrete', name: 'Polished Concrete', color: '#B8B8B8', price: 80 }
  ],
  walls: [
    { id: 'white', name: 'Pure White', color: '#FFFFFF', price: 35 },
    { id: 'cream', name: 'Cream', color: '#F5F5DC', price: 35 },
    { id: 'grey', name: 'Light Grey', color: '#D3D3D3', price: 40 },
    { id: 'blue', name: 'Ocean Blue', color: '#4A90A4', price: 45 },
    { id: 'green', name: 'Sage Green', color: '#9CAF88', price: 45 },
    { id: 'terracotta', name: 'Terracotta', color: '#E2725B', price: 50 }
  ]
}

const STYLE_PRESETS = [
  { id: 'modern', name: 'Modern', primaryColor: '#FFFFFF', secondaryColor: '#2C3E50', accentColor: '#3498DB' },
  { id: 'minimal', name: 'Minimal', primaryColor: '#F5F5F5', secondaryColor: '#333333', accentColor: '#FFFFFF' },
  { id: 'warm', name: 'Warm Earth', primaryColor: '#F5E6D3', secondaryColor: '#8B4513', accentColor: '#D2691E' },
  { id: 'cool', name: 'Cool Blue', primaryColor: '#E8F4F8', secondaryColor: '#1A5276', accentColor: '#5DADE2' },
  { id: 'nature', name: 'Nature', primaryColor: '#E8F8F5', secondaryColor: '#145A32', accentColor: '#27AE60' },
  { id: 'indian', name: 'Indian Classic', primaryColor: '#FFF8E7', secondaryColor: '#C41E3A', accentColor: '#FFD700' }
]

const FURNITURE_CATALOG = {
  living: [
    { id: 'sofa', name: 'L-Shape Sofa', price: 85000, width: 3, height: 0.9, depth: 1.5 },
    { id: 'centertable', name: 'Center Table', price: 25000, width: 1.2, height: 0.45, depth: 0.8 },
    { id: 'tvunit', name: 'TV Unit', price: 45000, width: 2, height: 0.5, depth: 0.4 },
    { id: 'armchair', name: 'Armchair', price: 35000, width: 0.8, height: 0.9, depth: 0.8 },
    { id: 'floorlamp', name: 'Floor Lamp', price: 15000, width: 0.3, height: 1.6, depth: 0.3 }
  ],
  bedroom: [
    { id: 'kingbed', name: 'King Bed', price: 75000, width: 2, height: 0.5, depth: 2.2 },
    { id: 'wardrobe', name: 'Wardrobe', price: 95000, width: 2.4, height: 2.4, depth: 0.6 },
    { id: 'bedside', name: 'Bedside Table', price: 15000, width: 0.5, height: 0.6, depth: 0.4 },
    { id: 'dressing', name: 'Dressing Table', price: 35000, width: 1, height: 1.6, depth: 0.5 }
  ],
  master: [
    { id: 'kingbed', name: 'King Bed', price: 95000, width: 2, height: 0.5, depth: 2.2 },
    { id: 'wardrobe', name: 'Walk-in Wardrobe', price: 150000, width: 3, height: 2.4, depth: 0.6 },
    { id: 'bedside', name: 'Bedside Tables (2)', price: 30000, width: 0.5, height: 0.6, depth: 0.4 },
    { id: 'dressing', name: 'Designer Dressing', price: 55000, width: 1.2, height: 1.6, depth: 0.5 },
    { id: 'ottoman', name: 'Ottoman Bench', price: 25000, width: 1.2, height: 0.4, depth: 0.5 }
  ],
  kitchen: [
    { id: 'counter', name: 'Kitchen Counter', price: 180000, width: 3, height: 0.9, depth: 0.6 },
    { id: 'chimney', name: 'Chimney', price: 35000, width: 0.9, height: 0.6, depth: 0.5 },
    { id: 'fridge', name: 'Refrigerator', price: 65000, width: 0.8, height: 1.8, depth: 0.7 }
  ],
  bathroom: [
    { id: 'wc', name: 'WC Unit', price: 25000, width: 0.4, height: 0.4, depth: 0.6 },
    { id: 'basin', name: 'Wash Basin', price: 18000, width: 0.6, height: 0.85, depth: 0.5 },
    { id: 'shower', name: 'Shower Area', price: 22000, width: 1, height: 2.2, depth: 1 }
  ]
}

// ============================================
// 3D COMPONENTS
// ============================================

// Room component - represents the 3D space
function Room({ config, selected, onSelect }: { 
  config: RoomConfig
  selected: boolean
  onSelect: () => void 
}) {
  const meshRef = useRef<THREE.Mesh>(null)
  
  return (
    <group onClick={onSelect}>
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[config.width, config.depth]} />
        <meshStandardMaterial color={config.floorColor} roughness={0.3} metalness={0.1} />
      </mesh>
      
      {/* Back Wall */}
      <mesh position={[0, config.height / 2, -config.depth / 2]} receiveShadow>
        <boxGeometry args={[config.width, config.height, 0.1]} />
        <meshStandardMaterial color={config.wallColor} roughness={0.8} />
      </mesh>
      
      {/* Left Wall */}
      <mesh position={[-config.width / 2, config.height / 2, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <boxGeometry args={[config.depth, config.height, 0.1]} />
        <meshStandardMaterial color={config.wallColor} roughness={0.8} />
      </mesh>
      
      {/* Floor Outline */}
      <lineSegments position={[0, 0.01, 0]}>
        <edgesGeometry args={[new THREE.PlaneGeometry(config.width, config.depth)]} />
        <lineBasicMaterial color={selected ? '#F2C07D' : '#0A4B6B'} linewidth={2} />
      </lineSegments>
    </group>
  )
}

// Furniture component
function FurniturePiece({ item, selected, onSelect, onTransform }: {
  item: FurnitureItem
  selected: boolean
  onSelect: () => void
  onTransform: (updates: Partial<FurnitureItem>) => void
}) {
  const meshRef = useRef<THREE.Mesh>(null)
  const catalogItem = Object.values(FURNITURE_CATALOG).flat().find(f => f.id === item.id)
  
  if (!catalogItem) return null
  
  return (
    <group
      ref={meshRef}
      position={item.position}
      rotation={item.rotation}
      scale={item.scale}
      onClick={(e) => { e.stopPropagation(); onSelect() }}
    >
      <RoundedBox
        args={[catalogItem.width, catalogItem.height, catalogItem.depth]}
        radius={0.05}
        smoothness={4}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial 
          color={item.color} 
          roughness={0.4} 
          metalness={0.1}
          emissive={selected ? '#F2C07D' : '#000000'}
          emissiveIntensity={selected ? 0.2 : 0}
        />
      </RoundedBox>
      
      {selected && (
        <Html position={[0, catalogItem.height + 0.3, 0]} center>
          <div className="bg-[#0A4B6B] text-white px-3 py-1 rounded-lg text-xs whitespace-nowrap shadow-lg">
            {item.name} - ₹{item.price.toLocaleString('en-IN')}
          </div>
        </Html>
      )}
    </group>
  )
}

// Scene lighting
function SceneLighting() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight
        position={[5, 8, 5]}
        intensity={1}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-far={50}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />
      <pointLight position={[0, 3, 0]} intensity={0.5} color="#FFF5E6" />
      <ContactShadows
        position={[0, 0, 0]}
        opacity={0.4}
        scale={10}
        blur={2}
        far={4}
      />
    </>
  )
}

// Camera controller
function CameraController({ viewMode }: { viewMode: 'orbit' | 'firstPerson' | 'top' }) {
  const { camera } = useThree()
  
  useEffect(() => {
    if (viewMode === 'top') {
      camera.position.set(0, 8, 0)
      camera.lookAt(0, 0, 0)
    } else if (viewMode === 'firstPerson') {
      camera.position.set(0, 1.7, 3)
      camera.lookAt(0, 1.7, 0)
    } else {
      camera.position.set(6, 4, 6)
      camera.lookAt(0, 0, 0)
    }
  }, [viewMode, camera])
  
  return null
}

// 3D Scene component
function DesignScene({ 
  roomConfig, 
  selectedFurniture, 
  onSelectFurniture,
  style,
  viewMode
}: { 
  roomConfig: RoomConfig
  selectedFurniture: string | null
  onSelectFurniture: (id: string | null) => void
  style: typeof STYLE_PRESETS[0]
  viewMode: 'orbit' | 'firstPerson' | 'top'
}) {
  return (
    <>
      <PerspectiveCamera makeDefault position={[6, 4, 6]} fov={50} />
      <CameraController viewMode={viewMode} />
      
      <SceneLighting />
      
      <Room 
        config={roomConfig} 
        selected={false}
        onSelect={() => onSelectFurniture(null)}
      />
      
      {roomConfig.furniture.map((item) => (
        <FurniturePiece
          key={item.id}
          item={item}
          selected={selectedFurniture === item.id}
          onSelect={() => onSelectFurniture(item.id)}
          onTransform={() => {}}
        />
      ))}
      
      <OrbitControls 
        enablePan={true}
        enableZoom={true}
        enableRotate={viewMode === 'orbit'}
        minDistance={2}
        maxDistance={15}
        minPolarAngle={viewMode === 'top' ? 0 : Math.PI / 6}
        maxPolarAngle={Math.PI / 2 - 0.1}
      />
      
      <Environment preset="apartment" />
    </>
  )
}

// Loading fallback
function LoadingFallback() {
  return (
    <Html center>
      <div className="flex flex-col items-center gap-2">
        <Loader2 className="w-8 h-8 text-[#0A4B6B] animate-spin" />
        <span className="text-[#0A4B6B] text-sm">Loading 3D Scene...</span>
      </div>
    </Html>
  )
}

// ============================================
// UI COMPONENTS
// ============================================

// Material selector
function MaterialSelector({ 
  title, 
  options, 
  selected, 
  onSelect 
}: { 
  title: string
  options: typeof MATERIAL_PRESETS.flooring
  selected: string
  onSelect: (id: string) => void 
}) {
  return (
    <div className="space-y-2">
      <h4 className="text-xs font-semibold text-[#0A4B6B] uppercase tracking-wider">{title}</h4>
      <div className="grid grid-cols-5 gap-1">
        {options.map((option) => (
          <button
            key={option.id}
            onClick={() => onSelect(option.id)}
            className={`relative w-full aspect-square rounded-lg transition-all overflow-hidden ${
              selected === option.id ? 'ring-2 ring-[#F2C07D] ring-offset-2' : 'hover:ring-2 hover:ring-gray-300'
            }`}
            title={`${option.name} - ₹${option.price}/sq.ft`}
          >
            <div 
              className="w-full h-full"
              style={{ backgroundColor: option.color }}
            />
            {selected === option.id && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                <Check className="w-4 h-4 text-white" />
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  )
}

// Furniture catalog panel
function FurniturePanel({ 
  category, 
  onAdd 
}: { 
  category: keyof typeof FURNITURE_CATALOG
  onAdd: (item: typeof FURNITURE_CATALOG.living[0]) => void 
}) {
  const items = FURNITURE_CATALOG[category] || []
  
  if (items.length === 0) {
    return (
      <div className="text-center py-4 text-[#0A4B6B]/60 text-sm">
        No furniture items available for this room
      </div>
    )
  }
  
  return (
    <div className="space-y-2">
      {items.map((item) => (
        <button
          key={item.id}
          onClick={() => onAdd(item)}
          className="w-full p-2 bg-white rounded-xl border border-gray-200 hover:border-[#0A4B6B] hover:shadow-md transition-all text-left flex items-center justify-between"
        >
          <div>
            <p className="text-sm font-medium text-[#0A4B6B]">{item.name}</p>
            <p className="text-xs text-gray-500">₹{item.price.toLocaleString('en-IN')}</p>
          </div>
          <span className="text-[#F2C07D]">+</span>
        </button>
      ))}
    </div>
  )
}

// Style selector
function StyleSelector({ selected, onSelect }: { 
  selected: typeof STYLE_PRESETS[0]
  onSelect: (style: typeof STYLE_PRESETS[0]) => void 
}) {
  return (
    <div className="space-y-2">
      <h4 className="text-xs font-semibold text-[#0A4B6B] uppercase tracking-wider">Design Style</h4>
      <div className="grid grid-cols-3 gap-2">
        {STYLE_PRESETS.map((style) => (
          <button
            key={style.id}
            onClick={() => onSelect(style)}
            className={`p-2 rounded-xl text-xs font-medium transition-all ${
              selected.id === style.id 
                ? 'bg-[#0A4B6B] text-white' 
                : 'bg-white text-[#0A4B6B] border border-gray-200 hover:border-[#0A4B6B]'
            }`}
          >
            {style.name}
          </button>
        ))}
      </div>
    </div>
  )
}

// Room tabs
function RoomTabs({ rooms, activeRoom, onSelect }: {
  rooms: string[]
  activeRoom: string
  onSelect: (room: string) => void
}) {
  const icons: Record<string, any> = {
    living: Sofa,
    master: Bed,
    bedroom: Bed,
    kitchen: ChefHat,
    bathroom: Bath
  }
  
  return (
    <div className="flex gap-1 p-1 bg-gray-100 rounded-xl">
      {rooms.map((room) => {
        const Icon = icons[room] || Home
        return (
          <button
            key={room}
            onClick={() => onSelect(room)}
            className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-medium transition-all ${
              activeRoom === room 
                ? 'bg-[#0A4B6B] text-white' 
                : 'text-[#0A4B6B] hover:bg-white'
            }`}
          >
            <Icon className="w-4 h-4" />
            <span className="capitalize">{room}</span>
          </button>
        )
      })}
    </div>
  )
}

// Cost breakdown
function CostBreakdown({ items }: { items: FurnitureItem[] }) {
  const total = items.reduce((sum, item) => sum + item.price, 0)
  const gst = total * 0.18
  const grandTotal = total + gst
  
  return (
    <div className="bg-gray-50 rounded-xl p-4 space-y-2">
      <div className="flex justify-between text-sm">
        <span className="text-gray-600">Furniture & Fixtures</span>
        <span className="font-medium">₹{total.toLocaleString('en-IN')}</span>
      </div>
      <div className="flex justify-between text-sm">
        <span className="text-gray-600">GST (18%)</span>
        <span className="font-medium">₹{Math.round(gst).toLocaleString('en-IN')}</span>
      </div>
      <div className="border-t pt-2 flex justify-between">
        <span className="font-semibold text-[#0A4B6B]">Estimated Total</span>
        <span className="font-bold text-[#0A4B6B]">₹{Math.round(grandTotal).toLocaleString('en-IN')}</span>
      </div>
    </div>
  )
}

// AI Design Suggestions
function AIDesignSuggestions({ onApply }: { onApply: (suggestion: string) => void }) {
  const suggestions = [
    { id: 1, text: 'Add a statement mirror to expand visual space', impact: 'Space Optimization' },
    { id: 2, text: 'Use warm lighting for cozy atmosphere', impact: 'Ambiance' },
    { id: 3, text: 'Position bed in South-West per Vastu', impact: 'Vastu Compliant' },
    { id: 4, text: 'Choose space-saving modular furniture', impact: 'Cost Effective' }
  ]
  
  return (
    <div className="space-y-2">
      <h4 className="text-xs font-semibold text-[#0A4B6B] uppercase tracking-wider flex items-center gap-1">
        <Sparkles className="w-3 h-3" /> AI Suggestions
      </h4>
      {suggestions.map((s) => (
        <button
          key={s.id}
          onClick={() => onApply(s.text)}
          className="w-full p-2 bg-gradient-to-r from-[#0A4B6B]/5 to-[#F2C07D]/10 rounded-xl text-left hover:shadow-sm transition-all"
        >
          <p className="text-xs text-[#0A4B6B]">{s.text}</p>
          <span className="text-[10px] text-[#F2C07D]">{s.impact}</span>
        </button>
      ))}
    </div>
  )
}

// ============================================
// MAIN COMPONENT
// ============================================
export function VRDesignStudio() {
  const [activeRoom, setActiveRoom] = useState('living')
  const [selectedStyle, setSelectedStyle] = useState(STYLE_PRESETS[0])
  const [selectedFurniture, setSelectedFurniture] = useState<string | null>(null)
  const [viewMode, setViewMode] = useState<'orbit' | 'firstPerson' | 'top'>('orbit')
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [isAIProcessing, setIsAIProcessing] = useState(false)
  const [showPanel, setShowPanel] = useState(true)
  
  const [floorMaterial, setFloorMaterial] = useState('wood')
  const [wallColor, setWallColor] = useState('white')
  
  // AI Image Generation States
  const [isGeneratingImage, setIsGeneratingImage] = useState(false)
  const [generatedImage, setGeneratedImage] = useState<string | null>(null)
  const [showImageModal, setShowImageModal] = useState(false)
  const [imagePrompt, setImagePrompt] = useState('')
  
  // Room configuration state
  const [rooms, setRooms] = useState<Record<string, RoomConfig>>({
    living: {
      name: 'Living Room',
      floorColor: MATERIAL_PRESETS.flooring[1].color,
      wallColor: MATERIAL_PRESETS.walls[0].color,
      width: 5,
      depth: 4,
      height: 3,
      furniture: [
        { id: 'sofa', name: 'L-Shape Sofa', price: 85000, category: 'living', position: [-1, 0.45, 0.5] as [number, number, number], rotation: [0, 0, 0] as [number, number, number], scale: [1, 1, 1] as [number, number, number], color: '#4A4A4A' },
        { id: 'centertable', name: 'Center Table', price: 25000, category: 'living', position: [0, 0.225, 0] as [number, number, number], rotation: [0, 0, 0] as [number, number, number], scale: [1, 1, 1] as [number, number, number], color: '#8B4513' },
        { id: 'tvunit', name: 'TV Unit', price: 45000, category: 'living', position: [0, 0.25, -1.7] as [number, number, number], rotation: [0, 0, 0] as [number, number, number], scale: [1, 1, 1] as [number, number, number], color: '#2C3E50' }
      ]
    },
    master: {
      name: 'Master Bedroom',
      floorColor: MATERIAL_PRESETS.flooring[1].color,
      wallColor: MATERIAL_PRESETS.walls[1].color,
      width: 4.5,
      depth: 4,
      height: 3,
      furniture: [
        { id: 'kingbed', name: 'King Bed', price: 75000, category: 'bedroom', position: [0, 0.25, 0] as [number, number, number], rotation: [0, 0, 0] as [number, number, number], scale: [1, 1, 1] as [number, number, number], color: '#5D4037' },
        { id: 'wardrobe', name: 'Wardrobe', price: 95000, category: 'bedroom', position: [-1.8, 1.2, 0] as [number, number, number], rotation: [0, Math.PI/2, 0] as [number, number, number], scale: [1, 1, 1] as [number, number, number], color: '#6D4C41' }
      ]
    },
    kitchen: {
      name: 'Kitchen',
      floorColor: MATERIAL_PRESETS.flooring[2].color,
      wallColor: MATERIAL_PRESETS.walls[0].color,
      width: 3,
      depth: 3,
      height: 3,
      furniture: [
        { id: 'counter', name: 'Kitchen Counter', price: 180000, category: 'kitchen', position: [0, 0.45, -1] as [number, number, number], rotation: [0, 0, 0] as [number, number, number], scale: [1, 1, 1] as [number, number, number], color: '#FFFFFF' }
      ]
    },
    bathroom: {
      name: 'Bathroom',
      floorColor: MATERIAL_PRESETS.flooring[2].color,
      wallColor: MATERIAL_PRESETS.walls[4].color,
      width: 2.5,
      depth: 2,
      height: 2.8,
      furniture: [
        { id: 'wc', name: 'WC Unit', price: 25000, category: 'bathroom', position: [-0.8, 0.2, -0.5] as [number, number, number], rotation: [0, 0, 0] as [number, number, number], scale: [1, 1, 1] as [number, number, number], color: '#FFFFFF' },
        { id: 'basin', name: 'Wash Basin', price: 18000, category: 'bathroom', position: [0.6, 0.85, -0.5] as [number, number, number], rotation: [0, 0, 0] as [number, number, number], scale: [1, 1, 1] as [number, number, number], color: '#FFFFFF' }
      ]
    }
  })
  
  const currentRoom = rooms[activeRoom] || rooms.living
  const roomNames = Object.keys(rooms)
  
  // Update floor material
  const handleFloorChange = useCallback((floorId: string) => {
    setFloorMaterial(floorId)
    const material = MATERIAL_PRESETS.flooring.find(m => m.id === floorId)
    if (material) {
      setRooms(prev => ({
        ...prev,
        [activeRoom]: {
          ...prev[activeRoom],
          floorColor: material.color
        }
      }))
    }
  }, [activeRoom])
  
  // Update wall color
  const handleWallChange = useCallback((wallId: string) => {
    setWallColor(wallId)
    const material = MATERIAL_PRESETS.walls.find(m => m.id === wallId)
    if (material) {
      setRooms(prev => ({
        ...prev,
        [activeRoom]: {
          ...prev[activeRoom],
          wallColor: material.color
        }
      }))
    }
  }, [activeRoom])
  
  // Add furniture
  const handleAddFurniture = useCallback((item: typeof FURNITURE_CATALOG.living[0]) => {
    const newItem: FurnitureItem = {
      id: item.id,
      name: item.name,
      price: item.price,
      category: activeRoom,
      position: [Math.random() * 2 - 1, item.height / 2, Math.random() * 2 - 1] as [number, number, number],
      rotation: [0, 0, 0] as [number, number, number],
      scale: [1, 1, 1] as [number, number, number],
      color: selectedStyle.primaryColor
    }
    
    setRooms(prev => ({
      ...prev,
      [activeRoom]: {
        ...prev[activeRoom],
        furniture: [...prev[activeRoom].furniture, newItem]
      }
    }))
  }, [activeRoom, selectedStyle])
  
  // Apply AI suggestion
  const handleApplySuggestion = useCallback((suggestion: string) => {
    setIsAIProcessing(true)
    setTimeout(() => {
      setIsAIProcessing(false)
    }, 1500)
  }, [])
  
  // Handle style change
  const handleStyleChange = useCallback((style: typeof STYLE_PRESETS[0]) => {
    setSelectedStyle(style)
    // Update all rooms with new style colors
    setRooms(prev => {
      const updated = { ...prev }
      Object.keys(updated).forEach(room => {
        updated[room] = {
          ...updated[room],
          wallColor: style.primaryColor
        }
      })
      return updated
    })
  }, [])
  
  // AI Image Generation
  const handleGenerateImage = useCallback(async () => {
    setIsGeneratingImage(true)
    setGeneratedImage(null)
    
    try {
      const response = await fetch('/api/generate-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          room: activeRoom,
          style: selectedStyle.id,
          flooring: floorMaterial,
          wallColor: wallColor,
          furniture: currentRoom.furniture.map(f => f.id),
          size: '1344x768'
        })
      })
      
      const data = await response.json()
      
      if (data.success) {
        setGeneratedImage(data.imageUrl)
        setImagePrompt(data.prompt)
        setShowImageModal(true)
      } else {
        console.error('Image generation failed:', data.error)
      }
    } catch (error) {
      console.error('Error generating image:', error)
    } finally {
      setIsGeneratingImage(false)
    }
  }, [activeRoom, selectedStyle, floorMaterial, wallColor, currentRoom])
  
  return (
    <div className={`bg-[#FDF8F3] rounded-3xl overflow-hidden shadow-xl ${isFullscreen ? 'fixed inset-4 z-50' : ''}`}>
      {/* Header */}
      <div className="bg-gradient-to-r from-[#0A4B6B] to-[#2C7A7B] p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#F2C07D] rounded-xl flex items-center justify-center">
            <Move3D className="w-5 h-5 text-[#0A4B6B]" />
          </div>
          <div>
            <h3 className="font-heading text-lg text-white italic">VR Design Studio</h3>
            <p className="text-white/60 text-xs">AI-Powered 3D Interior Configurator</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          {/* AI Render Button */}
          <button
            onClick={handleGenerateImage}
            disabled={isGeneratingImage}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-all ${
              isGeneratingImage 
                ? 'bg-[#F2C07D]/50 text-[#0A4B6B]/50 cursor-not-allowed' 
                : 'bg-[#F2C07D] text-[#0A4B6B] hover:bg-[#F2C07D]/90'
            }`}
          >
            {isGeneratingImage ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Generating...</span>
              </>
            ) : (
              <>
                <Wand2 className="w-4 h-4" />
                <span>AI Render</span>
              </>
            )}
          </button>
          
          {/* View Mode Buttons */}
          <div className="flex gap-1 bg-white/10 rounded-lg p-1">
            <button
              onClick={() => setViewMode('orbit')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                viewMode === 'orbit' ? 'bg-white text-[#0A4B6B]' : 'text-white/70 hover:text-white'
              }`}
            >
              <MousePointer2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('firstPerson')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                viewMode === 'firstPerson' ? 'bg-white text-[#0A4B6B]' : 'text-white/70 hover:text-white'
              }`}
            >
              <Eye className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('top')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                viewMode === 'top' ? 'bg-white text-[#0A4B6B]' : 'text-white/70 hover:text-white'
              }`}
            >
              <Compass className="w-4 h-4" />
            </button>
          </div>
          
          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-2 bg-white/10 rounded-lg text-white/70 hover:text-white transition-colors"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
          
          <button
            onClick={() => setShowPanel(!showPanel)}
            className="p-2 bg-white/10 rounded-lg text-white/70 hover:text-white transition-colors"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      {/* Room Tabs */}
      <div className="p-3 bg-white border-b">
        <RoomTabs 
          rooms={roomNames} 
          activeRoom={activeRoom} 
          onSelect={setActiveRoom} 
        />
      </div>
      
      <div className="grid lg:grid-cols-4 min-h-[500px]">
        {/* 3D Canvas */}
        <div className={`lg:col-span-${showPanel ? '3' : '4'} relative`}>
          <Canvas shadows camera={{ position: [6, 4, 6], fov: 50 }}>
            <Suspense fallback={<LoadingFallback />}>
              <DesignScene
                roomConfig={currentRoom}
                selectedFurniture={selectedFurniture}
                onSelectFurniture={setSelectedFurniture}
                style={selectedStyle}
                viewMode={viewMode}
              />
            </Suspense>
          </Canvas>
          
          {/* Canvas Overlay Info */}
          <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-xl px-3 py-2 shadow-lg">
            <p className="text-xs text-[#0A4B6B] font-medium">{currentRoom.name}</p>
            <p className="text-[10px] text-[#0A4B6B]/60">{currentRoom.width * currentRoom.depth} sq.m | {currentRoom.furniture.length} items</p>
          </div>
          
          {/* AI Processing Overlay */}
          {isAIProcessing && (
            <div className="absolute inset-0 bg-[#0A4B6B]/50 flex items-center justify-center">
              <div className="bg-white rounded-2xl p-6 text-center">
                <Loader2 className="w-8 h-8 text-[#0A4B6B] animate-spin mx-auto mb-3" />
                <p className="text-[#0A4B6B] font-medium">AI is generating your design...</p>
                <p className="text-[#0A4B6B]/60 text-sm">Applying smart recommendations</p>
              </div>
            </div>
          )}
        </div>
        
        {/* Control Panel */}
        {showPanel && (
          <div className="bg-white border-l p-4 space-y-4 overflow-y-auto max-h-[500px]">
            {/* Style Selector */}
            <StyleSelector selected={selectedStyle} onSelect={handleStyleChange} />
            
            {/* Material Selectors */}
            <MaterialSelector
              title="Flooring"
              options={MATERIAL_PRESETS.flooring}
              selected={floorMaterial}
              onSelect={handleFloorChange}
            />
            
            <MaterialSelector
              title="Wall Color"
              options={MATERIAL_PRESETS.walls}
              selected={wallColor}
              onSelect={handleWallChange}
            />
            
            {/* Furniture Catalog */}
            <div className="space-y-2">
              <h4 className="text-xs font-semibold text-[#0A4B6B] uppercase tracking-wider">Add Furniture</h4>
              <FurniturePanel 
                category={activeRoom as keyof typeof FURNITURE_CATALOG} 
                onAdd={handleAddFurniture}
              />
            </div>
            
            {/* AI Suggestions */}
            <AIDesignSuggestions onApply={handleApplySuggestion} />
            
            {/* Cost Breakdown */}
            <CostBreakdown items={currentRoom.furniture} />
            
            {/* Action Buttons */}
            <div className="pt-4 space-y-2">
              <Button className="w-full btn-gold">
                <Save className="w-4 h-4 mr-2" /> Save Design
              </Button>
              <Button variant="outline" className="w-full">
                <Share2 className="w-4 h-4 mr-2" /> Share
              </Button>
            </div>
          </div>
        )}
      </div>
      
      {/* AI Generated Image Modal */}
      <AnimatePresence>
        {showImageModal && generatedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-4"
            onClick={() => setShowImageModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-hidden shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="bg-gradient-to-r from-[#0A4B6B] to-[#2C7A7B] p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#F2C07D] rounded-xl flex items-center justify-center">
                    <Wand2 className="w-5 h-5 text-[#0A4B6B]" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg text-white italic">AI Generated Render</h3>
                    <p className="text-white/60 text-xs">Photorealistic Interior Visualization</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowImageModal(false)}
                  className="p-2 bg-white/10 rounded-lg text-white/70 hover:text-white hover:bg-white/20 transition-colors"
                >
                  <XCircle className="w-5 h-5" />
                </button>
              </div>
              
              {/* Image Display */}
              <div className="relative bg-gray-100">
                <img
                  src={generatedImage}
                  alt="AI Generated Interior Design"
                  className="w-full h-auto max-h-[60vh] object-contain"
                />
                
                {/* Image Overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <p className="text-white text-sm">{currentRoom.name} - {selectedStyle.name} Style</p>
                  <p className="text-white/60 text-xs mt-1">
                    Generated with your current configuration
                  </p>
                </div>
              </div>
              
              {/* Prompt Info */}
              <div className="p-4 bg-gray-50 border-t">
                <p className="text-xs text-[#0A4B6B]/60 mb-2">AI Prompt:</p>
                <p className="text-sm text-[#0A4B6B] line-clamp-2">{imagePrompt}</p>
              </div>
              
              {/* Modal Actions */}
              <div className="p-4 flex gap-3 border-t">
                <Button
                  onClick={() => {
                    const link = document.createElement('a')
                    link.href = generatedImage
                    link.download = `design-${activeRoom}-${Date.now()}.png`
                    link.click()
                  }}
                  className="flex-1 btn-gold"
                >
                  <DownloadCloud className="w-4 h-4 mr-2" /> Download HD
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    navigator.share?.({
                      title: 'My Interior Design',
                      text: 'Check out this AI-generated interior design!',
                      url: window.location.href
                    })
                  }}
                  className="flex-1"
                >
                  <Share2 className="w-4 h-4 mr-2" /> Share
                </Button>
                <Button
                  variant="outline"
                  onClick={handleGenerateImage}
                  disabled={isGeneratingImage}
                  className="flex-1"
                >
                  {isGeneratingImage ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <>
                      <RefreshCw className="w-4 h-4 mr-2" /> Regenerate
                    </>
                  )}
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Generating Overlay */}
      <AnimatePresence>
        {isGeneratingImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/60 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              className="bg-white rounded-2xl p-8 text-center max-w-md"
            >
              <div className="w-16 h-16 bg-[#F2C07D]/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Wand2 className="w-8 h-8 text-[#F2C07D] animate-pulse" />
              </div>
              <h3 className="font-heading text-xl text-[#0A4B6B] italic mb-2">Creating Your Vision</h3>
              <p className="text-[#0A4B6B]/60 text-sm mb-4">
                AI is generating a photorealistic render of your {currentRoom.name.toLowerCase()}...
              </p>
              <div className="flex justify-center">
                <Loader2 className="w-6 h-6 text-[#0A4B6B] animate-spin" />
              </div>
              <div className="mt-4 bg-gray-100 rounded-full h-2 overflow-hidden">
                <motion.div
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 15, ease: 'linear' }}
                  className="h-full bg-gradient-to-r from-[#0A4B6B] to-[#F2C07D]"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Footer */}
      <div className="bg-gray-50 px-4 py-3 flex items-center justify-between text-xs">
        <div className="flex items-center gap-4 text-[#0A4B6B]/60">
          <span className="flex items-center gap-1">
            <Compass className="w-3 h-3" /> Vastu Compliant
          </span>
          <span className="flex items-center gap-1">
            <Check className="w-3 h-3" /> Real Dimensions
          </span>
        </div>
        <div className="text-[#0A4B6B]/40">
          Drag to rotate • Scroll to zoom • Click to select
        </div>
      </div>
    </div>
  )
}

export default VRDesignStudio

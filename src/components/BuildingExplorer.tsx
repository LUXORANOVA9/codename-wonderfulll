'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Building2, Waves, Dumbbell, Users, TreePine, Flower2, 
  Gamepad2, BookOpen, Music, Car, Wifi, Sun, Moon,
  ChevronUp, ChevronDown, Eye, X, Sparkles, Wind,
  Droplets, Zap, Home, Coffee, Utensils, Heart, Star
} from 'lucide-react'

// Floor data configuration
const FLOORS = Array.from({ length: 26 }, (_, i) => ({
  number: i + 1,
  type: i === 25 ? 'amenities' : i < 3 ? 'podium' : 'residential',
  label: i === 25 ? '26th - Rooftop Amenities' : 
         i === 0 ? 'Ground Floor' : 
         i < 3 ? `${i + 1}${getOrdinalSuffix(i + 1)} - Podium` :
         `${i + 1}${getOrdinalSuffix(i + 1)} - Residential`,
  units: i >= 3 && i < 26 ? Math.floor(Math.random() * 4) + 4 : 0
}))

function getOrdinalSuffix(n: number): string {
  if (n >= 11 && n <= 13) return 'th'
  switch (n % 10) {
    case 1: return 'st'
    case 2: return 'nd'
    case 3: return 'rd'
    default: return 'th'
  }
}

// Amenities data for 26th floor
const AMENITIES = [
  { id: 'pool', name: 'Infinity Pool', icon: Waves, x: 45, y: 20, desc: 'Panoramic skyline views while you swim', timing: '6 AM - 10 PM' },
  { id: 'gym', name: 'State-of-the-art Gym', icon: Dumbbell, x: 75, y: 35, desc: 'Premium equipment with personal trainer', timing: '5 AM - 11 PM' },
  { id: 'yoga', name: 'Yoga Deck', icon: Flower2, x: 25, y: 40, desc: 'Morning meditation with sunrise views', timing: '5 AM - 8 PM' },
  { id: 'garden', name: 'Rooftop Garden', icon: TreePine, x: 60, y: 55, desc: 'Landscaped greenery with seating areas', timing: '6 AM - 10 PM' },
  { id: 'lounge', name: 'Sky Lounge', icon: Coffee, x: 35, y: 70, desc: 'Coffee bar and relaxation zone', timing: '7 AM - 11 PM' },
  { id: 'kids', name: 'Kids Play Zone', icon: Gamepad2, x: 70, y: 75, desc: 'Safe play area with modern equipment', timing: '8 AM - 9 PM' },
  { id: 'library', name: 'Library Corner', icon: BookOpen, x: 20, y: 55, desc: 'Quiet reading space with city views', timing: '7 AM - 10 PM' },
  { id: 'bbq', name: 'BBQ Pavilion', icon: Utensils, x: 80, y: 60, desc: 'Outdoor dining with seating for 50', timing: '10 AM - 10 PM' }
]

// Unit type distribution
const UNIT_DISTRIBUTION = [
  { type: '1 BHK', floors: '5-12', color: '#F2C07D', count: 48 },
  { type: '2 BHK', floors: '3-20', color: '#2C7A7B', count: 72 },
  { type: '3 BHK', floors: '13-25', color: '#0A4B6B', count: 52 }
]

export function BuildingExplorer() {
  const [selectedFloor, setSelectedFloor] = useState<number | null>(null)
  const [hoveredAmenity, setHoveredAmenity] = useState<string | null>(null)
  const [showAmenitiesModal, setShowAmenitiesModal] = useState(false)
  const [viewMode, setViewMode] = useState<'building' | 'amenities'>('building')
  const containerRef = useRef<HTMLDivElement>(null)
  const [scrollPosition, setScrollPosition] = useState(0)

  // Auto-scroll floors
  useEffect(() => {
    if (viewMode !== 'building') return
    
    const interval = setInterval(() => {
      setScrollPosition(prev => (prev + 1) % 26)
    }, 3000)
    
    return () => clearInterval(interval)
  }, [viewMode])

  const getFloorColor = (floor: typeof FLOORS[0]) => {
    if (floor.type === 'amenities') return 'bg-gradient-to-r from-[#F2C07D] to-[#E5A94E]'
    if (floor.type === 'podium') return 'bg-gradient-to-r from-[#0A4B6B] to-[#0D5A7A]'
    return 'bg-gradient-to-r from-[#2C7A7B] to-[#3A8A8B]'
  }

  return (
    <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#0A4B6B] to-[#2C7A7B] p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-heading text-2xl italic">Building Explorer</h3>
            <p className="text-white/60 text-sm mt-1">26 Floors of Elevated Living</p>
          </div>
          
          <div className="flex gap-2">
            <button
              onClick={() => setViewMode('building')}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                viewMode === 'building' ? 'bg-[#F2C07D] text-[#0A4B6B]' : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              <Building2 className="w-4 h-4 inline mr-2" />Floors
            </button>
            <button
              onClick={() => setViewMode('amenities')}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                viewMode === 'amenities' ? 'bg-[#F2C07D] text-[#0A4B6B]' : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              <Sparkles className="w-4 h-4 inline mr-2" />Amenities
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        <AnimatePresence mode="wait">
          {viewMode === 'building' ? (
            <motion.div
              key="building-view"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="grid lg:grid-cols-3 gap-6"
            >
              {/* Building Visualization */}
              <div className="lg:col-span-2 relative">
                <div className="relative h-[500px] bg-gradient-to-b from-[#87CEEB]/20 to-[#FDF8F3] rounded-2xl overflow-hidden">
                  {/* Skyline background */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute bottom-0 left-1/4 w-16 h-32 bg-[#0A4B6B] rounded-t-lg" />
                    <div className="absolute bottom-0 left-1/3 w-12 h-24 bg-[#2C7A7B] rounded-t-lg" />
                    <div className="absolute bottom-0 right-1/4 w-20 h-40 bg-[#0A4B6B] rounded-t-lg" />
                  </div>

                  {/* Building structure */}
                  <div className="absolute left-1/2 -translate-x-1/2 bottom-8 w-48">
                    {/* Floors */}
                    <div className="flex flex-col-reverse gap-0.5">
                      {FLOORS.map((floor, index) => (
                        <motion.button
                          key={floor.number}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.02 }}
                          onClick={() => setSelectedFloor(selectedFloor === floor.number ? null : floor.number)}
                          onMouseEnter={() => setSelectedFloor(floor.number)}
                          className={`relative w-full h-4 rounded-sm transition-all cursor-pointer ${
                            getFloorColor(floor)
                          } ${selectedFloor === floor.number ? 'ring-2 ring-[#F2C07D] ring-offset-1 scale-105 z-10' : 'hover:brightness-110'}`}
                        >
                          {/* Floor number indicator */}
                          {(floor.number === 1 || floor.number === 26 || floor.number % 5 === 0) && (
                            <span className="absolute -left-10 top-1/2 -translate-y-1/2 text-[10px] text-[#0A4B6B] font-medium">
                              {floor.number}
                            </span>
                          )}
                          
                          {/* Floor type indicator */}
                          {floor.type === 'amenities' && (
                            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-0.5">
                              <Waves className="w-2 h-2 text-[#0A4B6B]" />
                              <Dumbbell className="w-2 h-2 text-[#0A4B6B]" />
                            </div>
                          )}
                        </motion.button>
                      ))}
                    </div>

                    {/* Ground level */}
                    <div className="w-full h-3 bg-[#0A4B6B] rounded-b-lg mt-1" />
                    <div className="w-56 h-2 bg-gray-300 rounded-full -mx-4 mt-1" />
                  </div>

                  {/* Floor Info Popup */}
                  <AnimatePresence>
                    {selectedFloor && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute top-4 right-4 bg-white rounded-xl p-4 shadow-xl max-w-xs"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold text-[#0A4B6B]">
                            Floor {selectedFloor}
                          </h4>
                          <button onClick={() => setSelectedFloor(null)} className="text-gray-400 hover:text-gray-600">
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-sm text-[#0A4B6B]/70">
                          {FLOORS[selectedFloor - 1]?.label}
                        </p>
                        {selectedFloor === 26 && (
                          <button
                            onClick={() => {
                              setViewMode('amenities')
                              setSelectedFloor(null)
                            }}
                            className="mt-3 w-full py-2 bg-[#F2C07D] text-[#0A4B6B] rounded-lg text-sm font-medium hover:bg-[#F2C07D]/90 transition-colors"
                          >
                            <Eye className="w-4 h-4 inline mr-1" /> Explore Amenities
                          </button>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Legend & Stats */}
              <div className="space-y-4">
                {/* Floor Type Legend */}
                <div className="bg-gray-50 rounded-xl p-4">
                  <h4 className="text-sm font-semibold text-[#0A4B6B] mb-3">Floor Types</h4>
                  <div className="space-y-2">
                    {[
                      { label: 'Rooftop Amenities', color: 'from-[#F2C07D] to-[#E5A94E]', desc: '26th Floor' },
                      { label: 'Premium Residences', color: 'from-[#2C7A7B] to-[#3A8A8B]', desc: 'Floors 4-25' },
                      { label: 'Podium & Parking', color: 'from-[#0A4B6B] to-[#0D5A7A]', desc: 'Ground - 3rd Floor' }
                    ].map((item) => (
                      <div key={item.label} className="flex items-center gap-3">
                        <div className={`w-6 h-4 rounded-sm bg-gradient-to-r ${item.color}`} />
                        <div>
                          <p className="text-sm text-[#0A4B6B]">{item.label}</p>
                          <p className="text-xs text-[#0A4B6B]/60">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Unit Distribution */}
                <div className="bg-gray-50 rounded-xl p-4">
                  <h4 className="text-sm font-semibold text-[#0A4B6B] mb-3">Unit Distribution</h4>
                  <div className="space-y-3">
                    {UNIT_DISTRIBUTION.map((unit) => (
                      <div key={unit.type} className="relative">
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-[#0A4B6B]">{unit.type}</span>
                          <span className="text-[#0A4B6B]/60">{unit.count} units</span>
                        </div>
                        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all"
                            style={{ width: `${(unit.count / 172) * 100}%`, backgroundColor: unit.color }}
                          />
                        </div>
                        <p className="text-xs text-[#0A4B6B]/50 mt-1">{unit.floors}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-[#0A4B6B] rounded-xl p-4 text-center text-white">
                    <p className="text-2xl font-heading italic">26</p>
                    <p className="text-xs text-white/60">Total Floors</p>
                  </div>
                  <div className="bg-[#2C7A7B] rounded-xl p-4 text-center text-white">
                    <p className="text-2xl font-heading italic">172</p>
                    <p className="text-xs text-white/60">Total Units</p>
                  </div>
                  <div className="bg-[#F2C07D] rounded-xl p-4 text-center text-[#0A4B6B]">
                    <p className="text-2xl font-heading italic">25+</p>
                    <p className="text-xs text-[#0A4B6B]/60">Amenities</p>
                  </div>
                  <div className="bg-gray-100 rounded-xl p-4 text-center text-[#0A4B6B]">
                    <p className="text-2xl font-heading italic">2028</p>
                    <p className="text-xs text-[#0A4B6B]/60">Possession</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="amenities-view"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              {/* Amenities Floor Plan */}
              <div className="relative bg-gradient-to-b from-[#87CEEB]/10 to-[#FDF8F3] rounded-2xl p-8 min-h-[400px]">
                {/* Floor plan background */}
                <div className="absolute inset-8 border-2 border-dashed border-[#0A4B6B]/20 rounded-xl" />
                
                {/* Center label */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                  <p className="text-[#0A4B6B] font-heading text-lg italic">26th Floor</p>
                  <p className="text-[#0A4B6B]/60 text-xs">Rooftop Amenities</p>
                </div>

                {/* Amenity hotspots */}
                {AMENITIES.map((amenity) => {
                  const Icon = amenity.icon
                  return (
                    <motion.button
                      key={amenity.id}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: AMENITIES.indexOf(amenity) * 0.1 }}
                      onMouseEnter={() => setHoveredAmenity(amenity.id)}
                      onMouseLeave={() => setHoveredAmenity(null)}
                      className={`absolute w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                        hoveredAmenity === amenity.id 
                          ? 'bg-[#F2C07D] scale-125 shadow-lg z-10' 
                          : 'bg-[#0A4B6B] hover:bg-[#0D5A7A]'
                      }`}
                      style={{ left: `${amenity.x}%`, top: `${amenity.y}%`, transform: 'translate(-50%, -50%)' }}
                    >
                      <Icon className={`w-5 h-5 ${hoveredAmenity === amenity.id ? 'text-[#0A4B6B]' : 'text-white'}`} />
                    </motion.button>
                  )
                })}

                {/* Amenity tooltip */}
                <AnimatePresence>
                  {hoveredAmenity && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute bottom-4 left-4 right-4 bg-white rounded-xl p-4 shadow-xl"
                    >
                      {(() => {
                        const amenity = AMENITIES.find(a => a.id === hoveredAmenity)
                        if (!amenity) return null
                        const Icon = amenity.icon
                        return (
                          <div className="flex items-start gap-3">
                            <div className="w-10 h-10 bg-[#F2C07D] rounded-lg flex items-center justify-center">
                              <Icon className="w-5 h-5 text-[#0A4B6B]" />
                            </div>
                            <div className="flex-1">
                              <h4 className="font-semibold text-[#0A4B6B]">{amenity.name}</h4>
                              <p className="text-sm text-[#0A4B6B]/70">{amenity.desc}</p>
                              <p className="text-xs text-[#F2C07D] mt-1">
                                <Clock className="w-3 h-3 inline mr-1" />{amenity.timing}
                              </p>
                            </div>
                          </div>
                        )
                      })()}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Amenities Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {AMENITIES.map((amenity) => {
                  const Icon = amenity.icon
                  return (
                    <motion.div
                      key={amenity.id}
                      whileHover={{ scale: 1.02 }}
                      className="bg-gray-50 rounded-xl p-4 hover:bg-[#F2C07D]/10 transition-colors cursor-pointer"
                      onMouseEnter={() => setHoveredAmenity(amenity.id)}
                      onMouseLeave={() => setHoveredAmenity(null)}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-8 bg-[#0A4B6B] rounded-lg flex items-center justify-center">
                          <Icon className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-sm font-medium text-[#0A4B6B]">{amenity.name}</span>
                      </div>
                      <p className="text-xs text-[#0A4B6B]/60">{amenity.timing}</p>
                    </motion.div>
                  )
                })}
              </div>

              {/* Back button */}
              <button
                onClick={() => setViewMode('building')}
                className="w-full py-3 bg-[#0A4B6B] text-white rounded-xl font-medium hover:bg-[#0D5A7A] transition-colors"
              >
                <Building2 className="w-4 h-4 inline mr-2" />Back to Building View
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

// Clock icon component
function Clock({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  )
}

export default BuildingExplorer

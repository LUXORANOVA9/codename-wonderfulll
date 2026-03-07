'use client'

// Shree Tisai Grand - Luxury Real Estate Website
// Updated: Force clean reload

import { useRef, useEffect, useState, useCallback, useMemo, Suspense, lazy } from 'react'
import { motion, useScroll, useTransform, AnimatePresence, useMotionValue, useSpring } from 'framer-motion'
import dynamic from 'next/dynamic'
import { 
  MapPin, Clock, Building2, Shield, TreePine, Waves, Dumbbell, 
  Users, ChevronDown, Menu, X, Play, Phone, Mail, Calendar,
  Home as HomeIcon, Car, ShoppingBag, Heart, GraduationCap, Building,
  Plane, MessageCircle, XCircle, CheckCircle, Loader2, ZoomIn,
  ChevronLeft, ChevronRight, Compass, Bed, Bath, Sun, Utensils,
  Landmark, Hospital, School, Train, Navigation, CalendarCheck,
  AlertCircle, Info, Star, Sparkles, Send, ArrowRight, Gift,
  Download, Maximize2, Eye, Volume2, VolumeX, RotateCcw,
  Mic, MicOff, Moon, Camera, Move3d, Palette, Sofa, Lamp,
  Armchair, Bath as BathIcon, ChefHat, Tv, Wifi, Car as CarIcon,
  Flower2, Gamepad2, BookOpen, Music, Wind, Droplets, Zap,
  Share2, BookmarkPlus, Printer, QrCode, Globe, Headphones, TrendingUp
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

// Dynamically import VRDesignStudio (Three.js requires client-side)
const VRDesignStudio = dynamic(() => import('@/components/VRDesignStudio').then(mod => ({ default: mod.VRDesignStudio })), {
  ssr: false,
  loading: () => (
    <div className="bg-white rounded-3xl shadow-xl p-8 text-center">
      <Loader2 className="w-8 h-8 text-[#0A4B6B] animate-spin mx-auto mb-4" />
      <p className="text-[#0A4B6B]">Loading VR Design Studio...</p>
    </div>
  )
})

// Dynamically import BuildingExplorer
const BuildingExplorer = dynamic(() => import('@/components/BuildingExplorer').then(mod => ({ default: mod.BuildingExplorer })), {
  ssr: false,
  loading: () => (
    <div className="bg-white rounded-3xl shadow-xl p-8 text-center">
      <Loader2 className="w-8 h-8 text-[#0A4B6B] animate-spin mx-auto mb-4" />
      <p className="text-[#0A4B6B]">Loading Building Explorer...</p>
    </div>
  )
})

// ============================================
// CONSTANTS & DATA
// ============================================
const galleryImages = [
  { id: '1', src: '/worm-eye-view.jpg', alt: 'Worm Eye View', category: 'exterior', title: 'Architectural Grandeur' },
  { id: '2', src: '/road-side-view.jpg', alt: 'Road Side View', category: 'location', title: 'Prime Location' },
  { id: '3', src: '/gallery-1.jpg', alt: 'Building Exterior', category: 'exterior', title: 'Modern Architecture' },
  { id: '4', src: '/gallery-2.jpg', alt: 'Amenities View', category: 'amenities', title: 'Rooftop Oasis' },
  { id: '5', src: '/commercial-closeup.jpg', alt: 'Commercial Podium', category: 'commercial', title: 'Commercial Podium' },
  { id: '6', src: '/diorama-3d-1.png', alt: '3D Visualization', category: '3d', title: '3D Visualization' },
  { id: '7', src: '/diorama-3d-2.png', alt: '3D Model View', category: '3d', title: 'Project Overview' },
  { id: '8', src: '/concept-plan.png', alt: 'Concept Plan', category: 'planning', title: 'Master Plan' },
  { id: '9', src: '/diorama-3d-3.png', alt: 'Interior Preview', category: 'interior', title: 'Interior Preview' },
  { id: '10', src: '/diorama-3d-4.png', alt: 'Amenities View', category: 'amenities', title: 'Lifestyle Amenities' },
  { id: '11', src: '/worm-eye-view-2.jpg', alt: 'Grand View', category: 'exterior', title: 'Sky-High Living' },
  { id: '12', src: '/create-3d.png', alt: '3D Render', category: '3d', title: 'Premium Finishes' }
]

const galleryCategories = [
  { id: 'all', label: 'All' },
  { id: 'exterior', label: 'Exterior' },
  { id: 'interior', label: 'Interior' },
  { id: 'amenities', label: 'Amenities' },
  { id: '3d', label: '3D Views' }
]

const virtualTourStops = [
  { id: 'entrance', title: 'Grand Entrance', description: 'Step into luxury with our impressive entrance lobby featuring Italian marble flooring and designer lighting', image: '/gallery-1.jpg', duration: '0:30' },
  { id: 'lobby', title: 'Lobby Area', description: 'Elegant waiting areas with premium finishes, 24/7 concierge service, and climate-controlled environment', image: '/commercial-closeup.jpg', duration: '0:45' },
  { id: 'apartment1', title: '1 BHK Showcase', description: 'Smart 450 sq.ft. living with optimized space utilization and modern amenities', image: '/diorama-3d-3.png', duration: '1:00' },
  { id: 'apartment2', title: '2 BHK Premium', description: 'Spacious 650 sq.ft. with premium finishes, modular kitchen provision, and balcony views', image: '/create-3d.png', duration: '1:15' },
  { id: 'apartment3', title: '3 BHK Luxury', description: 'Expansive 850 sq.ft. featuring master suite, walk-in wardrobe, and panoramic windows', image: '/diorama-3d-1.png', duration: '1:30' },
  { id: 'amenities', title: 'Rooftop Amenities', description: 'Infinity pool, yoga deck, gym, and children\'s play area at 26th floor with stunning views', image: '/gallery-2.jpg', duration: '2:00' },
  { id: 'view', title: 'Panoramic View', description: 'Stunning city views from every angle - watch the sunrise over the hills and sunset over the city', image: '/worm-eye-view.jpg', duration: '0:30' }
]

const testimonials = [
  { id: '1', name: 'Rajesh Sharma', unitType: '3 BHK', floor: '15th Floor', rating: 5, quote: 'The quality of construction and attention to detail is exceptional. Our family found our dream home here.', designation: 'Business Owner', avatar: 'RS', verified: true },
  { id: '2', name: 'Priya & Amit Mehta', unitType: '2 BHK', floor: '10th Floor', rating: 5, quote: 'From the first visit to booking, the experience was seamless. The location is perfect for our daily commute.', designation: 'IT Professionals', avatar: 'PM', verified: true },
  { id: '3', name: 'Suresh Patil', unitType: '2 BHK', floor: '20th Floor', rating: 5, quote: 'Har maa-baap ka sapna... apne baccho ko behtar zindagi dena. This project made that dream come true for me.', designation: 'Teacher', avatar: 'SP', verified: true },
  { id: '4', name: 'Neha Kulkarni', unitType: '1 BHK', floor: '5th Floor', rating: 5, quote: 'As a first-time homebuyer, I was nervous. The team guided me through every step. Couldn\'t be happier!', designation: 'Bank Manager', avatar: 'NK', verified: true },
  { id: '5', name: 'Vikram Desai', unitType: '3 BHK', floor: '22nd Floor', rating: 5, quote: 'The amenities are world-class. My kids love the play area, and the infinity pool is simply stunning.', designation: 'Doctor', avatar: 'VD', verified: true },
  { id: '6', name: 'Anjali & Rahul Verma', unitType: '2 BHK', floor: '18th Floor', rating: 5, quote: 'We looked at 15+ projects before choosing Shree Tisai Grand. Best decision ever. Value for money!', designation: 'Entrepreneurs', avatar: 'AV', verified: true }
]

const constructionPhases = [
  { id: '1', name: 'Foundation & Structure', description: 'Building foundation and structural framework completed with seismic-resistant design', progress: 100, status: 'completed', icon: Building2 },
  { id: '2', name: 'Floor Construction', description: 'All 26 floors under construction with premium quality materials', progress: 78, status: 'in-progress', icon: Building },
  { id: '3', name: 'External Facade', description: 'Premium exterior finishing and facade work with weather-resistant coating', progress: 45, status: 'in-progress', icon: Sun },
  { id: '4', name: 'Internal Finishing', description: 'Interior walls, flooring, and painting with premium finishes', progress: 25, status: 'in-progress', icon: Palette },
  { id: '5', name: 'Amenities Development', description: 'Rooftop amenities, infinity pool, and common areas', progress: 18, status: 'in-progress', icon: Waves },
  { id: '6', name: 'Final Touches', description: 'Landscaping, final inspections, and handover preparation', progress: 0, status: 'upcoming', icon: TreePine }
]

const nearbyPlaces = [
  { id: '1', name: 'Siddhivinayak Hospital', type: 'hospital', time: '1 min', icon: Hospital, distance: '0.3 km' },
  { id: '2', name: 'Prasad Food Divine', type: 'restaurant', time: '1 min', icon: Utensils, distance: '0.2 km' },
  { id: '3', name: 'RK Bazar', type: 'shopping', time: '1 min', icon: ShoppingBag, distance: '0.3 km' },
  { id: '4', name: 'Kalyan Station', type: 'transit', time: '5 min', icon: Train, distance: '1.8 km' },
  { id: '5', name: "St. Jude's School", type: 'school', time: '4 min', icon: School, distance: '1.2 km' },
  { id: '6', name: 'Metro Mall', type: 'shopping', time: '7 min', icon: ShoppingBag, distance: '2.5 km' },
  { id: '7', name: 'Fortis Hospital', type: 'hospital', time: '10 min', icon: Hospital, distance: '4 km' },
  { id: '8', name: "St. Mary's School", type: 'school', time: '9 min', icon: School, distance: '3 km' }
]

const timeSlots = [
  { value: '10:00', label: '10:00 AM' },
  { value: '11:00', label: '11:00 AM' },
  { value: '12:00', label: '12:00 PM' },
  { value: '14:00', label: '2:00 PM' },
  { value: '15:00', label: '3:00 PM' },
  { value: '16:00', label: '4:00 PM' },
  { value: '17:00', label: '5:00 PM' },
  { value: '18:00', label: '6:00 PM' }
]

const floorPlanRooms = [
  { id: 'living', name: 'Living Room', type: 'living', area: '180 sq.ft.', x: 5, y: 5, width: 45, height: 35, features: ['Large windows', 'Balcony access', 'AC provision', 'TV point'] },
  { id: 'master', name: 'Master Bedroom', type: 'bedroom', area: '140 sq.ft.', x: 52, y: 5, width: 43, height: 30, features: ['Attached bathroom', 'Wardrobe space', 'AC provision', 'Study corner'] },
  { id: 'bedroom2', name: 'Bedroom 2', type: 'bedroom', area: '120 sq.ft.', x: 52, y: 38, width: 43, height: 28, features: ['Built-in wardrobe', 'AC provision', 'Large window', 'TV point'] },
  { id: 'kitchen', name: 'Kitchen', type: 'kitchen', area: '80 sq.ft.', x: 5, y: 43, width: 25, height: 25, features: ['Modular provision', 'Chimney point', 'Water purifier point', 'Multiple electrical points'] },
  { id: 'bath1', name: 'Bathroom', type: 'bathroom', area: '45 sq.ft.', x: 32, y: 43, width: 18, height: 18, features: ['Premium fittings', 'Geyser point', 'Exhaust provision', 'Anti-skid tiles'] }
]

const unitTypes = [
  { type: '1 BHK', size: '450 sq.ft.', price: '₹49.99 L*', features: ['Smart Layout', '1 Bathroom', 'Balcony'] },
  { type: '2 BHK', size: '650 sq.ft.', price: '₹74.99 L*', features: ['Spacious Living', '2 Bathrooms', '2 Balconies'] },
  { type: '3 BHK', size: '850 sq.ft.', price: '₹99.99 L*', features: ['Master Suite', '2 Bathrooms', '3 Balconies'] }
]

const roomThemes = [
  { id: 'modern', name: 'Modern Minimal', primary: '#FFFFFF', secondary: '#2C3E50', accent: '#3498DB' },
  { id: 'warm', name: 'Warm Earth', primary: '#F5E6D3', secondary: '#8B4513', accent: '#D2691E' },
  { id: 'cool', name: 'Cool Blue', primary: '#E8F4F8', secondary: '#1A5276', accent: '#5DADE2' },
  { id: 'nature', name: 'Nature Green', primary: '#E8F8F5', secondary: '#145A32', accent: '#27AE60' }
]

const amenities = [
  { icon: Waves, name: 'Infinity Pool', floor: '26th Floor', desc: 'Panoramic views while you swim' },
  { icon: Dumbbell, name: 'State-of-the-art Gym', floor: '26th Floor', desc: 'Premium equipment & trainer' },
  { icon: TreePine, name: 'Rooftop Garden', floor: '26th Floor', desc: 'Landscaped serenity' },
  { icon: Flower2, name: 'Yoga Deck', floor: '26th Floor', desc: 'Morning meditation space' },
  { icon: Gamepad2, name: 'Kids Play Area', floor: '3rd Floor', desc: 'Safe & fun environment' },
  { icon: Users, name: 'Community Hall', floor: 'Ground Floor', desc: '200+ capacity event space' },
  { icon: BookOpen, name: 'Library Lounge', floor: '3rd Floor', desc: 'Quiet reading corner' },
  { icon: Music, name: 'Music Room', floor: '3rd Floor', desc: 'Soundproof practice space' },
  { icon: Car, name: 'EV Charging', floor: 'Basement', desc: 'Future-ready parking' },
  { icon: Wifi, name: 'Smart Home Ready', floor: 'All Units', desc: 'IoT compatible infrastructure' }
]

// Developer Information
const developerInfo = {
  name: 'Tisai Enterprises',
  established: 2010,
  projectsDelivered: 15,
  totalArea: '2.5 Million sq.ft.',
  happyFamilies: 2000,
  description: 'A trusted name in Kalyan\'s real estate landscape, Tisai Enterprises has been crafting quality homes for over a decade. Our commitment to transparency, timely delivery, and superior construction quality has earned us the trust of thousands of families.',
  achievements: [
    { label: 'Years of Excellence', value: '14+', icon: Calendar },
    { label: 'Projects Delivered', value: '15', icon: Building2 },
    { label: 'Happy Families', value: '2000+', icon: Users },
    { label: 'Total Development', value: '2.5M sq.ft.', icon: Landmark }
  ],
  certifications: ['ISO 9001:2015', 'RERA Registered', 'CREDAI Member', 'ISO 14001:2015']
}

// RERA Information
const reraInfo = {
  projectRera: 'P51700054347',
  projectName: 'Shree Tisai Grand',
  promoter: 'Tisai Enterprises',
  validTill: 'December 2028',
  projectType: 'Residential',
  totalUnits: 320,
  totalArea: '4.5 Acres',
  address: 'Tisgaon, Kalyan East, Thane District, Maharashtra',
  verificationUrl: 'https://maharera.mahaonline.gov.in'
}

// Payment Schedule
const paymentSchedule = [
  { phase: 'Booking', percentage: 10, amount: '₹5-10 L', description: 'Token amount & agreement', status: 'due' },
  { phase: 'Foundation', percentage: 20, amount: '₹10-20 L', description: 'On completion of foundation', status: 'upcoming' },
  { phase: 'Structure', percentage: 25, amount: '₹12-25 L', description: 'On completion of RCC structure', status: 'upcoming' },
  { phase: 'Brickwork', percentage: 15, amount: '₹7-15 L', description: 'On completion of brickwork', status: 'upcoming' },
  { phase: 'Flooring & Finishing', percentage: 15, amount: '₹7-15 L', description: 'On completion of internal work', status: 'upcoming' },
  { phase: 'Possession', percentage: 15, amount: '₹7-15 L', description: 'At the time of handover', status: 'upcoming' }
]

// Floor Availability Data
const floorAvailability = [
  { floor: '26th', status: 'amenities', units: 0 },
  { floor: '25th', status: 'premium', available: 2, total: 6 },
  { floor: '24th', status: 'premium', available: 3, total: 6 },
  { floor: '23rd', status: 'available', available: 4, total: 6 },
  { floor: '22nd', status: 'limited', available: 2, total: 6 },
  { floor: '21st', status: 'available', available: 5, total: 6 },
  { floor: '20th', status: 'sold', available: 0, total: 6 },
  { floor: '19th', status: 'limited', available: 1, total: 6 },
  { floor: '18th', status: 'available', available: 3, total: 6 },
  { floor: '17th', status: 'available', available: 4, total: 6 },
  { floor: '16th', status: 'sold', available: 0, total: 6 },
  { floor: '15th', status: 'limited', available: 2, total: 6 },
  { floor: '14th', status: 'available', available: 4, total: 6 },
  { floor: '13th', status: 'available', available: 5, total: 6 },
  { floor: '12th', status: 'limited', available: 1, total: 6 },
  { floor: '11th', status: 'available', available: 3, total: 6 },
  { floor: '10th', status: 'sold', available: 0, total: 6 },
  { floor: '9th', status: 'available', available: 4, total: 6 },
  { floor: '8th', status: 'limited', available: 2, total: 6 },
  { floor: '7th', status: 'available', available: 5, total: 6 },
  { floor: '6th', status: 'available', available: 4, total: 6 },
  { floor: '5th', status: 'limited', available: 1, total: 6 },
  { floor: '4th', status: 'available', available: 3, total: 6 },
  { floor: '3rd', status: 'amenities', units: 0 },
  { floor: '2nd', status: 'parking', units: 0 },
  { floor: 'Ground', status: 'lobby', units: 0 }
]

// Investment Benefits
const investmentBenefits = [
  {
    icon: TrendingUp,
    title: 'High Appreciation Potential',
    description: 'Kalyan East is one of the fastest-growing suburbs with 15-20% annual appreciation',
    highlight: '20% CAGR'
  },
  {
    icon: Train,
    title: 'Metro Connectivity',
    description: 'Upcoming Metro station just 5 minutes away - property values set to surge',
    highlight: '5 min to Metro'
  },
  {
    icon: Building2,
    title: 'Premium Amenities',
    description: '26th floor rooftop amenities with infinity pool - unmatched in the region',
    highlight: '25+ Amenities'
  },
  {
    icon: Shield,
    title: 'RERA Protected',
    description: 'Your investment is protected under MahaRERA with guaranteed delivery timeline',
    highlight: '100% Secure'
  },
  {
    icon: Landmark,
    title: 'Landlord Opportunity',
    description: 'High rental demand from IT professionals working in nearby tech parks',
    highlight: '₹25K+ Rent'
  },
  {
    icon: TreePine,
    title: 'Green Living',
    description: '40% open spaces, rainwater harvesting, and solar-powered common areas',
    highlight: 'Eco-Friendly'
  }
]

// ============================================
// UTILITY FUNCTIONS
// ============================================
const formatCurrency = (value: number) => 
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value)

// ============================================
// COMPONENTS
// ============================================

// Navbar
function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
      
      // Update active section based on scroll position
      const sections = ['home', 'about', 'gallery', 'virtualtour', 'floorplans', 'progress', 'contact']
      for (const section of sections.reverse()) {
        const element = document.getElementById(section)
        if (element && window.scrollY >= element.offsetTop - 100) {
          setActiveSection(section)
          break
        }
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Virtual Tour', href: '#virtualtour' },
    { label: 'Floor Plans', href: '#floorplans' },
    { label: 'Progress', href: '#progress' },
    { label: 'Contact', href: '#contact' }
  ]

  const scrollToSection = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
    setIsMobileMenuOpen(false)
  }

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-[#0A4B6B]/95 backdrop-blur-xl shadow-lg' : 'bg-transparent'}`}
      >
        <div className="max-w-7xl mx-auto px-4 lg:px-16">
          <div className="flex items-center justify-between py-4">
            <div className="flex flex-col cursor-pointer" onClick={() => scrollToSection('#home')}>
              <span className="text-[10px] tracking-[0.3em] text-[#F2C07D] uppercase">Shree</span>
              <span className="font-heading text-xl text-white italic">Tisai Grand</span>
            </div>
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <button 
                  key={link.href} 
                  onClick={() => scrollToSection(link.href)} 
                  className={`text-sm px-3 py-2 rounded-full transition-all ${
                    activeSection === link.href.slice(1) 
                      ? 'text-white bg-white/10' 
                      : 'text-white/70 hover:text-[#F2C07D]'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </nav>
            <div className="hidden lg:flex items-center gap-4">
              <Button onClick={() => scrollToSection('#contact')} className="btn-gold">
                <Calendar className="w-4 h-4 mr-2" />Book Site Visit
              </Button>
            </div>
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="lg:hidden text-white p-2">
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
        <div className="bg-[#0A4B6B]/90 border-t border-white/10 py-2 hidden lg:block">
          <div className="max-w-7xl mx-auto px-16 flex items-center justify-between text-xs text-white/60">
            <span>MahaRERA: P51700054347</span>
            <span>Possession: December 2028</span>
            <span className="text-[#F2C07D]">Kalyan East, Thane District</span>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 bg-[#0A4B6B] lg:hidden">
            <nav className="flex flex-col items-center justify-center h-full gap-6">
              {navLinks.map((link, i) => (
                <motion.button key={link.href} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} onClick={() => scrollToSection(link.href)} className="font-heading text-2xl text-white italic hover:text-[#F2C07D]">
                  {link.label}
                </motion.button>
              ))}
              <Button className="btn-gold mt-4">Book Site Visit</Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

// WhatsApp Button
function WhatsAppButton() {
  return (
    <motion.a
      href="https://wa.me/919876543210?text=Hi!%20I'm%20interested%20in%20Shree%20Tisai%20Grand."
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 2, type: 'spring' }}
      className="fixed bottom-6 right-6 z-[90] w-14 h-14 bg-[#25D366] rounded-full shadow-lg flex items-center justify-center hover:shadow-xl hover:scale-110 transition-all group"
    >
      <MessageCircle className="w-7 h-7 text-white" />
      <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }} transition={{ duration: 2, repeat: Infinity }} className="absolute inset-0 bg-[#25D366] rounded-full -z-10" />
      <span className="absolute right-full mr-3 bg-white text-gray-800 px-3 py-1.5 rounded-full text-sm font-medium shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
        Chat with us
      </span>
    </motion.a>
  )
}

// Voice Search Component
function VoiceSearch({ onResult }: { onResult: (text: string) => void }) {
  const [isListening, setIsListening] = useState(false)
  const [transcript, setTranscript] = useState('')

  useEffect(() => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      return
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
    const recognition = new SpeechRecognition()
    
    recognition.continuous = false
    recognition.interimResults = true
    recognition.lang = 'en-IN'

    recognition.onresult = (event: any) => {
      const current = event.resultIndex
      const result = event.results[current][0].transcript
      setTranscript(result)
      
      if (event.results[current].isFinal) {
        onResult(result)
        setIsListening(false)
      }
    }

    recognition.onerror = () => {
      setIsListening(false)
    }

    recognition.onend = () => {
      setIsListening(false)
    }

    if (isListening) {
      recognition.start()
    }

    return () => {
      recognition.stop()
    }
  }, [isListening, onResult])

  const toggleListening = () => {
    if (isListening) {
      setIsListening(false)
    } else {
      setTranscript('')
      setIsListening(true)
    }
  }

  return (
    <button
      onClick={toggleListening}
      className={`p-2 rounded-full transition-all ${isListening ? 'bg-red-500 text-white animate-pulse' : 'bg-white/10 text-white hover:bg-white/20'}`}
      title="Voice Search"
    >
      {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
    </button>
  )
}

// AI Chat Assistant
function AIChatAssistant() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; content: string }[]>([
    { role: 'assistant', content: "👋 Namaste! I'm Tisai, your AI assistant for Shree Tisai Grand. How can I help you find your dream home today?" }
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })

  useEffect(() => { scrollToBottom() }, [messages])

  const handleSend = async () => {
    if (!input.trim() || isLoading) return

    const userMessage = input.trim()
    setInput('')
    setMessages(prev => [...prev, { role: 'user', content: userMessage }])
    setIsLoading(true)
    setIsTyping(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMessage,
          history: messages.slice(-6)
        })
      })
      const data = await response.json()
      
      // Simulate typing effect
      setIsTyping(false)
      setMessages(prev => [...prev, { role: 'assistant', content: data.response || data.fallback || "I'm here to help! Could you please tell me more about what you're looking for?" }])
    } catch {
      setIsTyping(false)
      setMessages(prev => [...prev, { role: 'assistant', content: "I'm here to help! Could you please tell me more about what you're looking for?" }])
    } finally {
      setIsLoading(false)
    }
  }

  const handleVoiceResult = (text: string) => {
    setInput(text)
    setTimeout(() => handleSend(), 500)
  }

  const quickActions = [
    { label: '🏠 Pricing', message: 'What are the prices for different unit types?' },
    { label: '📍 Location', message: 'Tell me about the location and connectivity' },
    { label: '📅 Site Visit', message: 'I want to schedule a site visit' },
    { label: '💰 EMI', message: 'Help me calculate EMI for a 2 BHK' }
  ]

  return (
    <>
      {/* Chat Button */}
      <motion.button
        onClick={() => setIsOpen(true)}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 2.5 }}
        className="fixed bottom-24 right-6 z-[90] w-14 h-14 bg-gradient-to-r from-[#0A4B6B] to-[#2C7A7B] rounded-full shadow-lg flex items-center justify-center hover:shadow-xl transition-all group"
      >
        <Sparkles className="w-6 h-6 text-white" />
        <span className="absolute right-full mr-3 bg-white text-gray-800 px-3 py-1.5 rounded-full text-sm font-medium shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          AI Assistant
        </span>
      </motion.button>

      {/* Chat Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-6 z-[100] w-[380px] max-w-[calc(100vw-3rem)] bg-white rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#0A4B6B] to-[#2C7A7B] p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#F2C07D] rounded-full flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-[#0A4B6B]" />
                </div>
                <div>
                  <h3 className="text-white font-semibold">Tisai AI</h3>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <p className="text-white/60 text-xs">Always here to help</p>
                  </div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white/60 hover:text-white p-1">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="h-80 overflow-y-auto p-4 space-y-3 bg-gray-50">
              {messages.map((msg, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${msg.role === 'user' ? 'bg-[#0A4B6B] text-white rounded-br-none' : 'bg-white shadow-sm rounded-bl-none border border-gray-100'}`}>
                    {msg.content}
                  </div>
                </motion.div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white shadow-sm p-3 rounded-2xl rounded-bl-none border border-gray-100">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" />
                      <span className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                      <span className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Actions */}
            <div className="flex gap-2 p-2 border-t border-gray-100 overflow-x-auto bg-white">
              {quickActions.map((action) => (
                <button
                  key={action.label}
                  onClick={() => { setInput(action.message); setTimeout(() => handleSend(), 100) }}
                  className="flex-shrink-0 px-3 py-1.5 bg-gray-50 hover:bg-[#0A4B6B]/5 hover:text-[#0A4B6B] rounded-full text-xs text-gray-600 transition-colors border border-gray-100"
                >
                  {action.label}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="p-3 border-t border-gray-100 flex gap-2 bg-white">
              <VoiceSearch onResult={handleVoiceResult} />
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask me anything..."
                className="flex-1 px-4 py-2 bg-gray-50 rounded-full text-sm outline-none focus:ring-2 focus:ring-[#0A4B6B]/20 transition-all"
              />
              <button onClick={handleSend} disabled={isLoading} className="w-10 h-10 bg-[#0A4B6B] rounded-full flex items-center justify-center text-white hover:bg-[#0D5A7A] transition-colors disabled:opacity-50">
                <Send className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

// Enhanced Virtual Tour Component with 360° Viewer
function VirtualTour() {
  const [currentStop, setCurrentStop] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(false)
  const [rotation, setRotation] = useState(0)
  const [showInfo, setShowInfo] = useState(true)
  const containerRef = useRef<HTMLDivElement>(null)
  const isDragging = useRef(false)
  const startX = useRef(0)

  useEffect(() => {
    if (!isAutoPlay) return
    const interval = setInterval(() => {
      setCurrentStop((prev) => (prev + 1) % virtualTourStops.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [isAutoPlay])

  // 360° rotation simulation
  const handleMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true
    startX.current = e.clientX
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current) return
    const delta = e.clientX - startX.current
    setRotation(prev => prev + delta * 0.5)
    startX.current = e.clientX
  }

  const handleMouseUp = () => {
    isDragging.current = false
  }

  return (
    <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
      {/* Main View */}
      <div 
        className="relative aspect-video cursor-grab active:cursor-grabbing"
        ref={containerRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStop}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0"
            style={{ transform: `rotateY(${rotation}deg)` }}
          >
            <img
              src={virtualTourStops[currentStop].image}
              alt={virtualTourStops[currentStop].title}
              className="w-full h-full object-cover"
              draggable={false}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A4B6B]/80 via-transparent to-transparent" />
            
            {/* Hotspots */}
            {currentStop === 0 && (
              <>
                <motion.div
                  className="absolute top-1/3 left-1/4 w-8 h-8 bg-[#F2C07D] rounded-full flex items-center justify-center cursor-pointer animate-pulse"
                  whileHover={{ scale: 1.2 }}
                  title="Main Entrance"
                >
                  <Compass className="w-4 h-4 text-[#0A4B6B]" />
                </motion.div>
                <motion.div
                  className="absolute top-1/2 right-1/3 w-8 h-8 bg-[#F2C07D] rounded-full flex items-center justify-center cursor-pointer animate-pulse"
                  whileHover={{ scale: 1.2 }}
                  title="Lobby"
                >
                  <Building className="w-4 h-4 text-[#0A4B6B]" />
                </motion.div>
              </>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Info Overlay */}
        {showInfo && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute bottom-6 left-6 right-6"
          >
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-[#F2C07D] text-[#0A4B6B] text-xs px-2 py-0.5 rounded-full font-semibold">
                  {virtualTourStops[currentStop].duration}
                </span>
                <h3 className="font-heading text-xl text-white italic">{virtualTourStops[currentStop].title}</h3>
              </div>
              <p className="text-white/80 text-sm">{virtualTourStops[currentStop].description}</p>
            </div>
          </motion.div>
        )}

        {/* Controls */}
        <div className="absolute top-4 right-4 flex gap-2">
          <button onClick={() => setShowInfo(!showInfo)} className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors">
            <Info className="w-5 h-5" />
          </button>
          <button onClick={() => setIsAutoPlay(!isAutoPlay)} className={`w-10 h-10 backdrop-blur-sm rounded-full flex items-center justify-center transition-colors ${isAutoPlay ? 'bg-[#F2C07D] text-[#0A4B6B]' : 'bg-white/20 text-white hover:bg-white/30'}`}>
            {isAutoPlay ? <VolumeX className="w-5 h-5" /> : <Play className="w-5 h-5" />}
          </button>
          <button onClick={() => { setCurrentStop(0); setRotation(0) }} className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors">
            <RotateCcw className="w-5 h-5" />
          </button>
          <button className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors">
            <Maximize2 className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Arrows */}
        <button onClick={() => { setCurrentStop((prev) => (prev - 1 + virtualTourStops.length) % virtualTourStops.length); setRotation(0) }} className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button onClick={() => { setCurrentStop((prev) => (prev + 1) % virtualTourStops.length); setRotation(0) }} className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors">
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* 360° Indicator */}
        <div className="absolute top-4 left-4 flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1.5">
          <Move3d className="w-4 h-4 text-white" />
          <span className="text-white text-xs font-medium">360° View</span>
        </div>
      </div>

      {/* Tour Stops */}
      <div className="p-4 bg-gray-50">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {virtualTourStops.map((stop, i) => (
            <button
              key={stop.id}
              onClick={() => { setCurrentStop(i); setRotation(0) }}
              className={`flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-2 ${
                i === currentStop 
                  ? 'bg-[#0A4B6B] text-white' 
                  : 'bg-white text-[#0A4B6B] hover:bg-gray-100 border border-gray-200'
              }`}
            >
              <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-xs">{i + 1}</span>
              {stop.title}
            </button>
          ))}
        </div>
        
        {/* Progress Bar */}
        <div className="flex gap-1 mt-3">
          {virtualTourStops.map((_, i) => (
            <button
              key={i}
              onClick={() => { setCurrentStop(i); setRotation(0) }}
              className={`h-1 flex-1 rounded-full transition-all ${
                i === currentStop ? 'bg-[#0A4B6B]' : i < currentStop ? 'bg-[#0A4B6B]/30' : 'bg-gray-200'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

// Enhanced Testimonials Carousel
function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(true)

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)

  useEffect(() => {
    if (!isAutoPlay) return
    const interval = setInterval(nextSlide, 7000)
    return () => clearInterval(interval)
  }, [isAutoPlay])

  return (
    <div className="relative max-w-4xl mx-auto" onMouseEnter={() => setIsAutoPlay(false)} onMouseLeave={() => setIsAutoPlay(true)}>
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ type: 'spring', stiffness: 100 }}
          className="bg-white rounded-3xl p-8 md:p-12 shadow-xl text-center relative overflow-hidden"
        >
          {/* Quote Icon */}
          <div className="absolute top-6 left-6 text-[#0A4B6B]/10">
            <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
          </div>

          {/* Stars */}
          <div className="flex justify-center gap-1 mb-6">
            {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
              >
                <Star className="w-6 h-6 fill-[#F2C07D] text-[#F2C07D]" />
              </motion.span>
            ))}
          </div>

          {/* Quote */}
          <blockquote className="font-heading text-xl md:text-2xl text-[#0A4B6B] italic leading-relaxed mb-8">
            &ldquo;{testimonials[currentIndex].quote}&rdquo;
          </blockquote>

          {/* Author */}
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 bg-gradient-to-br from-[#0A4B6B] to-[#2C7A7B] rounded-full flex items-center justify-center mb-4 ring-4 ring-[#F2C07D]/30">
              <span className="text-white font-semibold text-xl">{testimonials[currentIndex].avatar}</span>
            </div>
            <div className="flex items-center gap-2 mb-1">
              <h4 className="font-semibold text-[#0A4B6B] text-lg">{testimonials[currentIndex].name}</h4>
              {testimonials[currentIndex].verified && (
                <CheckCircle className="w-5 h-5 text-green-500" />
              )}
            </div>
            <p className="text-[#F2C07D] font-medium">{testimonials[currentIndex].unitType} • {testimonials[currentIndex].floor}</p>
            <p className="text-[#0A4B6B]/60 text-sm">{testimonials[currentIndex].designation}</p>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex justify-center items-center gap-6 mt-8">
        <button onClick={prevSlide} className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-[#0A4B6B] hover:bg-gray-50 transition-colors">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <div className="flex gap-2">
          {testimonials.map((_, i) => (
            <button 
              key={i} 
              onClick={() => setCurrentIndex(i)} 
              className={`h-2 rounded-full transition-all ${
                i === currentIndex ? 'bg-[#0A4B6B] w-8' : 'bg-gray-300 w-2 hover:bg-gray-400'
              }`} 
            />
          ))}
        </div>
        <button onClick={nextSlide} className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-[#0A4B6B] hover:bg-gray-50 transition-colors">
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
    </div>
  )
}

// Enhanced Construction Progress
function ProgressSection() {
  const [selectedPhase, setSelectedPhase] = useState<string | null>(null)
  
  const overallProgress = useMemo(() => {
    return Math.round(constructionPhases.reduce((acc, phase) => acc + phase.progress, 0) / constructionPhases.length)
  }, [])

  return (
    <div>
      {/* Overall Progress Card */}
      <div className="bg-gradient-to-r from-[#0A4B6B] to-[#2C7A7B] rounded-3xl p-8 mb-8 text-white text-center">
        <h3 className="text-lg text-white/60 mb-2">Overall Construction Progress</h3>
        <div className="flex items-center justify-center gap-4 mb-4">
          <span className="font-heading text-6xl italic">{overallProgress}%</span>
          <span className="text-white/60">Complete</span>
        </div>
        <div className="max-w-md mx-auto h-3 bg-white/20 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${overallProgress}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            className="h-full bg-[#F2C07D] rounded-full"
          />
        </div>
        <p className="mt-4 text-white/80 text-sm">
          Expected completion: <span className="text-[#F2C07D] font-semibold">December 2028</span>
        </p>
      </div>

      {/* Phase Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {constructionPhases.map((phase, index) => (
          <motion.div
            key={phase.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            onClick={() => setSelectedPhase(selectedPhase === phase.id ? null : phase.id)}
            className={`bg-white rounded-2xl p-6 shadow-lg cursor-pointer transition-all hover:shadow-xl ${
              selectedPhase === phase.id ? 'ring-2 ring-[#F2C07D]' : ''
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  phase.status === 'completed' ? 'bg-green-100' :
                  phase.status === 'in-progress' ? 'bg-[#F2C07D]/20' :
                  'bg-gray-100'
                }`}>
                  <phase.icon className={`w-6 h-6 ${
                    phase.status === 'completed' ? 'text-green-600' :
                    phase.status === 'in-progress' ? 'text-[#0A4B6B]' :
                    'text-gray-400'
                  }`} />
                </div>
                <div>
                  <h4 className="font-heading text-lg text-[#0A4B6B] italic">{phase.name}</h4>
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                    phase.status === 'completed' ? 'bg-green-100 text-green-700' :
                    phase.status === 'in-progress' ? 'bg-[#F2C07D]/20 text-[#B8860B]' :
                    'bg-gray-100 text-gray-600'
                  }`}>
                    {phase.status === 'completed' ? '✓ Completed' : phase.status === 'in-progress' ? 'In Progress' : 'Upcoming'}
                  </span>
                </div>
              </div>
            </div>
            
            <p className="text-[#0A4B6B]/60 text-sm mb-4">{phase.description}</p>
            
            <div className="relative h-2 bg-gray-100 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${phase.progress}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.2 }}
                className={`absolute inset-y-0 left-0 rounded-full ${
                  phase.status === 'completed' ? 'bg-green-500' :
                  phase.status === 'in-progress' ? 'bg-[#0A4B6B]' :
                  'bg-gray-300'
                }`}
              />
            </div>
            <p className="text-right text-sm text-[#0A4B6B]/70 mt-2">{phase.progress}% Complete</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

// Interactive Floor Plan with 3D Room Configurator
function InteractiveFloorPlan() {
  const [selectedUnit, setSelectedUnit] = useState(0)
  const [hoveredRoom, setHoveredRoom] = useState<string | null>(null)
  const [selectedRoom, setSelectedRoom] = useState<typeof floorPlanRooms[0] | null>(null)
  const [selectedTheme, setSelectedTheme] = useState(roomThemes[0])
  const [showFurniture, setShowFurniture] = useState(true)
  const [activeTab, setActiveTab] = useState<'floorplan' | 'configurator'>('floorplan')

  const getRoomColor = (type: string) => {
    const colors: Record<string, string> = {
      living: `rgba(242, 192, 125, 0.5)`,
      bedroom: `rgba(44, 122, 123, 0.5)`,
      kitchen: `rgba(255, 193, 7, 0.5)`,
      bathroom: `rgba(10, 75, 107, 0.5)`
    }
    return colors[type] || 'rgba(200, 200, 200, 0.4)'
  }

  const getFurnitureIcon = (type: string) => {
    switch (type) {
      case 'living': return <Sofa className="w-3 h-3" />
      case 'bedroom': return <Bed className="w-3 h-3" />
      case 'kitchen': return <ChefHat className="w-3 h-3" />
      case 'bathroom': return <BathIcon className="w-3 h-3" />
      default: return null
    }
  }

  return (
    <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
      {/* Unit Selector */}
      <div className="flex border-b border-gray-100">
        {unitTypes.map((unit, i) => (
          <button
            key={unit.type}
            onClick={() => { setSelectedUnit(i); setSelectedRoom(null) }}
            className={`flex-1 py-4 px-6 text-center transition-all ${
              selectedUnit === i 
                ? 'bg-[#0A4B6B] text-white' 
                : 'bg-gray-50 text-[#0A4B6B] hover:bg-gray-100'
            }`}
          >
            <span className="font-heading text-lg italic">{unit.type}</span>
            <div className="flex justify-center gap-2 mt-1">
              <span className="text-xs opacity-80">{unit.size}</span>
              <span className="text-xs opacity-80">•</span>
              <span className="text-xs opacity-80">{unit.price}</span>
            </div>
          </button>
        ))}
      </div>

      {/* Tab Switcher */}
      <div className="flex border-b border-gray-100">
        <button
          onClick={() => setActiveTab('floorplan')}
          className={`flex-1 py-3 text-sm font-medium transition-all flex items-center justify-center gap-2 ${
            activeTab === 'floorplan' ? 'bg-[#F2C07D]/20 text-[#0A4B6B]' : 'text-gray-500 hover:bg-gray-50'
          }`}
        >
          <Compass className="w-4 h-4" />
          Floor Plan
        </button>
        <button
          onClick={() => setActiveTab('configurator')}
          className={`flex-1 py-3 text-sm font-medium transition-all flex items-center justify-center gap-2 ${
            activeTab === 'configurator' ? 'bg-[#F2C07D]/20 text-[#0A4B6B]' : 'text-gray-500 hover:bg-gray-50'
          }`}
        >
          <Palette className="w-4 h-4" />
          Room Configurator
        </button>
      </div>

      <div className="grid lg:grid-cols-3">
        {/* SVG Floor Plan or Configurator */}
        <div className="lg:col-span-2 p-6 bg-gray-50">
          {activeTab === 'floorplan' ? (
            <div className="aspect-[4/3] relative bg-white rounded-2xl border-2 border-gray-200 overflow-hidden">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <defs>
                  <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                    <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#e5e7eb" strokeWidth="0.2"/>
                  </pattern>
                  <filter id="shadow">
                    <feDropShadow dx="0" dy="1" stdDeviation="1" floodOpacity="0.15"/>
                  </filter>
                </defs>
                <rect width="100" height="100" fill="url(#grid)" />
                
                {floorPlanRooms.map((room) => (
                  <g key={room.id}>
                    <rect
                      x={room.x}
                      y={room.y}
                      width={room.width}
                      height={room.height}
                      fill={getRoomColor(room.type)}
                      stroke={hoveredRoom === room.id || selectedRoom?.id === room.id ? '#F2C07D' : '#0A4B6B'}
                      strokeWidth={hoveredRoom === room.id || selectedRoom?.id === room.id ? 0.8 : 0.4}
                      className="cursor-pointer transition-all"
                      filter="url(#shadow)"
                      onMouseEnter={() => setHoveredRoom(room.id)}
                      onMouseLeave={() => setHoveredRoom(null)}
                      onClick={() => setSelectedRoom(room)}
                    />
                    <text
                      x={room.x + room.width / 2}
                      y={room.y + room.height / 2 - 2}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      className="text-[3px] fill-[#0A4B6B] font-medium pointer-events-none"
                    >
                      {room.name}
                    </text>
                    <text
                      x={room.x + room.width / 2}
                      y={room.y + room.height / 2 + 2}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      className="text-[2px] fill-[#0A4B6B]/60 pointer-events-none"
                    >
                      {room.area}
                    </text>
                    {showFurniture && (
                      <g transform={`translate(${room.x + room.width / 2 - 1.5}, ${room.y + room.height / 2 + 6})`}>
                        <foreignObject width="3" height="3">
                          <div className="w-3 h-3 flex items-center justify-center text-[#0A4B6B]/40">
                            {getFurnitureIcon(room.type)}
                          </div>
                        </foreignObject>
                      </g>
                    )}
                  </g>
                ))}
              </svg>

              {/* Compass */}
              <div className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center">
                <Compass className="w-5 h-5 text-[#0A4B6B]" />
              </div>

              {/* Furniture Toggle */}
              <button
                onClick={() => setShowFurniture(!showFurniture)}
                className={`absolute bottom-4 right-4 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                  showFurniture ? 'bg-[#0A4B6B] text-white' : 'bg-gray-200 text-gray-600'
                }`}
              >
                <Sofa className="w-3 h-3 inline mr-1" />
                Furniture
              </button>
            </div>
          ) : (
            // Room Configurator Preview
            <div className="aspect-[4/3] relative rounded-2xl overflow-hidden" style={{ backgroundColor: selectedTheme.primary }}>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div 
                    className="w-24 h-32 rounded-lg mx-auto mb-4 flex items-center justify-center"
                    style={{ backgroundColor: selectedTheme.secondary }}
                  >
                    {selectedRoom ? getFurnitureIcon(selectedRoom.type) : <Sofa className="w-8 h-8 text-white/50" />}
                  </div>
                  <p className="text-sm" style={{ color: selectedTheme.secondary }}>
                    {selectedRoom ? selectedRoom.name : 'Select a room to customize'}
                  </p>
                </div>
              </div>
              
              {/* Theme Selector */}
              <div className="absolute bottom-4 left-4 right-4 flex justify-center gap-2">
                {roomThemes.map((theme) => (
                  <button
                    key={theme.id}
                    onClick={() => setSelectedTheme(theme)}
                    className={`w-8 h-8 rounded-full border-2 transition-all ${
                      selectedTheme.id === theme.id ? 'border-[#0A4B6B] scale-110' : 'border-white/50 hover:scale-105'
                    }`}
                    style={{ backgroundColor: theme.primary }}
                    title={theme.name}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Legend */}
          <div className="flex flex-wrap gap-4 mt-4 justify-center">
            {[
              { type: 'living', label: 'Living' },
              { type: 'bedroom', label: 'Bedroom' },
              { type: 'kitchen', label: 'Kitchen' },
              { type: 'bathroom', label: 'Bathroom' }
            ].map((item) => (
              <div key={item.type} className="flex items-center gap-2">
                <div className="w-4 h-4 rounded" style={{ backgroundColor: getRoomColor(item.type) }} />
                <span className="text-xs text-[#0A4B6B]/70">{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Room Details */}
        <div className="p-6 bg-gray-50 border-l border-gray-100">
          {selectedRoom ? (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <h4 className="font-heading text-xl text-[#0A4B6B] italic mb-2">{selectedRoom.name}</h4>
              <p className="text-[#F2C07D] font-semibold mb-3">{selectedRoom.area}</p>
              <div className="space-y-2">
                <h5 className="text-xs font-semibold text-[#0A4B6B] uppercase tracking-wider">Features</h5>
                {selectedRoom.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-[#0A4B6B]/70">
                    <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                    {feature}
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-4 border-t border-gray-200">
                <p className="text-xs text-[#0A4B6B]/60 mb-1">Starting from</p>
                <p className="font-heading text-2xl text-[#0A4B6B] italic">{unitTypes[selectedUnit].price}</p>
                <Button className="btn-gold w-full mt-4">
                  <Calendar className="w-4 h-4 mr-2" />
                  Schedule Visit
                </Button>
              </div>
            </motion.div>
          ) : (
            <div className="text-center py-8">
              <div className="w-12 h-12 mx-auto bg-[#0A4B6B]/10 rounded-full flex items-center justify-center mb-3">
                <Info className="w-6 h-6 text-[#0A4B6B]/50" />
              </div>
              <p className="text-sm text-[#0A4B6B]/60">Click on any room to see details and customize</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// Site Visit Scheduler
function SiteVisitScheduler() {
  const [step, setStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    name: '', phone: '', email: '', visitDate: '', timeSlot: '', visitorCount: 2, unitPreference: ''
  })

  const dates = useMemo(() => {
    const result = []
    const today = new Date()
    for (let i = 1; i <= 14; i++) {
      const date = new Date(today)
      date.setDate(today.getDate() + i)
      if (date.getDay() !== 0) result.push(date)
    }
    return result
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      const response = await fetch('/api/site-visit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })
      const data = await response.json()
      if (data.success) {
        setIsSuccess(true)
      } else {
        setError(data.error || 'Something went wrong')
      }
    } catch {
      setError('Failed to submit. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  if (isSuccess) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-3xl p-8 text-center shadow-xl">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', delay: 0.2 }}
          className="w-20 h-20 mx-auto bg-green-100 rounded-full flex items-center justify-center mb-6"
        >
          <CalendarCheck className="w-10 h-10 text-green-600" />
        </motion.div>
        <h3 className="font-heading text-2xl text-[#0A4B6B] italic mb-2">Visit Scheduled!</h3>
        <p className="text-[#0A4B6B]/70 mb-6">Your site visit has been confirmed. We&apos;ll send you a reminder.</p>
        <div className="bg-gradient-to-br from-[#0A4B6B] to-[#2C7A7B] rounded-xl p-6 text-white">
          <p className="font-heading text-xl italic">
            {new Date(formData.visitDate).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}
          </p>
          <p className="text-[#F2C07D] text-lg mt-1">{timeSlots.find(t => t.value === formData.timeSlot)?.label}</p>
          <div className="mt-4 pt-4 border-t border-white/20 text-sm text-white/80">
            <p>Shree Tisai Grand Site Office</p>
            <p>Kalyan East, Thane District</p>
          </div>
        </div>
        <Button variant="outline" className="mt-6" onClick={() => { setIsSuccess(false); setStep(1); setFormData({ name: '', phone: '', email: '', visitDate: '', timeSlot: '', visitorCount: 2, unitPreference: '' }) }}>
          Book Another Visit
        </Button>
      </motion.div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-xl overflow-hidden">
      <div className="bg-gradient-to-r from-[#0A4B6B] to-[#2C7A7B] p-6 text-center">
        <h3 className="font-heading text-xl text-white italic">Schedule Your Visit</h3>
        <div className="flex justify-center gap-2 mt-3">
          {[1, 2].map((s) => (
            <div key={s} className={`w-8 h-1 rounded-full transition-all ${step >= s ? 'bg-[#F2C07D]' : 'bg-white/30'}`} />
          ))}
        </div>
      </div>

      <div className="p-6 space-y-4">
        {step === 1 && (
          <>
            <h4 className="font-heading text-lg text-[#0A4B6B] italic text-center">Select Date & Time</h4>
            <div className="grid grid-cols-4 gap-2 max-h-40 overflow-y-auto">
              {dates.map((date) => (
                <button
                  key={date.toISOString()}
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, visitDate: date.toISOString().split('T')[0] }))}
                  className={`p-2 rounded-xl text-center transition-all ${
                    formData.visitDate === date.toISOString().split('T')[0] 
                      ? 'bg-[#0A4B6B] text-white shadow-lg' 
                      : 'bg-gray-50 text-[#0A4B6B] hover:bg-gray-100'
                  }`}
                >
                  <div className="text-[10px] uppercase opacity-70">{date.toLocaleDateString('en-IN', { weekday: 'short' })}</div>
                  <div className="font-semibold text-lg">{date.getDate()}</div>
                  <div className="text-[10px] opacity-70">{date.toLocaleDateString('en-IN', { month: 'short' })}</div>
                </button>
              ))}
            </div>
            {formData.visitDate && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="grid grid-cols-4 gap-2">
                {timeSlots.map((slot) => (
                  <button
                    key={slot.value}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, timeSlot: slot.value }))}
                    className={`py-2 rounded-xl text-xs font-semibold transition-all ${
                      formData.timeSlot === slot.value 
                        ? 'bg-[#F2C07D] text-[#0A4B6B] shadow-lg' 
                        : 'bg-gray-50 text-[#0A4B6B] hover:bg-gray-100'
                    }`}
                  >
                    {slot.label}
                  </button>
                ))}
              </motion.div>
            )}
            <Button type="button" disabled={!formData.visitDate || !formData.timeSlot} onClick={() => setStep(2)} className="btn-gold w-full py-6">
              Continue <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </>
        )}

        {step === 2 && (
          <>
            <h4 className="font-heading text-lg text-[#0A4B6B] italic text-center">Your Details</h4>
            <Input placeholder="Full Name *" value={formData.name} onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))} required className="rounded-xl h-12" />
            <div className="flex gap-2">
              <span className="flex items-center px-4 bg-gray-100 rounded-xl text-sm text-gray-600 h-12">+91</span>
              <Input placeholder="Phone Number *" value={formData.phone} onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))} required maxLength={10} className="flex-1 rounded-xl h-12" />
            </div>
            <Input type="email" placeholder="Email (optional)" value={formData.email} onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))} className="rounded-xl h-12" />
            
            <div>
              <p className="text-xs text-[#0A4B6B]/60 mb-2">Unit Preference (optional)</p>
              <div className="flex gap-2">
                {['1 BHK', '2 BHK', '3 BHK'].map((unit) => (
                  <button
                    key={unit}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, unitPreference: unit }))}
                    className={`flex-1 py-2 rounded-xl text-xs font-semibold transition-all ${
                      formData.unitPreference === unit 
                        ? 'bg-[#0A4B6B] text-white' 
                        : 'bg-gray-50 text-[#0A4B6B] hover:bg-gray-100'
                    }`}
                  >
                    {unit}
                  </button>
                ))}
              </div>
            </div>
            
            {error && <div className="p-3 bg-red-50 rounded-xl text-red-600 text-sm flex items-center gap-2"><AlertCircle className="w-4 h-4" />{error}</div>}
            
            <div className="flex gap-3">
              <Button type="button" variant="outline" onClick={() => setStep(1)} className="flex-1 h-12">Back</Button>
              <Button type="submit" disabled={isLoading} className="flex-1 btn-gold h-12">
                {isLoading ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" />Booking...</> : 'Confirm Visit'}
              </Button>
            </div>
          </>
        )}
      </div>
    </form>
  )
}

// EMI Calculator with Enhanced Features
function EMICalculator() {
  const [propertyValue, setPropertyValue] = useState(75)
  const [downPayment, setDownPayment] = useState(20)
  const [tenure, setTenure] = useState(20)
  const [interestRate, setInterestRate] = useState(8.5)
  const [showAmortization, setShowAmortization] = useState(false)

  const principal = propertyValue * 100000 * (1 - downPayment / 100)
  const monthlyRate = interestRate / 12 / 100
  const numPayments = tenure * 12
  const emi = principal * monthlyRate * Math.pow(1 + monthlyRate, numPayments) / (Math.pow(1 + monthlyRate, numPayments) - 1)
  const totalPayment = emi * numPayments
  const totalInterest = totalPayment - principal
  const principalPercent = Math.round((principal / totalPayment) * 100)

  return (
    <div className="bg-white rounded-3xl p-6 shadow-xl">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-heading text-xl text-[#0A4B6B] italic">EMI Calculator</h3>
        <button onClick={() => setShowAmortization(!showAmortization)} className="text-xs text-[#0A4B6B]/60 hover:text-[#0A4B6B] flex items-center gap-1">
          <Info className="w-3 h-3" />
          {showAmortization ? 'Hide' : 'Show'} Breakdown
        </button>
      </div>
      
      <div className="mb-4">
        <div className="flex justify-between text-sm mb-1">
          <span className="text-[#0A4B6B]/70">Property Value</span>
          <span className="font-semibold text-[#0A4B6B]">{formatCurrency(propertyValue * 100000)}</span>
        </div>
        <input type="range" min="40" max="150" value={propertyValue} onChange={(e) => setPropertyValue(Number(e.target.value))} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#0A4B6B]" />
      </div>

      <div className="mb-4">
        <div className="flex justify-between text-sm mb-1">
          <span className="text-[#0A4B6B]/70">Down Payment</span>
          <span className="font-semibold text-[#0A4B6B]">{downPayment}% ({formatCurrency(propertyValue * 100000 * downPayment / 100)})</span>
        </div>
        <div className="flex gap-1">{[10, 15, 20, 25, 30].map((pct) => (<button key={pct} onClick={() => setDownPayment(pct)} className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all ${downPayment === pct ? 'bg-[#0A4B6B] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>{pct}%</button>))}</div>
      </div>

      <div className="mb-4">
        <div className="flex justify-between text-sm mb-1">
          <span className="text-[#0A4B6B]/70">Tenure</span>
          <span className="font-semibold text-[#0A4B6B]">{tenure} years</span>
        </div>
        <div className="flex gap-1">{[10, 15, 20, 25, 30].map((yr) => (<button key={yr} onClick={() => setTenure(yr)} className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all ${tenure === yr ? 'bg-[#0A4B6B] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>{yr}yrs</button>))}</div>
      </div>

      <div className="mb-6">
        <div className="flex justify-between text-sm mb-1">
          <span className="text-[#0A4B6B]/70">Interest Rate</span>
          <span className="font-semibold text-[#0A4B6B]">{interestRate}% p.a.</span>
        </div>
        <div className="flex gap-1">{[7.5, 8.0, 8.5, 9.0, 9.5].map((rate) => (<button key={rate} onClick={() => setInterestRate(rate)} className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all ${interestRate === rate ? 'bg-[#0A4B6B] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>{rate}%</button>))}</div>
      </div>

      <div className="bg-gradient-to-br from-[#0A4B6B] to-[#2C7A7B] rounded-2xl p-5 text-center text-white">
        <p className="text-white/60 text-xs mb-1">Monthly EMI</p>
        <p className="font-heading text-4xl italic mb-3">{formatCurrency(emi)}</p>
        
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-white/60 text-xs">Principal</p>
            <p className="font-semibold">{formatCurrency(principal)}</p>
          </div>
          <div>
            <p className="text-white/60 text-xs">Total Interest</p>
            <p className="font-semibold">{formatCurrency(totalInterest)}</p>
          </div>
        </div>
      </div>

      {showAmortization && (
        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mt-4">
          <div className="bg-gray-50 rounded-xl p-4">
            <p className="text-xs font-semibold text-[#0A4B6B] uppercase tracking-wider mb-3">Payment Breakdown</p>
            <div className="space-y-2">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-[#0A4B6B]/70">Principal ({principalPercent}%)</span>
                  <span className="text-[#0A4B6B]">{formatCurrency(principal)}</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-[#0A4B6B] rounded-full" style={{ width: `${principalPercent}%` }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-[#0A4B6B]/70">Interest ({100 - principalPercent}%)</span>
                  <span className="text-[#0A4B6B]">{formatCurrency(totalInterest)}</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-[#F2C07D] rounded-full" style={{ width: `${100 - principalPercent}%` }} />
                </div>
              </div>
            </div>
            <p className="text-xs text-[#0A4B6B]/60 mt-3 text-center">Total Payment: {formatCurrency(totalPayment)}</p>
          </div>
        </motion.div>
      )}
    </div>
  )
}

// Exit Intent Popup
function ExitIntentPopup() {
  const [isVisible, setIsVisible] = useState(false)
  const [hasShown, setHasShown] = useState(false)
  const [email, setEmail] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  useEffect(() => {
    if (hasShown) return

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !hasShown) {
        setIsVisible(true)
        setHasShown(true)
      }
    }

    // Also show after 30 seconds of engagement
    const timeout = setTimeout(() => {
      if (!hasShown) {
        setIsVisible(true)
        setHasShown(true)
      }
    }, 30000)

    document.addEventListener('mouseleave', handleMouseLeave)
    return () => {
      document.removeEventListener('mouseleave', handleMouseLeave)
      clearTimeout(timeout)
    }
  }, [hasShown])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate submission
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    setIsSubmitted(true)
    setIsSubmitting(false)
  }

  const handleCta = () => {
    setIsVisible(false)
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  if (!isVisible) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[200] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
        onClick={() => setIsVisible(false)}
      >
        <motion.div
          initial={{ scale: 0.9, y: 20, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.9, y: 20, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white rounded-3xl p-8 max-w-md w-full text-center shadow-2xl relative overflow-hidden"
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-0 right-0 w-40 h-40 bg-[#0A4B6B] rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#F2C07D] rounded-full translate-y-1/2 -translate-x-1/2" />
          </div>

          <div className="relative">
            {!isSubmitted ? (
              <>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', delay: 0.1 }}
                  className="w-16 h-16 mx-auto bg-gradient-to-br from-[#F2C07D] to-[#E5A94E] rounded-full flex items-center justify-center mb-4"
                >
                  <Gift className="w-8 h-8 text-white" />
                </motion.div>
                <h3 className="font-heading text-2xl text-[#0A4B6B] italic mb-2">Wait! Don&apos;t Miss Out</h3>
                <p className="text-[#0A4B6B]/70 mb-6">
                  Get exclusive early-bird pricing, priority unit selection, and a special inaugural discount!
                </p>

                <form onSubmit={handleSubmit} className="space-y-3 mb-4">
                  <Input
                    type="email"
                    placeholder="Enter your email for exclusive offer"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="rounded-xl h-12 text-center"
                  />
                  <Button type="submit" disabled={isSubmitting} className="btn-gold w-full h-12">
                    {isSubmitting ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" />Processing...</> : 'Get My Exclusive Offer'}
                  </Button>
                </form>

                <div className="flex flex-col gap-2">
                  <Button variant="outline" onClick={handleCta} className="w-full">
                    <Calendar className="w-4 h-4 mr-2" />Schedule Site Visit Instead
                  </Button>
                  <button onClick={() => setIsVisible(false)} className="text-[#0A4B6B]/40 text-xs hover:text-[#0A4B6B]/60">
                    No thanks, I&apos;ll pay full price later
                  </button>
                </div>
              </>
            ) : (
              <>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring' }}
                  className="w-16 h-16 mx-auto bg-green-100 rounded-full flex items-center justify-center mb-4"
                >
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </motion.div>
                <h3 className="font-heading text-2xl text-[#0A4B6B] italic mb-2">You&apos;re on the List!</h3>
                <p className="text-[#0A4B6B]/70 mb-6">
                  We&apos;ll send your exclusive offer to <span className="font-semibold">{email}</span> within 24 hours.
                </p>
                <Button onClick={() => setIsVisible(false)} className="btn-gold">
                  Continue Exploring
                </Button>
              </>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

// Newsletter Form
function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setIsSubmitting(true)
    try {
      await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      })
      setIsSuccess(true)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSuccess) {
    return <p className="text-[#F2C07D] text-sm flex items-center gap-2"><CheckCircle className="w-4 h-4" /> Thank you for subscribing!</p>
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <Input
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        className="flex-1 bg-white/10 border-white/20 text-white placeholder:text-white/50 rounded-xl"
      />
      <Button type="submit" disabled={isSubmitting} className="bg-[#F2C07D] text-[#0A4B6B] hover:bg-[#E5A94E] rounded-xl">
        {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
      </Button>
    </form>
  )
}

// Amenities Showcase
function AmenitiesShowcase() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
      {amenities.map((amenity, index) => (
        <motion.div
          key={amenity.name}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.05 }}
          className="bg-white rounded-2xl p-4 text-center shadow-lg hover:shadow-xl transition-all group"
        >
          <div className="w-12 h-12 mx-auto bg-gradient-to-br from-[#0A4B6B] to-[#2C7A7B] rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
            <amenity.icon className="w-6 h-6 text-white" />
          </div>
          <h4 className="font-semibold text-[#0A4B6B] text-sm mb-1">{amenity.name}</h4>
          <p className="text-[#F2C07D] text-xs">{amenity.floor}</p>
        </motion.div>
      ))}
    </div>
  )
}

// Developer Story Section
function DeveloperStory() {
  return (
    <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
      <div className="grid lg:grid-cols-2">
        {/* Left - Story */}
        <div className="p-8 lg:p-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-[#F2C07D] text-sm tracking-[0.2em] uppercase font-semibold">Our Legacy</span>
            <h3 className="font-heading text-3xl text-[#0A4B6B] mt-2 mb-4 italic">{developerInfo.name}</h3>
            <p className="text-[#0A4B6B]/70 text-sm leading-relaxed mb-6">{developerInfo.description}</p>
            
            {/* Achievements Grid */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              {developerInfo.achievements.map((achievement, index) => (
                <motion.div
                  key={achievement.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gradient-to-br from-[#0A4B6B]/5 to-[#F2C07D]/10 rounded-xl p-4 text-center"
                >
                  <achievement.icon className="w-6 h-6 text-[#F2C07D] mx-auto mb-2" />
                  <p className="font-heading text-2xl text-[#0A4B6B] italic">{achievement.value}</p>
                  <p className="text-[#0A4B6B]/60 text-xs">{achievement.label}</p>
                </motion.div>
              ))}
            </div>
            
            {/* Certifications */}
            <div className="flex flex-wrap gap-2">
              {developerInfo.certifications.map((cert) => (
                <span key={cert} className="px-3 py-1 bg-[#0A4B6B]/10 rounded-full text-xs text-[#0A4B6B] font-medium">
                  {cert}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
        
        {/* Right - Image/Visual */}
        <div className="relative bg-gradient-to-br from-[#0A4B6B] to-[#2C7A7B] p-8 lg:p-12 flex flex-col justify-center items-center text-white">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#F2C07D] rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#F2C07D] rounded-full translate-y-1/2 -translate-x-1/2" />
          </div>
          
          <div className="relative text-center">
            <div className="w-20 h-20 mx-auto bg-[#F2C07D] rounded-2xl flex items-center justify-center mb-6">
              <Building2 className="w-10 h-10 text-[#0A4B6B]" />
            </div>
            <h4 className="font-heading text-2xl italic mb-2">Trusted by 2000+ Families</h4>
            <p className="text-white/70 text-sm mb-6">Every home we build is a promise kept</p>
            
            <div className="flex justify-center gap-4">
              <div className="text-center">
                <p className="text-3xl font-heading italic text-[#F2C07D]">98%</p>
                <p className="text-white/60 text-xs">On-Time Delivery</p>
              </div>
              <div className="w-px bg-white/20" />
              <div className="text-center">
                <p className="text-3xl font-heading italic text-[#F2C07D]">4.8★</p>
                <p className="text-white/60 text-xs">Customer Rating</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// RERA Compliance Section
function RERASection() {
  const [copied, setCopied] = useState(false)
  
  const copyReraNumber = () => {
    navigator.clipboard.writeText(reraInfo.projectRera)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  
  return (
    <div className="bg-gradient-to-r from-[#0A4B6B] to-[#2C7A7B] rounded-3xl p-8 text-white shadow-xl overflow-hidden relative">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-40 h-40 bg-[#F2C07D] rounded-full translate-x-1/2 -translate-y-1/2" />
      </div>
      
      <div className="relative grid lg:grid-cols-2 gap-8">
        {/* Left - RERA Info */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-[#F2C07D] rounded-xl flex items-center justify-center">
              <Shield className="w-6 h-6 text-[#0A4B6B]" />
            </div>
            <div>
              <h3 className="font-heading text-xl italic">RERA Registered Project</h3>
              <p className="text-white/60 text-sm">Your investment is legally protected</p>
            </div>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between bg-white/10 rounded-xl px-4 py-3">
              <span className="text-white/70 text-sm">Project RERA ID</span>
              <div className="flex items-center gap-2">
                <span className="font-mono font-semibold text-[#F2C07D]">{reraInfo.projectRera}</span>
                <button onClick={copyReraNumber} className="p-1 hover:bg-white/10 rounded transition-colors">
                  {copied ? <CheckCircle className="w-4 h-4 text-green-400" /> : <QrCode className="w-4 h-4" />}
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white/10 rounded-xl px-4 py-3">
                <p className="text-white/60 text-xs">Promoter</p>
                <p className="text-sm font-medium">{reraInfo.promoter}</p>
              </div>
              <div className="bg-white/10 rounded-xl px-4 py-3">
                <p className="text-white/60 text-xs">Valid Till</p>
                <p className="text-sm font-medium">{reraInfo.validTill}</p>
              </div>
              <div className="bg-white/10 rounded-xl px-4 py-3">
                <p className="text-white/60 text-xs">Total Units</p>
                <p className="text-sm font-medium">{reraInfo.totalUnits}</p>
              </div>
              <div className="bg-white/10 rounded-xl px-4 py-3">
                <p className="text-white/60 text-xs">Project Area</p>
                <p className="text-sm font-medium">{reraInfo.totalArea}</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Right - Verification */}
        <div className="flex flex-col justify-center items-center bg-white/5 rounded-2xl p-6">
          <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mb-4">
            <CheckCircle className="w-8 h-8 text-green-400" />
          </div>
          <h4 className="font-heading text-lg italic mb-2">Verified Project</h4>
          <p className="text-white/60 text-sm text-center mb-4">This project is registered with MahaRERA and complies with all regulatory requirements</p>
          <a
            href={reraInfo.verificationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-[#0A4B6B] px-6 py-2 rounded-full text-sm font-semibold hover:bg-gray-100 transition-colors"
          >
            <Globe className="w-4 h-4" /> Verify on MahaRERA
          </a>
        </div>
      </div>
    </div>
  )
}

// Investment Benefits Section
function InvestmentBenefitsSection() {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {investmentBenefits.map((benefit, index) => (
        <motion.div
          key={benefit.title}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 }}
          className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all group relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#F2C07D]/20 to-transparent rounded-bl-full" />
          
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-[#0A4B6B] to-[#2C7A7B] rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <benefit.icon className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <h4 className="font-heading text-lg text-[#0A4B6B] italic">{benefit.title}</h4>
                <span className="text-[#F2C07D] font-semibold text-sm">{benefit.highlight}</span>
              </div>
              <p className="text-[#0A4B6B]/60 text-sm">{benefit.description}</p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

// Payment Schedule Timeline
function PaymentScheduleTimeline() {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-xl">
      <h3 className="font-heading text-xl text-[#0A4B6B] italic mb-6 flex items-center gap-2">
        <Calendar className="w-5 h-5 text-[#F2C07D]" />
        Construction-Linked Payment Plan
      </h3>
      
      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#F2C07D] via-[#0A4B6B] to-[#0A4B6B]/30" />
        
        <div className="space-y-4">
          {paymentSchedule.map((item, index) => (
            <motion.div
              key={item.phase}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex items-start gap-4 pl-2"
            >
              {/* Timeline Dot */}
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 z-10 ${
                item.status === 'due' ? 'bg-[#F2C07D]' :
                item.status === 'upcoming' ? 'bg-[#0A4B6B]/20' : 'bg-gray-200'
              }`}>
                {item.status === 'due' ? (
                  <CheckCircle className="w-4 h-4 text-[#0A4B6B]" />
                ) : (
                  <span className="text-xs font-semibold text-[#0A4B6B]/60">{item.percentage}%</span>
                )}
              </div>
              
              {/* Content */}
              <div className={`flex-1 p-4 rounded-xl ${
                item.status === 'due' ? 'bg-[#F2C07D]/10 border border-[#F2C07D]/30' : 'bg-gray-50'
              }`}>
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-semibold text-[#0A4B6B]">{item.phase}</h4>
                  <span className="text-[#F2C07D] font-semibold">{item.amount}</span>
                </div>
                <p className="text-[#0A4B6B]/60 text-sm">{item.description}</p>
                
                {/* Progress Bar */}
                <div className="mt-3 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all ${
                      item.status === 'due' ? 'bg-[#F2C07D]' : 'bg-[#0A4B6B]/30'
                    }`}
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      <div className="mt-6 p-4 bg-[#0A4B6B]/5 rounded-xl">
        <p className="text-[#0A4B6B]/70 text-sm text-center">
          <Shield className="w-4 h-4 inline mr-1" />
          All payments are construction-linked and protected under RERA
        </p>
      </div>
    </div>
  )
}

// Floor Availability Grid
function FloorAvailabilityGrid() {
  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      available: 'bg-green-500',
      limited: 'bg-[#F2C07D]',
      sold: 'bg-red-400',
      premium: 'bg-purple-500',
      amenities: 'bg-[#0A4B6B]',
      parking: 'bg-gray-400',
      lobby: 'bg-gray-500'
    }
    return colors[status] || 'bg-gray-300'
  }
  
  const getStatusLabel = (status: string) => {
    const labels: Record<string, string> = {
      available: 'Available',
      limited: 'Limited',
      sold: 'Sold Out',
      premium: 'Premium',
      amenities: 'Amenities',
      parking: 'Parking',
      lobby: 'Lobby'
    }
    return labels[status] || status
  }
  
  return (
    <div className="bg-white rounded-3xl p-6 shadow-xl">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-heading text-xl text-[#0A4B6B] italic flex items-center gap-2">
          <Building2 className="w-5 h-5 text-[#F2C07D]" />
          Floor-wise Availability
        </h3>
        <div className="flex gap-3 text-xs">
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-green-500" /> Available</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-[#F2C07D]" /> Limited</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-red-400" /> Sold</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-purple-500" /> Premium</span>
        </div>
      </div>
      
      <div className="grid grid-cols-4 md:grid-cols-7 gap-2">
        {floorAvailability.map((floor, index) => (
          <motion.div
            key={floor.floor}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.02 }}
            className={`relative aspect-square rounded-lg flex flex-col items-center justify-center cursor-pointer hover:scale-105 transition-transform ${
              floor.status === 'amenities' || floor.status === 'parking' || floor.status === 'lobby'
                ? 'bg-gray-100'
                : 'bg-white border border-gray-200 hover:border-[#F2C07D] hover:shadow-md'
            }`}
          >
            <span className={`absolute top-1 right-1 w-2 h-2 rounded-full ${getStatusColor(floor.status)}`} />
            <span className="text-xs font-semibold text-[#0A4B6B]">{floor.floor}</span>
            {floor.available !== undefined && (
              <span className="text-[10px] text-[#0A4B6B]/60">{floor.available}/{floor.total}</span>
            )}
          </motion.div>
        ))}
      </div>
      
      <div className="mt-4 text-center">
        <p className="text-[#0A4B6B]/60 text-xs">
          <Info className="w-3 h-3 inline mr-1" />
          Hover over a floor to see availability. Premium floors have panoramic city views.
        </p>
      </div>
    </div>
  )
}

// Video Showcase Section
function VideoShowcase() {
  const [isPlaying, setIsPlaying] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  
  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }
  
  return (
    <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
      <div className="relative aspect-video bg-gray-900">
        <video
          ref={videoRef}
          src="/project-video.mp4"
          poster="/worm-eye-view.jpg"
          className="w-full h-full object-cover"
          loop
          playsInline
          onEnded={() => setIsPlaying(false)}
        />
        
        {/* Play Button Overlay */}
        {!isPlaying && (
          <div 
            className="absolute inset-0 flex items-center justify-center bg-black/40 cursor-pointer"
            onClick={togglePlay}
          >
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="w-20 h-20 bg-[#F2C07D] rounded-full flex items-center justify-center shadow-2xl"
            >
              <Play className="w-8 h-8 text-[#0A4B6B] ml-1" />
            </motion.div>
          </div>
        )}
        
        {/* Controls */}
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
          <div className="flex gap-2">
            <button
              onClick={togglePlay}
              className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
            >
              {isPlaying ? <VolumeX className="w-5 h-5" /> : <Play className="w-5 h-5" />}
            </button>
          </div>
          <span className="bg-[#F2C07D] text-[#0A4B6B] px-3 py-1 rounded-full text-xs font-semibold">
            Project Walkthrough
          </span>
        </div>
      </div>
      
      <div className="p-6 text-center">
        <h3 className="font-heading text-xl text-[#0A4B6B] italic mb-2">Experience the Vision</h3>
        <p className="text-[#0A4B6B]/60 text-sm">Watch our project walkthrough to see what makes Shree Tisai Grand special</p>
      </div>
    </div>
  )
}

// Download Brochure Section
function DownloadBrochure() {
  const [isDownloading, setIsDownloading] = useState(false)
  
  const handleDownload = async () => {
    setIsDownloading(true)
    // Simulate download delay
    await new Promise(resolve => setTimeout(resolve, 1500))
    // In production, this would trigger actual PDF download
    alert('Brochure download will be available soon!')
    setIsDownloading(false)
  }
  
  return (
    <div className="bg-gradient-to-r from-[#0A4B6B] to-[#2C7A7B] rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#F2C07D] rounded-full" />
        <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-[#F2C07D] rounded-full" />
      </div>
      
      <div className="relative flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-[#F2C07D] rounded-2xl flex items-center justify-center">
            <Download className="w-8 h-8 text-[#0A4B6B]" />
          </div>
          <div>
            <h3 className="font-heading text-xl italic">Download Project Brochure</h3>
            <p className="text-white/70 text-sm">Complete details, floor plans, and pricing</p>
          </div>
        </div>
        
        <Button
          onClick={handleDownload}
          disabled={isDownloading}
          className="bg-[#F2C07D] text-[#0A4B6B] hover:bg-[#E5A94E] px-8 py-6 rounded-xl font-semibold"
        >
          {isDownloading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Preparing...
            </>
          ) : (
            <>
              <Download className="w-4 h-4 mr-2" /> Download PDF
            </>
          )}
        </Button>
      </div>
      
      <div className="relative mt-6 pt-6 border-t border-white/20">
        <div className="flex flex-wrap gap-6 justify-center text-sm text-white/70">
          <span className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[#F2C07D]" /> Floor Plans</span>
          <span className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[#F2C07D]" /> Amenities List</span>
          <span className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[#F2C07D]" /> Location Map</span>
          <span className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[#F2C07D]" /> Price Sheet</span>
        </div>
      </div>
    </div>
  )
}

// ============================================
// MAIN PAGE
// ============================================
export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  // Gallery state
  const [activeCategory, setActiveCategory] = useState('all')
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)

  const filteredImages = activeCategory === 'all' ? galleryImages : galleryImages.filter(img => img.category === activeCategory)

  useEffect(() => {
    videoRef.current?.play().catch(() => {})
    
    // Register service worker for PWA
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {})
    }
  }, [])

  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] })
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '50%'])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  const fadeInUp = { hidden: { opacity: 0, y: 60 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } } }
  const staggerContainer = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.15 } } }

  return (
    <div ref={containerRef} className="min-h-screen flex flex-col bg-[#FDF8F3]">
      <Navbar />
      <WhatsAppButton />
      <AIChatAssistant />
      <ExitIntentPopup />

      {/* HERO */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <motion.div className="absolute inset-0" style={{ y: heroY, opacity: heroOpacity }}>
          <video ref={videoRef} autoPlay loop muted playsInline poster="/gallery-1.jpg" className="w-full h-full object-cover">
            <source src="/hero-video.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A4B6B]/80 via-[#0A4B6B]/60 to-[#0A4B6B]/90" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30" />
        </motion.div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto pt-20">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="liquid-glass rounded-full px-3 py-1.5 inline-flex items-center gap-2 mb-6">
            <span className="bg-[#F2C07D] text-[#0A4B6B] rounded-full px-3 py-1 text-xs font-bold">NEW</span>
            <span className="text-sm text-white/90 font-body">26 Storeys | Kalyan East | Possession 2028</span>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-heading italic text-white mb-4">
            Live Elevated
          </motion.h1>

          <motion.h2 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }} className="text-2xl sm:text-3xl font-heading italic text-[#F2C07D] mb-6">
            The Rare Living Narrative
          </motion.h2>

          <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 }} className="text-white/80 text-lg max-w-2xl mx-auto mb-10 font-body">
            Where architectural brilliance meets &ldquo;Real Privilege.&rdquo; A sanctuary crafted for those who seek the extraordinary.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3 }} className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })} className="btn-gold px-8 py-6 text-sm">
              <Calendar className="w-4 h-4 mr-2" />Book Site Visit
            </Button>
            <Button onClick={() => document.querySelector('#virtualtour')?.scrollIntoView({ behavior: 'smooth' })} variant="outline" className="bg-white/10 text-white border-white/30 hover:bg-white hover:text-[#0A4B6B] px-8 py-6 text-sm rounded-full">
              <Eye className="w-4 h-4 mr-2" />Virtual Tour
            </Button>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5 }} className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto">
            {[{ value: '26', label: 'Storeys' }, { value: '25+', label: 'Amenities' }, { value: '2028', label: 'Possession' }].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl font-heading italic text-[#F2C07D]">{stat.value}</div>
                <div className="text-white/60 text-sm">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }} className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40">
          <ChevronDown className="w-6 h-6" />
        </motion.div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section-padding bg-[#FDF8F3]">
        <div className="max-w-7xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="text-center mb-16">
            <motion.span variants={fadeInUp} className="text-[#0A4B6B]/60 text-sm tracking-[0.3em] uppercase">Live Elevated</motion.span>
            <motion.h2 variants={fadeInUp} className="font-heading text-4xl md:text-5xl text-[#0A4B6B] mt-4 italic">Three Pillars of Rare Living</motion.h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[{ icon: HomeIcon, title: 'Comfort', desc: 'Vastu-compliant design optimizing light and air. Har ghar mein sukoon, har kona mein roshni.' },
              { icon: MapPin, title: 'Connectivity', desc: 'Station 5 minute, hospital 1 minute. Time is the ultimate luxury.' },
              { icon: Users, title: 'Community', desc: 'Parivar ki suraksha with high-end retail at your doorstep.' }
            ].map((pillar, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.15 }} className="bg-white rounded-2xl p-8 shadow-lg text-center hover:shadow-xl transition-all group">
                <div className="w-14 h-14 mx-auto bg-gradient-to-br from-[#0A4B6B] to-[#2C7A7B] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <pillar.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-heading text-2xl text-[#0A4B6B] italic mb-2">{pillar.title}</h3>
                <p className="text-[#0A4B6B]/70 text-sm">{pillar.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* DEVELOPER STORY */}
      <section id="developer" className="section-padding bg-[#FDF8F3]">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="text-center mb-12">
            <motion.span variants={fadeInUp} className="text-[#0A4B6B]/60 text-sm tracking-[0.3em] uppercase">Trusted Legacy</motion.span>
            <motion.h2 variants={fadeInUp} className="font-heading text-4xl md:text-5xl text-[#0A4B6B] mt-4 italic">Meet the Developer</motion.h2>
          </motion.div>
          <DeveloperStory />
        </div>
      </section>

      {/* RERA COMPLIANCE */}
      <section id="rera" className="section-padding bg-[#FDF8F3]">
        <div className="max-w-5xl mx-auto">
          <RERASection />
        </div>
      </section>

      {/* AMENITIES */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="text-center mb-12">
            <motion.span variants={fadeInUp} className="text-[#0A4B6B]/60 text-sm tracking-[0.3em] uppercase">World-Class</motion.span>
            <motion.h2 variants={fadeInUp} className="font-heading text-4xl md:text-5xl text-[#0A4B6B] mt-4 italic">25+ Exotic Amenities</motion.h2>
          </motion.div>
          <AmenitiesShowcase />
        </div>
      </section>

      {/* INVESTMENT BENEFITS */}
      <section id="investment" className="section-padding bg-gradient-to-b from-white to-[#FDF8F3]">
        <div className="max-w-7xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="text-center mb-12">
            <motion.span variants={fadeInUp} className="text-[#0A4B6B]/60 text-sm tracking-[0.3em] uppercase">Smart Investment</motion.span>
            <motion.h2 variants={fadeInUp} className="font-heading text-4xl md:text-5xl text-[#0A4B6B] mt-4 italic">Why Invest in Shree Tisai Grand?</motion.h2>
            <motion.p variants={fadeInUp} className="text-[#0A4B6B]/70 max-w-xl mx-auto mt-4">
              More than just a home - an investment in your family&apos;s future with guaranteed returns and unmatched lifestyle
            </motion.p>
          </motion.div>
          <InvestmentBenefitsSection />
        </div>
      </section>

      {/* BUILDING EXPLORER */}
      <section id="building" className="section-padding bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="text-center mb-12">
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 bg-[#0A4B6B]/10 rounded-full px-4 py-2 mb-4">
              <Building2 className="w-4 h-4 text-[#0A4B6B]" />
              <span className="text-[#0A4B6B] text-sm font-medium">Interactive Visualization</span>
            </motion.div>
            <motion.h2 variants={fadeInUp} className="font-heading text-4xl md:text-5xl text-[#0A4B6B] mt-4 italic">Explore Your Future Home</motion.h2>
            <motion.p variants={fadeInUp} className="text-[#0A4B6B]/70 max-w-xl mx-auto mt-4">
              Navigate through 26 floors of premium living. Click on any floor to explore, or discover the rooftop amenities.
            </motion.p>
          </motion.div>
          
          <BuildingExplorer />
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="section-padding bg-[#FDF8F3]">
        <div className="max-w-7xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="text-center mb-12">
            <motion.h2 variants={fadeInUp} className="font-heading text-4xl md:text-5xl text-[#0A4B6B] italic">Visual Journey</motion.h2>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {galleryCategories.map((cat) => (
              <button key={cat.id} onClick={() => setActiveCategory(cat.id)} className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${activeCategory === cat.id ? 'bg-[#0A4B6B] text-white' : 'bg-white text-[#0A4B6B] hover:bg-gray-100 shadow'}`}>
                {cat.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                onClick={() => { setLightboxIndex(index); setLightboxOpen(true) }}
                className={`relative overflow-hidden rounded-2xl cursor-pointer group ${index === 0 ? 'col-span-2 row-span-2' : ''}`}
              >
                <img src={image.src} alt={image.alt} className="w-full h-full object-cover aspect-square transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-[#0A4B6B]/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="text-center text-white">
                    <ZoomIn className="w-8 h-8 mx-auto mb-2" />
                    <p className="font-semibold">{image.title}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* VIRTUAL TOUR */}
      <section id="virtualtour" className="section-padding bg-gradient-to-b from-white to-[#FDF8F3]">
        <div className="max-w-5xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="text-center mb-12">
            <motion.span variants={fadeInUp} className="text-[#0A4B6B]/60 text-sm tracking-[0.3em] uppercase">Immersive Experience</motion.span>
            <motion.h2 variants={fadeInUp} className="font-heading text-4xl md:text-5xl text-[#0A4B6B] mt-4 italic">360° Virtual Tour</motion.h2>
            <motion.p variants={fadeInUp} className="text-[#0A4B6B]/70 max-w-xl mx-auto mt-4">Drag to explore. Experience our premium amenities and living spaces from anywhere.</motion.p>
          </motion.div>
          <VirtualTour />
        </div>
      </section>

      {/* FLOOR PLANS */}
      <section id="floorplans" className="section-padding bg-[#FDF8F3]">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="text-center mb-12">
            <motion.span variants={fadeInUp} className="text-[#0A4B6B]/60 text-sm tracking-[0.3em] uppercase">Smart Living</motion.span>
            <motion.h2 variants={fadeInUp} className="font-heading text-4xl md:text-5xl text-[#0A4B6B] mt-4 italic">Interactive Floor Plans</motion.h2>
            <motion.p variants={fadeInUp} className="text-[#0A4B6B]/70 mt-4">Click on rooms to explore features. Customize your dream home with our room configurator.</motion.p>
          </motion.div>
          <InteractiveFloorPlan />
        </div>
      </section>

      {/* VR DESIGN STUDIO */}
      <section id="design-studio" className="section-padding bg-gradient-to-b from-[#FDF8F3] to-white">
        <div className="max-w-7xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="text-center mb-12">
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 bg-[#F2C07D]/20 rounded-full px-4 py-2 mb-4">
              <Sparkles className="w-4 h-4 text-[#0A4B6B]" />
              <span className="text-[#0A4B6B] text-sm font-medium">Revolutionary Technology</span>
            </motion.div>
            <motion.h2 variants={fadeInUp} className="font-heading text-4xl md:text-5xl text-[#0A4B6B] mt-4 italic">VR Design Studio</motion.h2>
            <motion.p variants={fadeInUp} className="text-[#0A4B6B]/70 max-w-xl mx-auto mt-4">
              Experience your future home in stunning 3D. Customize materials, furniture, and layouts with our AI-powered design tool.
            </motion.p>
          </motion.div>
          
          {/* VR Design Studio with AI Image Generation */}
          <VRDesignStudio />
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="text-center mb-12">
            <motion.span variants={fadeInUp} className="text-[#0A4B6B]/60 text-sm tracking-[0.3em] uppercase">Happy Families</motion.span>
            <motion.h2 variants={fadeInUp} className="font-heading text-4xl md:text-5xl text-[#0A4B6B] mt-4 italic">What Our Residents Say</motion.h2>
          </motion.div>
          <TestimonialsSection />
        </div>
      </section>

      {/* CONSTRUCTION PROGRESS */}
      <section id="progress" className="section-padding bg-gradient-to-b from-[#FDF8F3] to-white">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="text-center mb-12">
            <motion.span variants={fadeInUp} className="text-[#0A4B6B]/60 text-sm tracking-[0.3em] uppercase">Construction Updates</motion.span>
            <motion.h2 variants={fadeInUp} className="font-heading text-4xl md:text-5xl text-[#0A4B6B] mt-4 italic">Building Progress</motion.h2>
            <motion.p variants={fadeInUp} className="text-[#0A4B6B]/70 mt-4">Track our progress towards your new home</motion.p>
          </motion.div>
          <ProgressSection />
        </div>
      </section>

      {/* LOCATION */}
      <section id="location" className="section-padding bg-[#0A4B6B]">
        <div className="max-w-7xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="text-center mb-12">
            <motion.span variants={fadeInUp} className="text-[#F2C07D] text-sm tracking-[0.3em] uppercase">Strategic Location</motion.span>
            <motion.h2 variants={fadeInUp} className="font-heading text-4xl md:text-5xl text-white mt-4 italic">The 1-to-5 Minute Ecosystem</motion.h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* 1 Min */}
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-[#F2C07D] text-[#0A4B6B] px-3 py-1 rounded-full text-xs font-bold">1 MINUTE</div>
                <h3 className="font-heading text-xl text-white italic">Inner Circle</h3>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {nearbyPlaces.slice(0, 3).map((place) => (
                  <div key={place.id} className="flex items-center gap-2 p-2 bg-white/5 rounded-xl hover:bg-white/10 transition-colors">
                    <place.icon className="w-4 h-4 text-[#F2C07D]" />
                    <div>
                      <p className="text-white text-sm">{place.name}</p>
                      <p className="text-white/50 text-xs">{place.time} • {place.distance}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* 5 Min */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-[#F2C07D] text-[#0A4B6B] px-3 py-1 rounded-full text-xs font-bold">5 MINUTES</div>
                <h3 className="font-heading text-xl text-white italic">Lifestyle Hub</h3>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {nearbyPlaces.slice(3, 6).map((place) => (
                  <div key={place.id} className="flex items-center gap-2 p-2 bg-white/5 rounded-xl hover:bg-white/10 transition-colors">
                    <place.icon className="w-4 h-4 text-[#F2C07D]" />
                    <div>
                      <p className="text-white text-sm">{place.name}</p>
                      <p className="text-white/50 text-xs">{place.time} • {place.distance}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="text-center mt-8">
            <a href="https://maps.google.com/?q=Kalyan+East+Thane" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-white text-[#0A4B6B] px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors">
              <Navigation className="w-4 h-4" />Get Directions
            </a>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section-padding bg-gradient-to-b from-[#FDF8F3] to-[#0A4B6B]/5">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="text-center mb-12">
            <motion.span variants={fadeInUp} className="text-[#0A4B6B]/60 text-sm tracking-[0.3em] uppercase">Get in Touch</motion.span>
            <motion.h2 variants={fadeInUp} className="font-heading text-4xl md:text-5xl text-[#0A4B6B] mt-4 italic">Book Your Site Visit</motion.h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8">
            <SiteVisitScheduler />
            <EMICalculator />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#0A4B6B] py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <div className="grid lg:grid-cols-4 gap-10 mb-10">
            <div className="lg:col-span-2">
              <div className="mb-4">
                <span className="text-[#F2C07D] text-xs tracking-[0.3em] uppercase">SHREE</span>
                <h3 className="font-heading text-2xl text-white italic">Tisai Grand</h3>
              </div>
              <p className="text-white/60 text-sm mb-4">26 storeys of elevated living with 25+ exotic amenities. Your dream home awaits in Kalyan East.</p>
              <NewsletterForm />
            </div>
            <div>
              <h4 className="text-[#F2C07D] text-xs tracking-[0.2em] uppercase mb-4">Quick Links</h4>
              <nav className="space-y-2">
                {['About', 'Virtual Tour', 'Floor Plans', 'Progress', 'Contact'].map((link) => (
                  <a key={link} href={`#${link.toLowerCase().replace(' ', '')}`} className="block text-white/60 hover:text-white text-sm transition-colors">{link}</a>
                ))}
              </nav>
            </div>
            <div>
              <h4 className="text-[#F2C07D] text-xs tracking-[0.2em] uppercase mb-4">Contact</h4>
              <div className="space-y-2 text-white/60 text-sm">
                <a href="tel:+919876543210" className="flex items-center gap-2 hover:text-white"><Phone className="w-4 h-4" />+91 98765 43210</a>
                <a href="mailto:info@shreetisai.com" className="flex items-center gap-2 hover:text-white"><Mail className="w-4 h-4" />info@shreetisai.com</a>
                <p className="flex items-center gap-2"><MapPin className="w-4 h-4" />Kalyan East, Thane</p>
              </div>
              <div className="flex gap-3 mt-4">
                <a href="#" className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors">
                  <Globe className="w-4 h-4" />
                </a>
                <a href="#" className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors">
                  <Headphones className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-white/50 text-xs">
              <span className="text-[#F2C07D]">MahaRERA:</span> P51700054347 | <span className="text-[#F2C07D]">Possession:</span> December 2028
            </div>
            <p className="text-white/30 text-xs">© 2024 Shree Tisai Grand. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[150] bg-black/95 flex items-center justify-center p-4"
            onClick={() => setLightboxOpen(false)}
          >
            <button onClick={() => setLightboxOpen(false)} className="absolute top-4 right-4 text-white/60 hover:text-white p-2">
              <X className="w-8 h-8" />
            </button>
            
            <button 
              onClick={(e) => { e.stopPropagation(); setLightboxIndex((prev) => (prev - 1 + filteredImages.length) % filteredImages.length) }}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white p-2"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>
            
            <motion.img
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              src={filteredImages[lightboxIndex]?.src}
              alt={filteredImages[lightboxIndex]?.alt}
              className="max-w-full max-h-[80vh] object-contain"
              onClick={(e) => e.stopPropagation()}
            />
            
            <button 
              onClick={(e) => { e.stopPropagation(); setLightboxIndex((prev) => (prev + 1) % filteredImages.length) }}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white p-2"
            >
              <ChevronRight className="w-8 h-8" />
            </button>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/60 text-sm">
              {filteredImages[lightboxIndex]?.title}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

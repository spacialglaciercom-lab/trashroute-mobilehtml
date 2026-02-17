'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import {
  Route,
  Navigation,
  MapPin,
  Satellite,
  Star,
  WifiOff,
  Moon,
  Sun,
  Upload,
  Download,
  ArrowRight,
  CheckCircle2,
  Mail,
  Globe,
  Truck,
  Clock,
  Fuel,
  ChevronRight,
} from 'lucide-react'
import Image from 'next/image'

// Feature data
const features = [
  {
    icon: Route,
    title: 'Route Planning',
    description: 'Import and export GPX files. Plan and optimize your collection routes with intuitive tools.',
    highlight: 'GPX Import/Export',
  },
  {
    icon: Navigation,
    title: 'Turn-by-Turn Navigation',
    description: 'Real-time voice guidance keeps drivers on track. No more missed stops or wrong turns.',
    highlight: 'Voice Guidance',
  },
  {
    icon: MapPin,
    title: 'Street-Level Imagery',
    description: 'Preview destinations with Mapillary integration. Know exactly where to stop before you arrive.',
    highlight: 'Mapillary Powered',
  },
  {
    icon: Satellite,
    title: 'Aerial Imagery',
    description: 'Quebec government orthophoto layer provides detailed aerial views for better route planning.',
    highlight: 'Orthophoto Layer',
  },
  {
    icon: Star,
    title: 'Smart Markers',
    description: 'Save favorites, create custom markers, and search addresses. Organize your routes efficiently.',
    highlight: 'Favorites & Search',
  },
  {
    icon: WifiOff,
    title: 'Offline Support',
    description: 'Download maps for offline use. Navigate even in areas without cellular connectivity.',
    highlight: 'Download Maps',
  },
  {
    icon: Moon,
    title: 'Dark Mode',
    description: 'Switch between standard and dark map styles. Easy on the eyes during early morning routes.',
    highlight: 'Map Styles',
  },
]

// Problem points
const problems = [
  {
    icon: Clock,
    title: 'Time Wasted',
    description: 'Inefficient routes mean longer days and missed pickups.',
  },
  {
    icon: Fuel,
    title: 'Fuel Costs',
    description: 'Backtracking and wrong turns burn extra fuel.',
  },
  {
    icon: Truck,
    title: 'Driver Confusion',
    description: 'Unclear directions lead to stress and delays.',
  },
]

// Steps for how it works
const steps = [
  {
    number: '01',
    title: 'Plan Your Route',
    description: 'Import GPX files or create routes directly in the app. Add stops, set priorities, and optimize your path.',
    icon: Upload,
  },
  {
    number: '02',
    title: 'Navigate with Confidence',
    description: 'Follow turn-by-turn directions with voice guidance. Preview stops with street-level imagery.',
    icon: Navigation,
  },
  {
    number: '03',
    title: 'Track Completion',
    description: 'Mark stops as completed, add notes, and keep your route organized from start to finish.',
    icon: CheckCircle2,
  },
]

// FAQ data
const faqs = [
  {
    question: 'Is RouteMaster Pro free to use?',
    answer: 'During the beta period, RouteMaster Pro is completely free to use. We\'re gathering feedback to make the app better before our official launch.',
  },
  {
    question: 'How do I join the beta?',
    answer: 'Click the "Join the Beta" button and you\'ll be directed to TestFlight where you can install RouteMaster Pro on your iOS device. You\'ll need iOS 15.0 or later.',
  },
  {
    question: 'Can I use RouteMaster Pro offline?',
    answer: 'Yes! RouteMaster Pro supports offline map downloads. Download your route area before heading out, and you can navigate without cellular connectivity.',
  },
  {
    question: 'Does RouteMaster Pro work outside Quebec?',
    answer: 'RouteMaster Pro works anywhere, but the Quebec government orthophoto layer is specifically available for Quebec regions. Other areas use standard map imagery.',
  },
  {
    question: 'How do I import GPX files?',
    answer: 'You can import GPX files directly from your device or cloud storage. Open the route planning screen and tap the import button to select your file.',
  },
]

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="relative w-8 h-8 rounded-lg overflow-hidden">
                <Image
                  src="/trashroute-icon.png"
                  alt="RouteMaster Pro"
                  fill
                  className="object-cover"
                />
              </div>
              <span className="font-semibold text-lg">RouteMaster Pro</span>
            </div>
            <div className="hidden sm:flex items-center gap-6">
              <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Features
              </a>
              <a href="#how-it-works" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                How It Works
              </a>
              <a href="#faq" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                FAQ
              </a>
            </div>
            <Button asChild>
              <a href="https://testflight.apple.com/join/RcQrgjPn" target="_blank" rel="noopener noreferrer">
                Join Beta
              </a>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 sm:pt-40 sm:pb-32 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400 text-sm font-medium">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  Beta Now Open
                </div>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
                  Smart Navigation for{' '}
                  <span className="text-emerald-600 dark:text-emerald-500">Smarter Routes</span>
                </h1>
                <p className="text-lg sm:text-xl text-muted-foreground max-w-xl">
                  Route planning and turn-by-turn navigation designed specifically for trash collection routes. 
                  Save time, fuel, and stress on every route.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white" asChild>
                  <a href="https://testflight.apple.com/join/RcQrgjPn" target="_blank" rel="noopener noreferrer">
                    Join the Beta
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <a href="#features">
                    See Features
                  </a>
                </Button>
              </div>
              <p className="text-sm text-muted-foreground">
                Free during beta • iOS 15+ required
              </p>
            </div>
            <div className="relative lg:pl-8">
              {/* Abstract visual element */}
              <div className="relative aspect-square max-w-md mx-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-100 to-teal-100 dark:from-emerald-950/50 dark:to-teal-950/50 rounded-3xl transform rotate-3"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/30 dark:to-teal-900/30 rounded-3xl transform -rotate-3 shadow-2xl"></div>
                <div className="relative z-10 p-8">
                  {/* Route visualization */}
                  <svg viewBox="0 0 200 200" className="w-full h-full">
                    <defs>
                      <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#10b981" />
                        <stop offset="100%" stopColor="#14b8a6" />
                      </linearGradient>
                    </defs>
                    {/* Route path */}
                    <path
                      d="M 30 170 Q 50 150 70 120 T 100 80 T 150 50 T 180 30"
                      fill="none"
                      stroke="url(#routeGradient)"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeDasharray="8 4"
                      className="animate-pulse"
                    />
                    {/* Start marker */}
                    <circle cx="30" cy="170" r="8" fill="#10b981" />
                    <circle cx="30" cy="170" r="12" fill="none" stroke="#10b981" strokeWidth="2" opacity="0.5" />
                    
                    {/* Stop markers */}
                    <circle cx="70" cy="120" r="6" fill="#14b8a6" />
                    <circle cx="100" cy="80" r="6" fill="#14b8a6" />
                    <circle cx="150" cy="50" r="6" fill="#14b8a6" />
                    
                    {/* End marker */}
                    <circle cx="180" cy="30" r="8" fill="#f59e0b" />
                    <path d="M 176 30 L 180 26 L 184 30 L 180 34 Z" fill="white" />
                    
                    {/* Navigation arrow */}
                    <g transform="translate(85, 95)">
                      <circle r="15" fill="white" stroke="#10b981" strokeWidth="2" />
                      <path d="M 0 -8 L 0 8 M -6 0 L 0 -8 L 6 0" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </g>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold">Route Planning Shouldn&apos;t Be Hard</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Traditional route planning for trash collection comes with real challenges that cost time and money.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {problems.map((problem, index) => (
              <div key={index} className="text-center space-y-4">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400">
                  <problem.icon className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-semibold">{problem.title}</h3>
                <p className="text-muted-foreground">{problem.description}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <p className="text-lg font-medium text-emerald-600 dark:text-emerald-500">
              RouteMaster Pro was built to solve these problems.
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold">Everything You Need</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Powerful features designed specifically for waste collection professionals.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-border/50 hover:border-emerald-200 dark:hover:border-emerald-800">
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400 group-hover:bg-emerald-100 dark:group-hover:bg-emerald-900/50 transition-colors">
                      <feature.icon className="h-6 w-6" />
                    </div>
                    <span className="text-xs font-medium text-muted-foreground bg-muted px-2 py-1 rounded-full">
                      {feature.highlight}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 bg-muted/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold">Simple as 1-2-3</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Get started quickly and navigate your routes with ease.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-emerald-200 to-transparent dark:from-emerald-800 z-0" style={{ transform: 'translateX(-50%)' }} />
                )}
                <div className="relative z-10 bg-background rounded-2xl p-8 shadow-sm border border-border/50 hover:shadow-md transition-shadow">
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <span className="text-4xl font-bold text-emerald-600/20 dark:text-emerald-500/20">
                        {step.number}
                      </span>
                      <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                        <step.icon className="h-6 w-6" />
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold">{step.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 sm:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-600 to-teal-600 p-8 sm:p-12 lg:p-16">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
            
            <div className="relative z-10 text-center space-y-8">
              <div className="space-y-4">
                <h2 className="text-3xl sm:text-4xl font-bold text-white">
                  Ready to Optimize Your Routes?
                </h2>
                <p className="text-lg text-emerald-100 max-w-xl mx-auto">
                  Join our beta program and start navigating smarter today. 
                  Free during beta, no commitment required.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button size="lg" className="bg-white text-emerald-700 hover:bg-emerald-50 shadow-lg" asChild>
                  <a href="https://testflight.apple.com/join/RcQrgjPn" target="_blank" rel="noopener noreferrer">
                    <svg className="mr-2 h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.71 19.5C17.88 20.74 17 21.95 15.66 21.97C14.32 22 13.89 21.18 12.37 21.18C10.84 21.18 10.37 21.95 9.09997 22C7.78997 22.05 6.79997 20.68 5.95997 19.47C4.24997 17 2.93997 12.45 4.69997 9.39C5.56997 7.87 7.12997 6.91 8.81997 6.88C10.1 6.86 11.32 7.75 12.11 7.75C12.89 7.75 14.37 6.68 15.92 6.84C16.57 6.87 18.39 7.1 19.56 8.82C19.47 8.88 17.39 10.1 17.41 12.63C17.44 15.65 20.06 16.66 20.09 16.67C20.06 16.74 19.67 18.11 18.71 19.5ZM13 3.5C13.73 2.67 14.94 2.04 15.94 2C16.07 3.17 15.6 4.35 14.9 5.19C14.21 6.04 13.07 6.7 11.95 6.61C11.8 5.46 12.36 4.26 13 3.5Z"/>
                    </svg>
                    Download on TestFlight
                  </a>
                </Button>
                <span className="text-emerald-200 text-sm">or scan with your iPhone</span>
              </div>
              
              <div className="flex flex-wrap items-center justify-center gap-6 pt-4 text-sm text-emerald-100">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4" />
                  Free during beta
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4" />
                  iOS 15+ required
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4" />
                  No credit card needed
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 bg-muted/30">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold">Frequently Asked Questions</h2>
            <p className="text-lg text-muted-foreground">
              Everything you need to know about RouteMaster Pro.
            </p>
          </div>
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="bg-background px-6 rounded-lg border border-border/50">
                <AccordionTrigger className="text-left font-medium hover:text-emerald-600 dark:hover:text-emerald-500">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="relative w-8 h-8 rounded-lg overflow-hidden">
                  <Image
                    src="/trashroute-icon.png"
                    alt="RouteMaster Pro"
                    fill
                    className="object-cover"
                  />
                </div>
                <span className="font-semibold">RouteMaster Pro</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Smart navigation for smarter routes. Built for waste collection professionals in Quebec and beyond.
              </p>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-semibold">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#features" className="hover:text-foreground transition-colors">Features</a></li>
                <li><a href="#how-it-works" className="hover:text-foreground transition-colors">How It Works</a></li>
                <li><a href="#faq" className="hover:text-foreground transition-colors">FAQ</a></li>
              </ul>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-semibold">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">About</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Terms of Service</a></li>
              </ul>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-semibold">Contact</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <a href="mailto:droneservicesqc@proton.me" className="flex items-center gap-2 hover:text-foreground transition-colors">
                  <Mail className="h-4 w-4" />
                  droneservicesqc@proton.me
                </a>
                <a href="https://testflight.apple.com/join/RcQrgjPn" className="flex items-center gap-2 hover:text-foreground transition-colors">
                  <Globe className="h-4 w-4" />
                  TestFlight
                </a>
              </div>
            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} RouteMaster Pro. All rights reserved.
            </p>
            <p className="text-sm text-muted-foreground">
              Made with care for waste management professionals.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

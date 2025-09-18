import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { CheckCircle, Users, TrendingUp, Heart, Shield, Clock, ArrowRight, Star, Phone, Mail, MapPin } from 'lucide-react'
import { motion } from 'framer-motion'

import dexafitDenverLogo from './assets/dexafit_denver_logo.png'
import blueskyLogo from './assets/bluesky_nursing_logo.png'
import './App.css'

function App() {
  const [selectedTier, setSelectedTier] = useState(null)

  const handleContact = () => {
    window.location.href = 'mailto:chris.holcombe@dexafit.com?subject=Corporate Wellness Pilot Program Inquiry'
  }

  const benefits = [
    {
      icon: TrendingUp,
      title: "Increase Productivity",
      description: "Healthier employees are 13% more productive",
      color: "text-blue-500"
    },
    {
      icon: Heart,
      title: "Reduce Healthcare Costs",
      description: "Save up to $3.27 for every $1 invested in wellness",
      color: "text-red-500"
    },
    {
      icon: Users,
      title: "Boost Retention & Satisfaction",
      description: "87% of employees consider wellness programs when choosing jobs",
      color: "text-green-500"
    },
    {
      icon: Shield,
      title: "Build Stronger Teams",
      description: "Shared wellness goals create stronger workplace bonds",
      color: "text-purple-500"
    }
  ]

  const advantages = [
    {
      icon: CheckCircle,
      title: "Medical-Grade Testing",
      description: "DEXA scans, metabolic testing, and comprehensive biomarker analysis",
      color: "text-green-500"
    },
    {
      icon: Users,
      title: "Expert Professionals",
      description: "Dietitians and wellness specialists",
      color: "text-green-500"
    },
    {
      icon: TrendingUp,
      title: "Measurable Outcomes",
      description: "Data-driven results with detailed progress tracking",
      color: "text-green-500"
    },
    {
      icon: Star,
      title: "Pilot-Only Pricing",
      description: "20-35% savings with limited spots (max 30 employees)",
      color: "text-green-500"
    }
  ]

  const tiers = [
    {
      id: 1,
      title: "Tier 1 – Metabolic Optimization",
      subtitle: "Essential diagnostics + nutrition plan",
      price: "$460",
      originalPrice: "$600",
      savings: "Save 23%",
      popular: false,
      features: [
        "DEXA Body Composition Scan",
        "Resting Metabolic Rate Test",
        "Personalized Nutrition Plan",
        "Initial Health Assessment",
        "Progress Tracking Dashboard"
      ]
    },
    {
      id: 2,
      title: "Tier 2 – Executive Wellness",
      subtitle: "Adds blood panels + live monthly education sessions",
      price: "$660",
      originalPrice: "$1025",
      savings: "Save 35%",
      popular: true,
      features: [
        "Everything in Tier 1",
        "Comprehensive Blood Panel",
        "Live Monthly Education Sessions",
        "Quarterly Progress Reviews",
        "Executive Health Report",
        "Priority Support Access"
      ]
    },
    {
      id: 3,
      title: "Tier 3 – Complete Wellness Transformation",
      subtitle: "Full suite including advanced panels + personalized dietitian support",
      price: "$850",
      originalPrice: "$1200",
      savings: "Save 29%",
      popular: false,
      features: [
        "Everything in Tier 2",
        "Advanced Biomarker Panels",
        "1-on-1 Dietitian Consultations",
        "Personalized Nutrition Coaching",
        "Advanced Health Assessments",
        "Priority Scheduling",
        "Comprehensive Progress Reports"
      ]
    }
  ]

  const timeline = [
    {
      month: "Month 1",
      title: "Discovery & Baseline",
      description: "Comprehensive health assessments and baseline measurements",
      icon: Clock
    },
    {
      month: "Month 2", 
      title: "Implementation & Support",
      description: "Personalized plans in action with ongoing coaching support",
      icon: TrendingUp
    },
    {
      month: "Month 3",
      title: "Results & Optimization", 
      description: "Measure progress and optimize strategies for sustained success",
      icon: Star
    }
  ]

  const educationSeries = [
    {
      month: "Month 1",
      title: "Nutrition Fundamentals",
      description: "Master the science of optimal nutrition for peak performance",
      icon: Clock
    },
    {
      month: "Month 2",
      title: "Recovery & Sleep Optimization",
      description: "Unlock the power of quality sleep and recovery protocols",
      icon: Clock
    },
    {
      month: "Month 3",
      title: "Stress Management & Mental Performance",
      description: "Build resilience and enhance cognitive performance",
      icon: Clock
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-blue-50 to-gray-100 py-20">
        <div className="container mx-auto px-6">
          {/* Dual Logo Header */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-8 mb-16"
          >
            <img 
              src={dexafitDenverLogo} 
              alt="DexaFit Denver" 
              className="h-16 md:h-20 object-contain"
            />
            <div className="w-px h-16 bg-gray-300"></div>
            <img 
              src={blueskyLogo} 
              alt="BlueSky Nursing" 
              className="h-16 md:h-20 object-contain"
            />
          </motion.div>

          {/* Hero Content */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Transform Your Team's{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-800">
                Health, Energy & Performance
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8">
              Corporate Wellness Pilot Program — exclusive to Denver companies
            </p>
            <Button 
              onClick={handleContact}
              size="lg" 
              className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-4 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              Reserve Your Pilot Spot
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Why This Pilot is Perfect */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Why This Pilot is Perfect
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              This is more than a wellness perk—it's a strategic advantage. By piloting DexaFit Denver's Corporate Wellness Program in partnership with Blue Skies Nursing, your company can unlock healthier, more energetic employees while cutting future healthcare costs.
            </p>
          </motion.div>

          {/* Benefits Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-6 rounded-xl bg-gray-50 hover:bg-white hover:shadow-lg transition-all duration-300"
              >
                <benefit.icon className={`w-12 h-12 ${benefit.color} mx-auto mb-4`} />
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {benefit.title}
                </h3>
                <p className="text-gray-600">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Pilot Program Advantages */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-gray-50 rounded-2xl p-8 md:p-12"
          >
            <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
              Pilot Program Advantages
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              {advantages.map((advantage, index) => (
                <div key={index} className="flex items-start gap-4">
                  <advantage.icon className={`w-6 h-6 ${advantage.color} mt-1 flex-shrink-0`} />
                  <div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-2">
                      {advantage.title}
                    </h4>
                    <p className="text-gray-600">
                      {advantage.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Program Tiers */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Choose Your Wellness Journey
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Three comprehensive tiers designed to meet your team's unique needs and budget
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {tiers.map((tier, index) => (
              <motion.div
                key={tier.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`relative ${tier.popular ? 'lg:scale-105' : ''}`}
              >
                <Card className={`h-full ${tier.popular ? 'border-blue-500 border-2 shadow-xl' : 'border-gray-200'} hover:shadow-lg transition-all duration-300`}>
                  {tier.popular && (
                    <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-blue-500 text-white px-4 py-1">
                      Most Popular
                    </Badge>
                  )}
                  <CardHeader className="text-center pb-4">
                    <CardTitle className="text-2xl font-bold text-gray-900 mb-2">
                      {tier.title}
                    </CardTitle>
                    <CardDescription className="text-gray-600 mb-4">
                      {tier.subtitle}
                    </CardDescription>
                    <div className="mb-4">
                      <span className="text-4xl font-bold text-gray-900">
                        {tier.price}
                      </span>
                      <span className="text-gray-600 ml-2">/employee</span>
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <span className="text-gray-400 line-through">
                        {tier.originalPrice}
                      </span>
                      <Badge variant="secondary" className="bg-green-100 text-green-800">
                        {tier.savings}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3 mb-6">
                      {tier.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button 
                      className={`w-full ${tier.popular ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-900 hover:bg-gray-800'} text-white`}
                      onClick={() => window.location.href = `mailto:chris.holcombe@dexafit.com?subject=Interest in ${tier.title}&body=I'm interested in learning more about ${tier.title} for our corporate wellness program.`}
                    >
                      Select Tier {tier.id}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3-Month Timeline */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              3-Month Transformation Journey
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A structured approach to sustainable wellness transformation
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {timeline.map((phase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="relative mb-6">
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <phase.icon className="w-8 h-8 text-white" />
                  </div>
                  {index < timeline.length - 1 && (
                    <div className="hidden md:block absolute top-8 left-1/2 w-full h-0.5 bg-gray-300 transform translate-x-8"></div>
                  )}
                </div>
                <h3 className="text-xl font-bold text-blue-600 mb-2">
                  {phase.month}
                </h3>
                <h4 className="text-2xl font-semibold text-gray-900 mb-4">
                  {phase.title}
                </h4>
                <p className="text-gray-600">
                  {phase.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Series */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-gray-50">
        <div className="container mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Live Education Series
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Interactive workshops and expert-led sessions (included in Tiers 2 & 3)
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {educationSeries.map((session, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-4">
                      <Clock className="w-6 h-6 text-blue-600" />
                      <Badge variant="outline" className="text-blue-600 border-blue-600">
                        {session.month}
                      </Badge>
                    </div>
                    <CardTitle className="text-xl font-bold text-gray-900">
                      {session.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">
                      {session.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-blue-900 text-white">
        <div className="container mx-auto px-6 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <blockquote className="text-3xl md:text-4xl font-bold mb-8 italic">
              "Investing in employee wellness isn't just the right thing to do – it's the smart business decision."
            </blockquote>
            <Button 
              onClick={handleContact}
              size="lg" 
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              Schedule a Pilot Consultation
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-8">Contact DexaFit Denver</h2>
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="flex items-start gap-3">
                <MapPin className="w-6 h-6 text-blue-400 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-white mb-1">Address</h4>
                  <p className="text-gray-300">
                    1143 Auraria Pkwy, Suite 204<br />
                    Denver, CO 80204
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-6 h-6 text-blue-400 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-white mb-1">Phone</h4>
                  <a href="tel:+17207304004" className="text-gray-300 hover:text-blue-400 transition-colors">
                    (720) 730-4004
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-6 h-6 text-blue-400 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-white mb-1">Email</h4>
                  <a href="mailto:chris.holcombe@dexafit.com" className="text-gray-300 hover:text-blue-400 transition-colors">
                    chris.holcombe@dexafit.com
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default App

import { motion } from 'motion/react';
import { 
  MapPin, Calendar, Zap, BatteryCharging, Brain, CreditCard,
  Search, CheckCircle, Car, Navigation, Users, Building, 
  Shield, Clock, TrendingUp, Star
} from 'lucide-react';
import { Link } from 'react-router-dom';
import parkingImg from "../../Images/parking.jpg";

const features = [
  {
    icon: MapPin,
    title: 'Real-Time Parking Availability',
    description: 'View live parking slot availability across the city in real-time',
  },
  {
    icon: Calendar,
    title: 'Advance Booking',
    description: 'Book your parking spot ahead of time and guarantee your space',
  },
  {
    icon: Zap,
    title: 'FASTag Auto Entry',
    description: 'Seamless entry and exit with automated FASTag integration',
  },
  {
    icon: BatteryCharging,
    title: 'EV Charging Slots',
    description: 'Dedicated parking with integrated EV charging stations',
  },
  {
    icon: Brain,
    title: 'AI Smart Slot Recommendation',
    description: 'AI-powered suggestions for the best parking spot based on your needs',
  },
  {
    icon: CreditCard,
    title: 'Digital Payments',
    description: 'Secure and convenient cashless payment options',
  },
];

const steps = [
  { icon: Search, title: 'Search Parking', description: 'Find nearby parking spots' },
  { icon: CheckCircle, title: 'Check Availability', description: 'View real-time status' },
  { icon: Calendar, title: 'Book Slot', description: 'Reserve your space' },
  { icon: Zap, title: 'FASTag Entry', description: 'Automated entry' },
  { icon: Navigation, title: 'Navigate & Park', description: 'GPS navigation to slot' },
  { icon: BatteryCharging, title: 'EV Charging', description: 'Charge while parked' },
];

const solutions = [
  {
    title: 'For Drivers',
    icon: Car,
    benefits: ['Find parking instantly', 'Save time & fuel', 'Guaranteed spot', 'Smart navigation'],
  },
  {
    title: 'For Parking Owners',
    icon: Building,
    benefits: ['Maximize revenue', 'Automated management', 'Real-time analytics', 'Dynamic pricing'],
  },
  {
    title: 'For Businesses',
    icon: Users,
    benefits: ['Employee parking', 'Customer convenience', 'Space optimization', 'Visitor management'],
  },
  {
    title: 'For Smart Cities',
    icon: Shield,
    benefits: ['Reduce congestion', 'Lower emissions', 'Data insights', 'Urban planning'],
  },
];

const pricingPlans = [
  {
    name: 'Pay Per Use',
    price: 'Rs. 20',
    period: 'per hour',
    features: ['No commitment', 'Pay as you go', 'All parking locations', 'Digital receipts'],
    popular: false,
  },
  {
    name: 'Monthly Pass',
    price: 'Rs. 2000',
    period: 'per month',
    features: ['Unlimited parking', 'Priority booking', 'EV charging discount', '24/7 support'],
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: 'contact us',
    features: ['Bulk bookings', 'Custom integration', 'Dedicated support', 'Analytics dashboard'],
    popular: false,
  },
];

const stats = [
  { number: '50+', label: 'Cities Covered' },
  { number: '10,000+', label: 'Parking Spots' },
  { number: '500K+', label: 'Active Users' },
  { number: '2M+', label: 'Hours Saved' },
];

const testimonials = [
  {
    name: 'Vivek Singh',
    role: 'Daily Commuter',
    content: 'Parkeze has completely changed how I commute to work. No more circling for parking!',
    rating: 5,
  },
  {
    name: 'Raghav Gupta',
    role: 'EV Owner',
    content: 'The EV charging integration is fantastic. I can charge while I work.',
    rating: 5,
  },
  {
    name: 'Siddharth Mandal',
    role: 'Business Owner',
    content: 'Managing employee parking has never been easier. Highly recommend!',
    rating: 5,
  },
];

export function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Parking Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 opacity-30" 
           style={{
              backgroundImage: parkingImg ? `url(${parkingImg})` : undefined,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}

          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f] via-transparent to-[#0a0a0f]" />
        </div>

        {/* Floating UI Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{ y: [0, -20, 0], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute top-1/4 left-1/4 w-64 h-64 bg-[var(--neon-green)] rounded-full blur-[100px]"
          />
          <motion.div
            animate={{ y: [0, 20, 0], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 5, repeat: Infinity, delay: 1 }}
            className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-[var(--neon-cyan)] rounded-full blur-[100px]"
          />
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Park Smarter. <br />
              <span className="neon-text">Move Faster.</span> <br />
              Powered by AI.
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto">
              Experience the future of parking with real-time availability, AI recommendations, 
              and seamless FASTag integration.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/live-parking">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="neon-glow px-8 py-4 rounded-full text-black font-semibold text-lg"
                >
                  Find Parking
                </motion.button>
              </Link>
              <Link to="/book-slot">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="glass-card glow-border px-8 py-4 rounded-full text-white font-semibold text-lg"
                >
                  Book in Advance
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Overview */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Smart Parking <span className="neon-text">Features</span>
            </h2>
            <p className="text-xl text-gray-400">Everything you need for a seamless parking experience</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="glass-card p-8 hover-tilt hover:glow-border transition-all cursor-pointer"
              >
                <feature.icon className="w-12 h-12 text-[var(--neon-green)] mb-4" />
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 relative bg-gradient-to-b from-transparent to-[rgba(0,255,136,0.05)]">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              How It <span className="neon-text">Works</span>
            </h2>
            <p className="text-xl text-gray-400">Simple steps to stress-free parking</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-8 text-center relative"
              >
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-gradient-to-r from-[var(--neon-green)] to-[var(--neon-cyan)] flex items-center justify-center text-black font-bold text-lg">
                  {index + 1}
                </div>
                <step.icon className="w-12 h-12 text-[var(--neon-cyan)] mb-4 mx-auto mt-4" />
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-gray-400">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Solutions for <span className="neon-text">Everyone</span>
            </h2>
            <p className="text-xl text-gray-400">Tailored parking solutions for every need</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {solutions.map((solution, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-8 hover:glow-border transition-all"
              >
                <solution.icon className="w-12 h-12 text-[var(--neon-blue)] mb-4" />
                <h3 className="text-xl font-semibold mb-4">{solution.title}</h3>
                <ul className="space-y-2">
                  {solution.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-center gap-2 text-gray-400 text-sm">
                      <CheckCircle className="w-4 h-4 text-[var(--neon-green)]" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-24 relative bg-gradient-to-b from-[rgba(0,212,255,0.05)] to-transparent">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Simple <span className="neon-text">Pricing</span>
            </h2>
            <p className="text-xl text-gray-400">Choose the plan that works for you</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`glass-card p-8 relative ${
                  plan.popular ? 'glow-border scale-105' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-[var(--neon-green)] to-[var(--neon-cyan)] rounded-full text-black text-sm font-semibold">
                    Most Popular
                  </div>
                )}
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold neon-text">{plan.price}</span>
                  <span className="text-gray-400 ml-2">/ {plan.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-gray-300">
                      <CheckCircle className="w-5 h-5 text-[var(--neon-green)]" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-full py-3 rounded-full font-semibold ${
                    plan.popular
                      ? 'neon-glow text-black'
                      : 'glass-card glow-border text-white'
                  }`}
                >
                  Get Started
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          <div className="glass-card p-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-4xl md:text-5xl font-bold neon-text mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-400">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 relative bg-gradient-to-b from-transparent to-[rgba(77,138,255,0.05)]">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              What Our <span className="neon-text">Users Say</span>
            </h2>
            <p className="text-xl text-gray-400">Trusted by thousands of drivers</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-8"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-[var(--neon-green)]" fill="currentColor" />
                  ))}
                </div>
                <p className="text-gray-300 mb-6 italic">"{testimonial.content}"</p>
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-gray-400">{testimonial.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card p-12"
            >
              <h2 className="text-3xl font-bold mb-4 text-center">
                Get in <span className="neon-text">Touch</span>
              </h2>
              <p className="text-gray-400 mb-8 text-center">
                Have questions? We'd love to hear from you.
              </p>
              <form className="space-y-6">
                <div>
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full px-4 py-3 rounded-lg bg-[rgba(255,255,255,0.05)] border border-[var(--glass-border)] focus:border-[var(--neon-green)] outline-none text-white placeholder-gray-500 transition-all"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="w-full px-4 py-3 rounded-lg bg-[rgba(255,255,255,0.05)] border border-[var(--glass-border)] focus:border-[var(--neon-green)] outline-none text-white placeholder-gray-500 transition-all"
                  />
                </div>
                <div>
                  <textarea
                    rows={4}
                    placeholder="Your Message"
                    className="w-full px-4 py-3 rounded-lg bg-[rgba(255,255,255,0.05)] border border-[var(--glass-border)] focus:border-[var(--neon-green)] outline-none text-white placeholder-gray-500 transition-all resize-none"
                  />
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="submit"
                  className="w-full neon-glow py-3 rounded-full text-black font-semibold"
                >
                  Send Message
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
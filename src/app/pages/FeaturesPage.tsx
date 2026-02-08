import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Brain, Zap, BatteryCharging, Navigation, Shield, CreditCard,
  MapPin, Clock, TrendingUp, Smartphone, Bell, Lock,
  X
} from 'lucide-react';

interface Feature {
  id: number;
  icon: any;
  title: string;
  description: string;
  color: string;
  details: {
    subtitle: string;
    benefits: string[];
    techSpecs: string[];
  };
}

const features: Feature[] = [
  {
    id: 1,
    icon: Brain,
    title: 'AI Slot Prediction',
    description: 'Machine learning algorithms predict the best parking spots based on your habits',
    color: 'neon-green',
    details: {
      subtitle: 'Intelligent Parking Recommendations',
      benefits: [
        'Personalized slot suggestions based on your preferences',
        'Real-time optimization considering traffic and weather',
        'Historical data analysis for pattern recognition',
        'Predictive availability forecasting',
      ],
      techSpecs: [
        'Neural network-based prediction model',
        '95% accuracy rate in recommendations',
        'Processes 10M+ data points daily',
        'Updates every 30 seconds',
      ],
    },
  },
  {
    id: 2,
    icon: Zap,
    title: 'FASTag Automation',
    description: 'Contactless entry and exit with automatic slot assignment',
    color: 'neon-cyan',
    details: {
      subtitle: 'Seamless Entry & Exit Experience',
      benefits: [
        'Zero-touch entry within 3 seconds',
        'Automatic payment processing',
        'No need to stop or scan manually',
        'Works 24/7 in all weather conditions',
      ],
      techSpecs: [
        'RFID-based vehicle identification',
        'AES-256 encrypted transactions',
        '99.9% uptime guarantee',
        'Compatible with all FASTag providers',
      ],
    },
  },
  {
    id: 3,
    icon: BatteryCharging,
    title: 'EV Charging Integration',
    description: 'Charge your electric vehicle while parked at 500+ locations',
    color: 'neon-blue',
    details: {
      subtitle: 'Smart EV Charging Network',
      benefits: [
        'Reserve parking with guaranteed charging',
        'Fast charging up to 350kW',
        'Real-time charging status updates',
        'Competitive pricing with membership discounts',
      ],
      techSpecs: [
        'CCS, CHAdeMO, Type 2 connectors',
        '150kW-350kW charging speeds',
        '500+ charging locations',
        'Smart load balancing',
      ],
    },
  },
  {
    id: 4,
    icon: Navigation,
    title: 'Smart Navigation',
    description: 'GPS-guided navigation to your exact parking spot',
    color: 'neon-green',
    details: {
      subtitle: 'Turn-by-Turn Parking Guidance',
      benefits: [
        'Precise navigation to your assigned slot',
        'Indoor parking lot navigation',
        'Real-time traffic updates',
        'Alternative route suggestions',
      ],
      techSpecs: [
        'Sub-meter GPS accuracy',
        'AR-enhanced wayfinding',
        'Offline map support',
        'Multi-level parking support',
      ],
    },
  },
  {
    id: 5,
    icon: Shield,
    title: 'Secure Parking',
    description: '24/7 surveillance and security monitoring at all locations',
    color: 'neon-cyan',
    details: {
      subtitle: 'Advanced Security & Safety',
      benefits: [
        'CCTV surveillance at all parking spots',
        'Security personnel on-site',
        'Emergency assistance button',
        'Vehicle damage protection',
      ],
      techSpecs: [
        '4K HD camera coverage',
        'AI-powered anomaly detection',
        '30-day recording retention',
        'Instant security alerts',
      ],
    },
  },
  {
    id: 6,
    icon: CreditCard,
    title: 'Digital Payments',
    description: 'Multiple payment options with automatic billing',
    color: 'neon-blue',
    details: {
      subtitle: 'Flexible Payment Solutions',
      benefits: [
        'Credit/debit card, UPI, wallets',
        'Automatic billing on exit',
        'Digital receipts and invoices',
        'Subscription and corporate plans',
      ],
      techSpecs: [
        'PCI DSS compliant',
        'Multi-currency support',
        'Instant refund processing',
        'Split payment options',
      ],
    },
  },
];

const additionalFeatures = [
  { icon: MapPin, title: 'Real-Time Availability', description: 'Live slot status across all locations' },
  { icon: Clock, title: 'Advance Booking', description: 'Reserve slots up to 30 days ahead' },
  { icon: TrendingUp, title: 'Analytics Dashboard', description: 'Track usage and spending patterns' },
  { icon: Smartphone, title: 'Mobile App', description: 'iOS and Android apps available' },
  { icon: Bell, title: 'Smart Notifications', description: 'Alerts for booking, entry, and exit' },
  { icon: Lock, title: 'Privacy Protected', description: 'GDPR compliant data handling' },
];

export function FeaturesPage() {
  const [selectedFeature, setSelectedFeature] = useState<Feature | null>(null);

  return (
    <div className="min-h-screen pt-32 pb-20 relative">
      {/* Parking Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 opacity-20" 
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1709364531162-6e613646afa8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdXRvbWF0ZWQlMjBwYXJraW5nJTIwc3lzdGVtfGVufDF8fHx8MTc3MDQ2NjA0Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f] via-[#0a0a0f]/80 to-[#0a0a0f]" />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Platform <span className="neon-text">Features</span>
          </h1>
          <p className="text-xl text-gray-400">Everything you need for smart parking management</p>
        </motion.div>

        {/* Core Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-16"
        >
          <h2 className="text-2xl font-bold mb-8">Core Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                onClick={() => setSelectedFeature(feature)}
                className="glass-card p-6 hover-tilt cursor-pointer hover:glow-border transition-all group"
              >
                <div className={`w-16 h-16 mb-4 rounded-xl bg-gradient-to-br from-[var(--${feature.color})] to-[var(--neon-cyan)] flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-8 h-8 text-black" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-400 mb-4">{feature.description}</p>
                <div className="flex items-center gap-2 text-[var(--neon-green)] text-sm font-medium">
                  <span>Learn More</span>
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    →
                  </motion.span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Additional Features */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-16"
        >
          <h2 className="text-2xl font-bold mb-8">Additional Capabilities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {additionalFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.05 }}
                className="glass-card p-4 flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-lg bg-[rgba(0,255,136,0.1)] flex items-center justify-center flex-shrink-0">
                  <feature.icon className="w-6 h-6 text-[var(--neon-green)]" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">{feature.title}</h3>
                  <p className="text-sm text-gray-400">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Technology Stack */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="glass-card p-8"
        >
          <h2 className="text-2xl font-bold mb-8 text-center">
            Built with <span className="neon-text">Cutting-Edge Technology</span>
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: 'AI/ML', description: 'TensorFlow & PyTorch' },
              { name: 'Cloud', description: 'AWS & Azure' },
              { name: 'IoT', description: 'Real-time sensors' },
              { name: 'Blockchain', description: 'Secure transactions' },
              { name: 'Mobile', description: 'React Native' },
              { name: 'APIs', description: 'RESTful & GraphQL' },
              { name: 'Security', description: 'End-to-end encryption' },
              { name: 'Analytics', description: 'Big Data processing' },
            ].map((tech, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 + index * 0.05 }}
                className="text-center p-4 rounded-lg bg-[rgba(255,255,255,0.02)] hover:bg-[rgba(255,255,255,0.05)] transition-all"
              >
                <div className="text-lg font-semibold neon-text mb-1">{tech.name}</div>
                <div className="text-xs text-gray-400">{tech.description}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Feature Detail Modal */}
      <AnimatePresence>
        {selectedFeature && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedFeature(null)}
            className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card p-8 max-w-3xl w-full max-h-[90vh] overflow-y-auto glow-border"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br from-[var(--${selectedFeature.color})] to-[var(--neon-cyan)] flex items-center justify-center`}>
                    <selectedFeature.icon className="w-8 h-8 text-black" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold">{selectedFeature.title}</h2>
                    <p className="text-gray-400">{selectedFeature.details.subtitle}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedFeature(null)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-8">
                {/* Benefits */}
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-[var(--neon-green)]">
                    Key Benefits
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {selectedFeature.details.benefits.map((benefit, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-[rgba(255,255,255,0.02)]">
                        <div className="w-2 h-2 rounded-full bg-[var(--neon-green)] mt-2 flex-shrink-0" />
                        <span className="text-gray-300">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technical Specs */}
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-[var(--neon-cyan)]">
                    Technical Specifications
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {selectedFeature.details.techSpecs.map((spec, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-[rgba(255,255,255,0.02)]">
                        <div className="w-2 h-2 rounded-full bg-[var(--neon-cyan)] mt-2 flex-shrink-0" />
                        <span className="text-gray-300">{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className="flex gap-4 pt-4">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 neon-glow py-3 rounded-full text-black font-semibold"
                  >
                    Try This Feature
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedFeature(null)}
                    className="flex-1 glass-card py-3 rounded-full text-white font-semibold"
                  >
                    Close
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
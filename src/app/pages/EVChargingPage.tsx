import { motion } from 'motion/react';
import { BatteryCharging, Zap, MapPin, Clock, DollarSign, TrendingUp } from 'lucide-react';

const chargingStations = [
  {
    id: 1,
    name: 'Tech Park Station',
    location: 'Innovation Hub, Building A',
    available: 8,
    total: 12,
    chargerType: 'Fast Charge',
    speed: '150 kW',
    price: '$0.35/kWh',
    distance: '0.8 km',
    status: 'available',
  },
  {
    id: 2,
    name: 'Downtown Plaza',
    location: 'Central Plaza, Level 2',
    available: 3,
    total: 8,
    chargerType: 'Super Fast',
    speed: '250 kW',
    price: '$0.45/kWh',
    distance: '1.2 km',
    status: 'available',
  },
  {
    id: 3,
    name: 'Mall Central',
    location: 'Metro Center, P1',
    available: 0,
    total: 6,
    chargerType: 'Fast Charge',
    speed: '150 kW',
    price: '$0.35/kWh',
    distance: '2.5 km',
    status: 'full',
  },
  {
    id: 4,
    name: 'Business District',
    location: 'Tower A Parking',
    available: 15,
    total: 20,
    chargerType: 'Ultra Fast',
    speed: '350 kW',
    price: '$0.50/kWh',
    distance: '0.5 km',
    status: 'available',
  },
];

export function EVChargingPage() {
  return (
    <div className="min-h-screen pt-32 pb-20 relative">
      {/* Parking Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 opacity-20" 
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1652252421025-0392a97129a3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxldiUyMGNoYXJnaW5nJTIwc3RhdGlvbiUyMHBhcmtpbmd8ZW58MXx8fHwxNzcwNDY2MDQ1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`,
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
            <span className="neon-text">EV Charging</span> Network
          </h1>
          <p className="text-xl text-gray-400">Park and charge at 500+ locations</p>
        </motion.div>

        {/* Stats Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12"
        >
          {[
            { label: 'Charging Stations', value: '500+', icon: MapPin, color: 'neon-green' },
            { label: 'Available Now', value: '342', icon: BatteryCharging, color: 'neon-cyan' },
            { label: 'Avg Speed', value: '200kW', icon: Zap, color: 'neon-blue' },
            { label: 'Sessions Today', value: '1,247', icon: TrendingUp, color: 'neon-green' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="glass-card p-6"
            >
              <div className="flex items-center justify-between mb-3">
                <stat.icon className={`w-8 h-8 text-[var(--${stat.color})]`} />
                <div className={`text-3xl font-bold text-[var(--${stat.color})]`}>
                  {stat.value}
                </div>
              </div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Charging Map Visual */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card p-8 mb-12"
        >
          <h2 className="text-2xl font-bold mb-6">Charging Network Map</h2>
          <div className="relative w-full aspect-video bg-gradient-to-br from-[rgba(0,212,255,0.1)] to-[rgba(77,138,255,0.1)] rounded-lg overflow-hidden">
            {/* Background Pattern */}
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1656644177899-a83d045640e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXJraW5nJTIwbG90JTIwYWVyaWFsJTIwdmlld3xlbnwxfHx8fDE3NzAzMDE4ODZ8MA&ixlib=rb-4.1.0&q=80&w=1080')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            />

            {/* Charging Station Markers */}
            {[
              { x: 25, y: 30 },
              { x: 60, y: 25 },
              { x: 40, y: 60 },
              { x: 75, y: 50 },
              { x: 30, y: 70 },
              { x: 65, y: 75 },
            ].map((pos, index) => (
              <motion.div
                key={index}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.6 + index * 0.1, type: 'spring' }}
                className="absolute w-8 h-8 -ml-4 -mt-4 cursor-pointer"
                style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
              >
                <div className="relative">
                  <BatteryCharging className="w-8 h-8 text-[var(--neon-cyan)]" />
                  <motion.div
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.6, 0, 0.6],
                    }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                    className="absolute inset-0 rounded-full bg-[var(--neon-cyan)]"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Charging Stations List */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h2 className="text-2xl font-bold mb-6">Nearby Charging Stations</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {chargingStations.map((station, index) => (
              <motion.div
                key={station.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                className={`glass-card p-6 hover-tilt transition-all cursor-pointer ${
                  station.status === 'available' ? 'hover:glow-border' : 'opacity-60'
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold mb-1">{station.name}</h3>
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <MapPin className="w-4 h-4" />
                      {station.location}
                    </div>
                  </div>
                  <div
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      station.status === 'available'
                        ? 'bg-[var(--neon-green)] bg-opacity-20 text-[var(--neon-green)]'
                        : 'bg-red-400 bg-opacity-20 text-red-400'
                    }`}
                  >
                    {station.status === 'available' ? 'Available' : 'Full'}
                  </div>
                </div>

                {/* Availability Bar */}
                <div className="mb-4">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-gray-400">Availability</span>
                    <span className="font-semibold">
                      {station.available}/{station.total} slots
                    </span>
                  </div>
                  <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(station.available / station.total) * 100}%` }}
                      transition={{ delay: 0.8 + index * 0.1, duration: 1 }}
                      className="h-full bg-gradient-to-r from-[var(--neon-green)] to-[var(--neon-cyan)]"
                    />
                  </div>
                </div>

                {/* Station Details */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="flex items-center gap-2">
                    <Zap className="w-5 h-5 text-[var(--neon-cyan)]" />
                    <div>
                      <div className="text-xs text-gray-400">Type</div>
                      <div className="text-sm font-semibold">{station.chargerType}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-[var(--neon-cyan)]" />
                    <div>
                      <div className="text-xs text-gray-400">Speed</div>
                      <div className="text-sm font-semibold">{station.speed}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-5 h-5 text-[var(--neon-green)]" />
                    <div>
                      <div className="text-xs text-gray-400">Price</div>
                      <div className="text-sm font-semibold">{station.price}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-[var(--neon-green)]" />
                    <div>
                      <div className="text-xs text-gray-400">Distance</div>
                      <div className="text-sm font-semibold">{station.distance}</div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`flex-1 py-2 rounded-lg font-semibold transition-all ${
                      station.status === 'available'
                        ? 'bg-gradient-to-r from-[var(--neon-green)] to-[var(--neon-cyan)] text-black'
                        : 'bg-gray-700 text-gray-400 cursor-not-allowed'
                    }`}
                    disabled={station.status === 'full'}
                  >
                    {station.status === 'available' ? 'Book & Charge' : 'Fully Booked'}
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-2 rounded-lg glass-card glow-border font-semibold"
                  >
                    Navigate
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Benefits Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-16"
        >
          <h2 className="text-2xl font-bold mb-6 text-center">Why Choose Our EV Network?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Zap,
                title: 'Ultra-Fast Charging',
                description: 'Up to 350kW charging speeds for rapid top-ups',
              },
              {
                icon: MapPin,
                title: 'Wide Coverage',
                description: '500+ stations across major cities and highways',
              },
              {
                icon: BatteryCharging,
                title: 'Park & Charge',
                description: 'Integrated parking with charging in one seamless experience',
              },
            ].map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                className="glass-card p-6 text-center hover:glow-border transition-all"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-[var(--neon-cyan)] to-[var(--neon-blue)] flex items-center justify-center">
                  <benefit.icon className="w-8 h-8 text-black" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                <p className="text-gray-400">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
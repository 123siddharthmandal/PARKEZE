import { motion } from 'motion/react';
import { Brain, Target, DollarSign, MapPin, Clock, TrendingDown, Sparkles, BarChart } from 'lucide-react';
import { BarChart as RechartsBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const recommendations = [
  {
    id: 1,
    slot: 'B12',
    type: 'AI Recommended',
    reason: 'Best Overall Match',
    score: 98,
    price: '$3/hr',
    distance: '0.4 km',
    crowdLevel: 'Low',
    walkTime: '2 min',
    savings: '$2.50',
    features: ['Close to entrance', 'Low traffic', 'Optimal price'],
    icon: Sparkles,
    color: 'neon-green',
  },
  {
    id: 2,
    slot: 'D22',
    type: 'Cheapest',
    reason: 'Lowest Price',
    score: 85,
    price: '$2/hr',
    distance: '0.8 km',
    crowdLevel: 'Medium',
    walkTime: '4 min',
    savings: '$3.50',
    features: ['Budget friendly', 'Good availability'],
    icon: DollarSign,
    color: 'neon-cyan',
  },
  {
    id: 3,
    slot: 'A05',
    type: 'Nearest',
    reason: 'Closest Location',
    score: 92,
    price: '$4/hr',
    distance: '0.2 km',
    crowdLevel: 'High',
    walkTime: '1 min',
    savings: '$1.00',
    features: ['Quickest access', 'Premium location'],
    icon: MapPin,
    color: 'neon-blue',
  },
  {
    id: 4,
    slot: 'F18',
    type: 'Least Crowded',
    reason: 'Minimal Traffic',
    score: 88,
    price: '$3.50/hr',
    distance: '0.6 km',
    crowdLevel: 'Very Low',
    walkTime: '3 min',
    savings: '$2.00',
    features: ['Quiet area', 'Easy exit', 'Less congestion'],
    icon: TrendingDown,
    color: 'neon-green',
  },
];

const weeklyUsageData = [
  { day: 'Mon', usage: 65 },
  { day: 'Tue', usage: 78 },
  { day: 'Wed', usage: 85 },
  { day: 'Thu', usage: 92 },
  { day: 'Fri', usage: 95 },
  { day: 'Sat', usage: 45 },
  { day: 'Sun', usage: 35 },
];

const preferencesData = [
  { name: 'Price', value: 35, color: '#00ff88' },
  { name: 'Distance', value: 30, color: '#00d4ff' },
  { name: 'Crowd Level', value: 20, color: '#4d8aff' },
  { name: 'Other', value: 15, color: '#888888' },
];

export function AIRecommendationPage() {
  return (
    <div className="min-h-screen pt-32 pb-20 relative">
      {/* Parking Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 opacity-20" 
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1769641241150-26c44a98e17a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXJraW5nJTIwZ2FyYWdlJTIwaW50ZXJpb3IlMjBkYXJrfGVufDF8fHx8MTc3MDQ2NjA0NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`,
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
          <div className="flex items-center justify-center gap-3 mb-4">
            <Brain className="w-12 h-12 text-[var(--neon-green)]" />
            <h1 className="text-4xl md:text-5xl font-bold">
              <span className="neon-text">AI-Powered</span> Recommendations
            </h1>
          </div>
          <p className="text-xl text-gray-400">Smart suggestions tailored to your preferences</p>
        </motion.div>

        {/* AI Insight Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-6 mb-12 glow-border"
        >
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[var(--neon-green)] to-[var(--neon-cyan)] flex items-center justify-center pulse-glow">
              <Sparkles className="w-8 h-8 text-black" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-semibold mb-1 neon-text">
                AI suggests Slot B12 – saves 12 mins & $2.50
              </h3>
              <p className="text-gray-400">
                Based on your preferences, current traffic, and historical data
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="neon-glow px-6 py-3 rounded-full text-black font-semibold"
            >
              Book Now
            </motion.button>
          </div>
        </motion.div>

        {/* Recommendations Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold mb-6">Top Recommendations for You</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {recommendations.map((rec, index) => (
              <motion.div
                key={rec.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                className={`glass-card p-6 hover-tilt transition-all cursor-pointer ${
                  rec.id === 1 ? 'glow-border' : 'hover:glow-border'
                }`}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br from-[var(--${rec.color})] to-[var(--neon-cyan)] flex items-center justify-center`}>
                      <rec.icon className="w-6 h-6 text-black" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold neon-text">{rec.slot}</h3>
                      <p className="text-sm text-gray-400">{rec.type}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-[var(--neon-green)]">
                      {rec.score}
                    </div>
                    <div className="text-xs text-gray-400">Match Score</div>
                  </div>
                </div>

                {/* Reason */}
                <div className="mb-4 p-3 rounded-lg bg-[rgba(0,255,136,0.1)]">
                  <div className="flex items-center gap-2 text-[var(--neon-green)] font-semibold">
                    <Target className="w-5 h-5" />
                    {rec.reason}
                  </div>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <div className="text-xs text-gray-400 mb-1">Price</div>
                    <div className="text-lg font-semibold">{rec.price}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 mb-1">Distance</div>
                    <div className="text-lg font-semibold">{rec.distance}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 mb-1">Walk Time</div>
                    <div className="text-lg font-semibold">{rec.walkTime}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 mb-1">Crowd Level</div>
                    <div className="text-lg font-semibold">{rec.crowdLevel}</div>
                  </div>
                </div>

                {/* Features */}
                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {rec.features.map((feature, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 rounded-full bg-[rgba(255,255,255,0.05)] text-xs text-gray-300"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Savings */}
                <div className="flex items-center justify-between p-3 rounded-lg bg-gradient-to-r from-[rgba(0,255,136,0.1)] to-[rgba(0,212,255,0.1)]">
                  <span className="text-sm text-gray-300">Estimated Savings</span>
                  <span className="text-xl font-bold text-[var(--neon-green)]">
                    {rec.savings}
                  </span>
                </div>

                {/* Action Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-full mt-4 py-3 rounded-full font-semibold transition-all ${
                    rec.id === 1
                      ? 'neon-glow text-black'
                      : 'glass-card glow-border text-white'
                  }`}
                >
                  {rec.id === 1 ? 'Book Recommended Slot' : 'Book This Slot'}
                </motion.button>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Analytics Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Weekly Usage Prediction */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="glass-card p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <BarChart className="w-6 h-6 text-[var(--neon-cyan)]" />
              <h3 className="text-xl font-semibold">Weekly Usage Prediction</h3>
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <RechartsBarChart data={weeklyUsageData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="day" stroke="#888" />
                <YAxis stroke="#888" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(20, 20, 35, 0.9)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '8px',
                  }}
                />
                <Bar dataKey="usage" fill="url(#colorGradient)" radius={[8, 8, 0, 0]} />
                <defs>
                  <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00ff88" />
                    <stop offset="100%" stopColor="#00d4ff" />
                  </linearGradient>
                </defs>
              </RechartsBarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Preferences Distribution */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
            className="glass-card p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <Brain className="w-6 h-6 text-[var(--neon-green)]" />
              <h3 className="text-xl font-semibold">Your Preference Profile</h3>
            </div>
            <div className="flex items-center justify-center">
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={preferencesData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {preferencesData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(20, 20, 35, 0.9)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      borderRadius: '8px',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-3 mt-4">
              {preferencesData.map((pref, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: pref.color }}
                  />
                  <span className="text-sm text-gray-400">
                    {pref.name} ({pref.value}%)
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* How AI Works */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="glass-card p-8"
        >
          <h2 className="text-2xl font-bold mb-6 text-center">
            How Our AI <span className="neon-text">Recommends</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                step: '1',
                title: 'Learn Preferences',
                description: 'AI analyzes your parking history and preferences',
              },
              {
                step: '2',
                title: 'Real-Time Data',
                description: 'Monitors live availability, traffic, and pricing',
              },
              {
                step: '3',
                title: 'Smart Matching',
                description: 'Matches your needs with optimal parking spots',
              },
              {
                step: '4',
                title: 'Continuous Improvement',
                description: 'Learns from feedback to improve suggestions',
              },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-[var(--neon-green)] to-[var(--neon-cyan)] flex items-center justify-center text-2xl font-bold text-black">
                  {item.step}
                </div>
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-gray-400">{item.description}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
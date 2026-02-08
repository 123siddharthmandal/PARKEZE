import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Scan, CheckCircle, Car, Zap, Clock, MapPin } from 'lucide-react';

export function FASTagPage() {
  const [scanState, setScanState] = useState<'idle' | 'scanning' | 'success'>('idle');
  const [assignedSlot, setAssignedSlot] = useState<string | null>(null);

  const startScan = () => {
    setScanState('scanning');
    setTimeout(() => {
      setScanState('success');
      setAssignedSlot('B12');
    }, 3000);
  };

  const resetScan = () => {
    setScanState('idle');
    setAssignedSlot(null);
  };

  return (
    <div className="min-h-screen pt-32 pb-20 relative">
      {/* Parking Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 opacity-20" 
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1628620600676-4a3481c08021?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjYXIlMjBwYXJrJTIwYXJjaGl0ZWN0dXJlfGVufDF8fHx8MTc3MDQ2NjA0NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f] via-[#0a0a0f]/80 to-[#0a0a0f]" />
      </div>
      
      <div className="container mx-auto px-4 max-w-5xl relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="neon-text">FASTag</span> Auto Entry
          </h1>
          <p className="text-xl text-gray-400">Seamless entry with automated slot assignment</p>
        </motion.div>

        {/* How FASTag Works */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-8 mb-12"
        >
          <h2 className="text-2xl font-bold mb-6">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                icon: Car,
                title: 'Approach Gate',
                description: 'Drive up to the parking entrance',
              },
              {
                icon: Scan,
                title: 'Auto Scan',
                description: 'FASTag scanned automatically',
              },
              {
                icon: Zap,
                title: 'Instant Assignment',
                description: 'AI assigns best available slot',
              },
              {
                icon: CheckCircle,
                title: 'Enter & Park',
                description: 'Gate opens, navigate to slot',
              },
            ].map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-[var(--neon-green)] to-[var(--neon-cyan)] flex items-center justify-center">
                  <step.icon className="w-8 h-8 text-black" />
                </div>
                <h3 className="font-semibold mb-2">{step.title}</h3>
                <p className="text-sm text-gray-400">{step.description}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* FASTag Simulation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-12"
        >
          <h2 className="text-2xl font-bold mb-8 text-center">Try FASTag Entry Simulation</h2>

          <div className="relative">
            {/* Idle State */}
            <AnimatePresence mode="wait">
              {scanState === 'idle' && (
                <motion.div
                  key="idle"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-12"
                >
                  <div className="mb-8">
                    <div className="relative inline-block">
                      <Car className="w-32 h-32 mx-auto text-gray-600" />
                      <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[var(--neon-green)] to-[var(--neon-cyan)] text-black px-4 py-1 rounded-full text-sm font-semibold">
                        Ready
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-400 mb-8">Click the button to simulate FASTag entry</p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={startScan}
                    className="neon-glow px-8 py-4 rounded-full text-black font-semibold text-lg"
                  >
                    Start Entry Simulation
                  </motion.button>
                </motion.div>
              )}

              {/* Scanning State */}
              {scanState === 'scanning' && (
                <motion.div
                  key="scanning"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-12"
                >
                  <div className="mb-8">
                    <div className="relative inline-block">
                      <Car className="w-32 h-32 mx-auto text-[var(--neon-cyan)]" />
                      
                      {/* Scanning Animation */}
                      <motion.div
                        initial={{ top: 0 }}
                        animate={{ top: '100%' }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                        className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[var(--neon-green)] to-transparent"
                        style={{ filter: 'blur(2px)' }}
                      />
                      
                      {/* Pulse Effect */}
                      <motion.div
                        animate={{
                          scale: [1, 1.3, 1],
                          opacity: [0.5, 0, 0.5],
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="absolute inset-0 rounded-full border-4 border-[var(--neon-green)]"
                      />
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-center gap-3 mb-4">
                    <Scan className="w-6 h-6 text-[var(--neon-green)] animate-pulse" />
                    <p className="text-xl font-semibold neon-text">Scanning FASTag...</p>
                  </div>
                  
                  <div className="space-y-2 text-gray-400">
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 }}
                    >
                      • Reading vehicle information
                    </motion.p>
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 1.5 }}
                    >
                      • Checking availability
                    </motion.p>
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 2.5 }}
                    >
                      • Assigning optimal slot
                    </motion.p>
                  </div>
                </motion.div>
              )}

              {/* Success State */}
              {scanState === 'success' && (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-12"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
                    className="mb-8"
                  >
                    <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-[var(--neon-green)] to-[var(--neon-cyan)] flex items-center justify-center pulse-glow">
                      <CheckCircle className="w-16 h-16 text-black" />
                    </div>
                  </motion.div>

                  <motion.h3
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="text-3xl font-bold mb-4 neon-text"
                  >
                    Entry Approved!
                  </motion.h3>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="glass-card p-6 max-w-md mx-auto mb-8"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Vehicle</span>
                        <span className="font-semibold">Tesla Model 3</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Plate Number</span>
                        <span className="font-semibold">ABC 1234</span>
                      </div>
                      <div className="flex items-center justify-between border-t border-[var(--glass-border)] pt-4">
                        <span className="text-gray-400 flex items-center gap-2">
                          <MapPin className="w-5 h-5 text-[var(--neon-green)]" />
                          Assigned Slot
                        </span>
                        <span className="text-3xl font-bold neon-text">{assignedSlot}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400 flex items-center gap-2">
                          <Clock className="w-5 h-5 text-[var(--neon-cyan)]" />
                          Entry Time
                        </span>
                        <span className="font-semibold">
                          {new Date().toLocaleTimeString('en-US', {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </span>
                      </div>
                    </div>
                  </motion.div>

                  <div className="space-y-3">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="neon-glow px-8 py-3 rounded-full text-black font-semibold"
                    >
                      Navigate to Slot {assignedSlot}
                    </motion.button>
                    <div>
                      <button
                        onClick={resetScan}
                        className="text-gray-400 hover:text-[var(--neon-green)] transition-colors"
                      >
                        Try Again
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {[
            {
              icon: Zap,
              title: 'Lightning Fast',
              description: 'Entry in under 3 seconds',
              color: 'neon-green',
            },
            {
              icon: CheckCircle,
              title: 'Contactless',
              description: 'No manual interaction needed',
              color: 'neon-cyan',
            },
            {
              icon: Clock,
              title: '24/7 Access',
              description: 'Works anytime, anywhere',
              color: 'neon-blue',
            },
          ].map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              className="glass-card p-6 text-center hover:glow-border transition-all"
            >
              <benefit.icon
                className={`w-12 h-12 mx-auto mb-4 text-[var(--${benefit.color})]`}
              />
              <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
              <p className="text-gray-400">{benefit.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
import { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, DollarSign, Navigation, Filter, X } from 'lucide-react';

interface ParkingSlot {
  id: string;
  name: string;
  status: 'available' | 'occupied' | 'charging';
  price: number;
  distance: number;
  evCharging: boolean;
  coordinates: { x: number; y: number };
}

const mockSlots: ParkingSlot[] = [
  { id: 'A12', name: 'Slot A12', status: 'available', price: 3, distance: 0.5, evCharging: false, coordinates: { x: 20, y: 30 } },
  { id: 'B05', name: 'Slot B05', status: 'occupied', price: 3, distance: 0.8, evCharging: false, coordinates: { x: 40, y: 25 } },
  { id: 'C18', name: 'Slot C18', status: 'charging', price: 5, distance: 1.2, evCharging: true, coordinates: { x: 60, y: 40 } },
  { id: 'D22', name: 'Slot D22', status: 'available', price: 2, distance: 0.3, evCharging: false, coordinates: { x: 30, y: 60 } },
  { id: 'E09', name: 'Slot E09', status: 'available', price: 4, distance: 1.5, evCharging: true, coordinates: { x: 70, y: 50 } },
  { id: 'F14', name: 'Slot F14', status: 'occupied', price: 3, distance: 0.9, evCharging: false, coordinates: { x: 50, y: 70 } },
  { id: 'G07', name: 'Slot G07', status: 'available', price: 3, distance: 0.6, evCharging: false, coordinates: { x: 25, y: 45 } },
  { id: 'H21', name: 'Slot H21', status: 'charging', price: 5, distance: 1.8, evCharging: true, coordinates: { x: 75, y: 30 } },
];

export function LiveParkingPage() {
  const [selectedSlot, setSelectedSlot] = useState<ParkingSlot | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const filteredSlots = mockSlots.filter((slot) => {
    if (filterStatus === 'all') return true;
    return slot.status === filterStatus;
  });

  const availableCount = mockSlots.filter((s) => s.status === 'available').length;
  const occupiedCount = mockSlots.filter((s) => s.status === 'occupied').length;
  const chargingCount = mockSlots.filter((s) => s.status === 'charging').length;

  return (
    <div className="min-h-screen pt-32 pb-20 relative">
      {/* Parking Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 opacity-20" 
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1767628721662-febbac7001c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydCUyMGNpdHklMjBwYXJraW5nJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NzA0NjYwNDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`,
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
            Live <span className="neon-text">Parking Map</span>
          </h1>
          <p className="text-xl text-gray-400">Real-time parking availability across the city</p>
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8"
        >
          <div className="glass-card p-6 slot-available">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-3xl font-bold text-[var(--neon-green)]">{availableCount}</div>
                <div className="text-gray-300">Available</div>
              </div>
              <div className="w-12 h-12 rounded-full bg-[var(--neon-green)] bg-opacity-20 flex items-center justify-center">
                <MapPin className="w-6 h-6 text-[var(--neon-green)]" />
              </div>
            </div>
          </div>
          <div className="glass-card p-6 slot-occupied">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-3xl font-bold text-red-400">{occupiedCount}</div>
                <div className="text-gray-300">Occupied</div>
              </div>
              <div className="w-12 h-12 rounded-full bg-red-400 bg-opacity-20 flex items-center justify-center">
                <X className="w-6 h-6 text-red-400" />
              </div>
            </div>
          </div>
          <div className="glass-card p-6 slot-charging">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-3xl font-bold text-[var(--neon-cyan)]">{chargingCount}</div>
                <div className="text-gray-300">EV Charging</div>
              </div>
              <div className="w-12 h-12 rounded-full bg-[var(--neon-cyan)] bg-opacity-20 flex items-center justify-center">
                <Navigation className="w-6 h-6 text-[var(--neon-cyan)]" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-4 mb-8 flex items-center gap-4"
        >
          <Filter className="w-5 h-5 text-[var(--neon-green)]" />
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setFilterStatus('all')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                filterStatus === 'all'
                  ? 'bg-gradient-to-r from-[var(--neon-green)] to-[var(--neon-cyan)] text-black'
                  : 'bg-[rgba(255,255,255,0.05)] text-gray-300 hover:bg-[rgba(255,255,255,0.1)]'
              }`}
            >
              All Slots
            </button>
            <button
              onClick={() => setFilterStatus('available')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                filterStatus === 'available'
                  ? 'bg-gradient-to-r from-[var(--neon-green)] to-[var(--neon-cyan)] text-black'
                  : 'bg-[rgba(255,255,255,0.05)] text-gray-300 hover:bg-[rgba(255,255,255,0.1)]'
              }`}
            >
              Available
            </button>
            <button
              onClick={() => setFilterStatus('charging')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                filterStatus === 'charging'
                  ? 'bg-gradient-to-r from-[var(--neon-green)] to-[var(--neon-cyan)] text-black'
                  : 'bg-[rgba(255,255,255,0.05)] text-gray-300 hover:bg-[rgba(255,255,255,0.1)]'
              }`}
            >
              EV Charging
            </button>
          </div>
        </motion.div>

        {/* Map and List Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Interactive Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-2 glass-card p-8"
          >
            <h3 className="text-xl font-semibold mb-6">Parking Map - Downtown District</h3>
            <div className="relative w-full aspect-video bg-gradient-to-br from-[rgba(0,255,136,0.05)] to-[rgba(0,212,255,0.05)] rounded-lg overflow-hidden">
              {/* Background grid */}
              <div className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: 'linear-gradient(rgba(0,255,136,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,136,0.2) 1px, transparent 1px)',
                  backgroundSize: '50px 50px'
                }}
              />
              
              {/* Parking Slots */}
              {filteredSlots.map((slot, index) => (
                <motion.div
                  key={slot.id}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5 + index * 0.05 }}
                  onClick={() => setSelectedSlot(slot)}
                  className={`absolute w-12 h-12 rounded-lg cursor-pointer transition-all ${
                    slot.status === 'available'
                      ? 'slot-available'
                      : slot.status === 'occupied'
                      ? 'slot-occupied'
                      : 'slot-charging'
                  } ${selectedSlot?.id === slot.id ? 'scale-125 z-10' : ''}`}
                  style={{
                    left: `${slot.coordinates.x}%`,
                    top: `${slot.coordinates.y}%`,
                    transform: `translate(-50%, -50%) ${selectedSlot?.id === slot.id ? 'scale(1.25)' : ''}`,
                  }}
                  whileHover={{ scale: 1.2 }}
                >
                  <div className="w-full h-full flex items-center justify-center text-xs font-bold">
                    {slot.id}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Legend */}
            <div className="mt-6 flex gap-6 flex-wrap">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded slot-available" />
                <span className="text-sm text-gray-400">Available</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded slot-occupied" />
                <span className="text-sm text-gray-400">Occupied</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded slot-charging" />
                <span className="text-sm text-gray-400">EV Charging</span>
              </div>
            </div>
          </motion.div>

          {/* Slot Details Panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="glass-card p-6"
          >
            <h3 className="text-xl font-semibold mb-6">Slot Details</h3>
            
            {selectedSlot ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div>
                  <div className="text-3xl font-bold neon-text mb-2">{selectedSlot.name}</div>
                  <div
                    className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                      selectedSlot.status === 'available'
                        ? 'bg-[var(--neon-green)] bg-opacity-20 text-[var(--neon-green)]'
                        : selectedSlot.status === 'occupied'
                        ? 'bg-red-400 bg-opacity-20 text-red-400'
                        : 'bg-[var(--neon-cyan)] bg-opacity-20 text-[var(--neon-cyan)]'
                    }`}
                  >
                    {selectedSlot.status.charAt(0).toUpperCase() + selectedSlot.status.slice(1)}
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-gray-400">
                      <DollarSign className="w-5 h-5" />
                      <span>Price per hour</span>
                    </div>
                    <div className="text-xl font-bold text-[var(--neon-green)]">
                      ${selectedSlot.price}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-gray-400">
                      <Navigation className="w-5 h-5" />
                      <span>Distance</span>
                    </div>
                    <div className="text-xl font-bold">
                      {selectedSlot.distance} km
                    </div>
                  </div>

                  {selectedSlot.evCharging && (
                    <div className="p-4 rounded-lg bg-[var(--neon-cyan)] bg-opacity-10 border border-[var(--neon-cyan)] border-opacity-30">
                      <div className="flex items-center gap-2 text-[var(--neon-cyan)] font-medium">
                        <Navigation className="w-5 h-5" />
                        EV Charging Available
                      </div>
                    </div>
                  )}
                </div>

                <div className="pt-4 space-y-3">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full neon-glow py-3 rounded-full text-black font-semibold"
                    disabled={selectedSlot.status === 'occupied'}
                  >
                    {selectedSlot.status === 'occupied' ? 'Occupied' : 'Book Now'}
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full glass-card glow-border py-3 rounded-full text-white font-semibold"
                  >
                    Get Directions
                  </motion.button>
                </div>
              </motion.div>
            ) : (
              <div className="text-center text-gray-400 py-12">
                <MapPin className="w-16 h-16 mx-auto mb-4 opacity-30" />
                <p>Select a parking slot on the map to view details</p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
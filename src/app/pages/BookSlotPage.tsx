import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Calendar, Clock, Car, CreditCard, CheckCircle, Smartphone, Building2, Wallet, Download, Home } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function BookSlotPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi' | 'netbanking'>('card');
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [bookingId] = useState(`PKZ${Math.floor(Math.random() * 1000000)}`);
  const [formData, setFormData] = useState({
    location: '',
    date: '',
    time: '',
    duration: '2',
    vehicle: '',
    evCharging: false,
  });

 const locations = [
    'Pebble DownTown - Sector 12',
    'Cyber Hub - Gurgaon',
    'Barkhal Metro - Metro Center',
    'Indira Gandhi International Airport - Terminal 2',
    'Business District - Tower A',
    'Manav Rachna University - Main Campus',
  ];
  
  const vehicles = [
    { id: '1', name: 'Tesla Model 3', plate: 'ABC 1234', type: 'EV' },
    { id: '2', name: 'Toyota Camry', plate: 'XYZ 5678', type: 'Sedan' },
    { id: '3', name: 'Honda Civic', plate: 'DEF 9012', type: 'Sedan' },
    { id: '4', name: 'Ford Mustang', plate: 'GHI 3456', type: 'Sports' },
    { id: '5', name: 'BMW X5', plate: 'JKL 7890', type: 'SUV' },
    { id: '6', name: 'Grand Vitara', plate: 'MNO 2345', type: 'SUV' },
    { id: '7', name: 'Mahindra XEV', plate: 'PQR 6789', type: 'EV' },
  ];
  const handleNext = () => {
    if (step < 4) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleConfirmBooking = () => {
    setBookingConfirmed(true);
  };

  const totalAmount = (Number(formData.duration) * 3 + (formData.evCharging ? Number(formData.duration) * 2 : 0)).toFixed(2);

  return (
    <div className="min-h-screen pt-32 pb-20 relative">
      {/* Parking Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 opacity-20" 
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1769284070007-1b7ea147c6df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bmRlcmdyb3VuZCUyMHBhcmtpbmclMjBzdHJ1Y3R1cmUlMjBuaWdodHxlbnwxfHx8fDE3NzA0NjYwNDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f] via-[#0a0a0f]/80 to-[#0a0a0f]" />
      </div>

      {/* Booking Confirmation Modal */}
      <AnimatePresence>
        {bookingConfirmed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ delay: 0.1 }}
              className="glass-card p-8 md:p-12 max-w-2xl w-full glow-border"
            >
              {/* Success Animation */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
                className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-r from-[var(--neon-green)] to-[var(--neon-cyan)] flex items-center justify-center pulse-glow"
              >
                <CheckCircle className="w-14 h-14 text-black" />
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-3xl md:text-4xl font-bold text-center mb-4"
              >
                Booking <span className="neon-text">Confirmed!</span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-gray-400 text-center mb-8"
              >
                Your parking slot has been successfully reserved
              </motion.p>

              {/* Booking Details */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="glass-card p-6 mb-6 space-y-4"
              >
                <div className="flex justify-between items-center pb-4 border-b border-[var(--glass-border)]">
                  <span className="text-gray-400">Booking ID</span>
                  <span className="font-bold text-[var(--neon-green)] text-lg">{bookingId}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Location</span>
                  <span className="font-semibold text-right">{formData.location}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Date & Time</span>
                  <span className="font-semibold">
                    {formData.date} at {formData.time}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Duration</span>
                  <span className="font-semibold">{formData.duration} hours</span>
                </div>
                {formData.evCharging && (
                  <div className="flex justify-between items-center text-[var(--neon-cyan)]">
                    <span>EV Charging</span>
                    <span className="font-semibold">Included</span>
                  </div>
                )}
                <div className="flex justify-between items-center pt-4 border-t border-[var(--glass-border)]">
                  <span className="font-semibold text-lg">Total Paid</span>
                  <span className="text-3xl font-bold neon-text">${totalAmount}</span>
                </div>
              </motion.div>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex-1 glass-card py-3 rounded-full font-semibold flex items-center justify-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  Download Receipt
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => navigate('/')}
                  className="flex-1 neon-glow py-3 rounded-full text-black font-semibold flex items-center justify-center gap-2"
                >
                  <Home className="w-5 h-5" />
                  Back to Home
                </motion.button>
              </motion.div>

              {/* QR Code Placeholder */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="mt-8 text-center"
              >
                <div className="inline-block p-6 glass-card rounded-lg">
                  <div className="w-32 h-32 bg-white rounded-lg flex items-center justify-center mb-2">
                    <div className="text-xs text-gray-800 font-mono">QR CODE</div>
                  </div>
                  <p className="text-sm text-gray-400">Scan at entry gate</p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
      <div className="container mx-auto px-4 max-w-4xl relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Book Your <span className="neon-text">Parking Slot</span>
          </h1>
          <p className="text-xl text-gray-400">Reserve your spot in advance</p>
        </motion.div>

        {/* Progress Steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <div className="flex items-center justify-between">
            {[
              { num: 1, label: 'Location' },
              { num: 2, label: 'Date & Time' },
              { num: 3, label: 'Vehicle' },
              { num: 4, label: 'Payment' },
            ].map((s, index) => (
              <div key={s.num} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center font-bold transition-all ${
                      step >= s.num
                        ? 'bg-gradient-to-r from-[var(--neon-green)] to-[var(--neon-cyan)] text-black'
                        : 'glass-card text-gray-400'
                    }`}
                  >
                    {step > s.num ? <CheckCircle className="w-6 h-6" /> : s.num}
                  </div>
                  <div className="text-sm mt-2 text-gray-400">{s.label}</div>
                </div>
                {index < 3 && (
                  <div
                    className={`h-1 flex-1 mx-2 transition-all ${
                      step > s.num
                        ? 'bg-gradient-to-r from-[var(--neon-green)] to-[var(--neon-cyan)]'
                        : 'bg-gray-700'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-8 md:p-12"
        >
          {/* Step 1: Location */}
          {step === 1 && (
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-3 mb-6">
                <MapPin className="w-8 h-8 text-[var(--neon-green)]" />
                <h2 className="text-2xl font-bold">Select Location</h2>
              </div>

              <div className="space-y-4">
                {locations.map((location, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.02 }}
                    onClick={() => setFormData({ ...formData, location })}
                    className={`p-4 rounded-lg cursor-pointer transition-all ${
                      formData.location === location
                        ? 'glow-border bg-[rgba(0,255,136,0.1)]'
                        : 'bg-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.08)]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-semibold">{location}</div>
                        <div className="text-sm text-gray-400 mt-1">
                          {Math.floor(Math.random() * 20 + 5)} slots available
                        </div>
                      </div>
                      {formData.location === location && (
                        <CheckCircle className="w-6 h-6 text-[var(--neon-green)]" />
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Step 2: Date & Time */}
          {step === 2 && (
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-3 mb-6">
                <Calendar className="w-8 h-8 text-[var(--neon-cyan)]" />
                <h2 className="text-2xl font-bold">Select Date & Time</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-300">Date</label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-[rgba(255,255,255,0.05)] border border-[var(--glass-border)] focus:border-[var(--neon-green)] outline-none text-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-300">Time</label>
                  <input
                    type="time"
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-[rgba(255,255,255,0.05)] border border-[var(--glass-border)] focus:border-[var(--neon-green)] outline-none text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-gray-300">
                  Duration (hours)
                </label>
                <div className="grid grid-cols-4 gap-3">
                  {['1', '2', '4', '8'].map((duration) => (
                    <button
                      key={duration}
                      onClick={() => setFormData({ ...formData, duration })}
                      className={`py-3 rounded-lg font-semibold transition-all ${
                        formData.duration === duration
                          ? 'bg-gradient-to-r from-[var(--neon-green)] to-[var(--neon-cyan)] text-black'
                          : 'bg-[rgba(255,255,255,0.05)] text-gray-300 hover:bg-[rgba(255,255,255,0.08)]'
                      }`}
                    >
                      {duration}h
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 rounded-lg bg-[rgba(0,212,255,0.1)]">
                <input
                  type="checkbox"
                  id="evCharging"
                  checked={formData.evCharging}
                  onChange={(e) => setFormData({ ...formData, evCharging: e.target.checked })}
                  className="w-5 h-5 accent-[var(--neon-cyan)]"
                />
                <label htmlFor="evCharging" className="text-[var(--neon-cyan)] font-medium cursor-pointer">
                  I need EV charging (+$2/hour)
                </label>
              </div>
            </motion.div>
          )}

          {/* Step 3: Vehicle */}
          {step === 3 && (
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-3 mb-6">
                <Car className="w-8 h-8 text-[var(--neon-blue)]" />
                <h2 className="text-2xl font-bold">Select Vehicle</h2>
              </div>

              <div className="space-y-4">
                {vehicles.map((vehicle) => (
                  <motion.div
                    key={vehicle.id}
                    whileHover={{ scale: 1.02 }}
                    onClick={() => setFormData({ ...formData, vehicle: vehicle.id })}
                    className={`p-4 rounded-lg cursor-pointer transition-all ${
                      formData.vehicle === vehicle.id
                        ? 'glow-border bg-[rgba(0,255,136,0.1)]'
                        : 'bg-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.08)]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[var(--neon-green)] to-[var(--neon-cyan)] flex items-center justify-center">
                          <Car className="w-6 h-6 text-black" />
                        </div>
                        <div>
                          <div className="font-semibold">{vehicle.name}</div>
                          <div className="text-sm text-gray-400">{vehicle.plate}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            vehicle.type === 'EV'
                              ? 'bg-[var(--neon-cyan)] bg-opacity-20 text-[var(--neon-cyan)]'
                              : 'bg-gray-600 bg-opacity-20 text-gray-300'
                          }`}
                        >
                          {vehicle.type}
                        </span>
                        {formData.vehicle === vehicle.id && (
                          <CheckCircle className="w-6 h-6 text-[var(--neon-green)]" />
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}

                <button className="w-full p-4 rounded-lg border-2 border-dashed border-gray-600 text-gray-400 hover:border-[var(--neon-green)] hover:text-[var(--neon-green)] transition-all">
                  + Add New Vehicle
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 4: Payment */}
          {step === 4 && (
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-3 mb-6">
                <CreditCard className="w-8 h-8 text-[var(--neon-green)]" />
                <h2 className="text-2xl font-bold">Payment Summary</h2>
              </div>

              <div className="glass-card p-6 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Location</span>
                  <span className="font-semibold">{formData.location || 'Not selected'}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Date & Time</span>
                  <span className="font-semibold">
                    {formData.date && formData.time
                      ? `${formData.date} at ${formData.time}`
                      : 'Not selected'}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Duration</span>
                  <span className="font-semibold">{formData.duration} hours</span>
                </div>
                {formData.evCharging && (
                  <div className="flex justify-between items-center text-[var(--neon-cyan)]">
                    <span>EV Charging</span>
                    <span className="font-semibold">Included</span>
                  </div>
                )}
                <div className="border-t border-[var(--glass-border)] pt-4 mt-4">
                  <div className="flex justify-between items-center text-xl">
                    <span className="font-semibold">Total</span>
                    <span className="text-3xl font-bold neon-text">
                      ${totalAmount}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <label className="block text-sm font-medium mb-2 text-gray-300">
                  Select Payment Method
                </label>
                <div className="grid grid-cols-3 gap-4">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`p-4 rounded-lg transition-all flex flex-col items-center gap-2 ${
                      paymentMethod === 'card' 
                        ? 'bg-gradient-to-r from-[var(--neon-green)] to-[var(--neon-cyan)] text-black' 
                        : 'glass-card text-white hover:glow-border'
                    }`}
                    onClick={() => setPaymentMethod('card')}
                  >
                    <CreditCard className="w-8 h-8" />
                    <span className="font-semibold text-sm">Card</span>
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`p-4 rounded-lg transition-all flex flex-col items-center gap-2 ${
                      paymentMethod === 'upi' 
                        ? 'bg-gradient-to-r from-[var(--neon-green)] to-[var(--neon-cyan)] text-black' 
                        : 'glass-card text-white hover:glow-border'
                    }`}
                    onClick={() => setPaymentMethod('upi')}
                  >
                    <Smartphone className="w-8 h-8" />
                    <span className="font-semibold text-sm">UPI</span>
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`p-4 rounded-lg transition-all flex flex-col items-center gap-2 ${
                      paymentMethod === 'netbanking' 
                        ? 'bg-gradient-to-r from-[var(--neon-green)] to-[var(--neon-cyan)] text-black' 
                        : 'glass-card text-white hover:glow-border'
                    }`}
                    onClick={() => setPaymentMethod('netbanking')}
                  >
                    <Building2 className="w-8 h-8" />
                    <span className="font-semibold text-sm">Net Banking</span>
                  </motion.button>
                </div>

                {/* Payment Forms */}
                <AnimatePresence mode="wait">
                  {paymentMethod === 'card' && (
                    <motion.div
                      key="card"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="space-y-4"
                    >
                      <div>
                        <label className="block text-sm font-medium mb-2 text-gray-300">
                          Card Number
                        </label>
                        <input
                          type="text"
                          placeholder="1234 5678 9012 3456"
                          className="w-full px-4 py-3 rounded-lg bg-[rgba(255,255,255,0.05)] border border-[var(--glass-border)] focus:border-[var(--neon-green)] outline-none text-white placeholder-gray-500"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium mb-2 text-gray-300">
                            Expiry Date
                          </label>
                          <input
                            type="text"
                            placeholder="MM/YY"
                            className="w-full px-4 py-3 rounded-lg bg-[rgba(255,255,255,0.05)] border border-[var(--glass-border)] focus:border-[var(--neon-green)] outline-none text-white placeholder-gray-500"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2 text-gray-300">CVV</label>
                          <input
                            type="text"
                            placeholder="123"
                            className="w-full px-4 py-3 rounded-lg bg-[rgba(255,255,255,0.05)] border border-[var(--glass-border)] focus:border-[var(--neon-green)] outline-none text-white placeholder-gray-500"
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {paymentMethod === 'upi' && (
                    <motion.div
                      key="upi"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="space-y-4"
                    >
                      <div>
                        <label className="block text-sm font-medium mb-2 text-gray-300">
                          UPI ID
                        </label>
                        <input
                          type="text"
                          placeholder="yourname@upi"
                          className="w-full px-4 py-3 rounded-lg bg-[rgba(255,255,255,0.05)] border border-[var(--glass-border)] focus:border-[var(--neon-green)] outline-none text-white placeholder-gray-500"
                        />
                      </div>
                      <div className="glass-card p-4 flex items-center gap-3">
                        <Wallet className="w-5 h-5 text-[var(--neon-cyan)]" />
                        <div className="text-sm text-gray-400">
                          You will receive a payment request on your UPI app
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {paymentMethod === 'netbanking' && (
                    <motion.div
                      key="netbanking"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="space-y-4"
                    >
                      <div>
                        <label className="block text-sm font-medium mb-2 text-gray-300">
                          Select Bank
                        </label>
                        <select className="w-full px-4 py-3 rounded-lg bg-[rgba(255,255,255,0.05)] border border-[var(--glass-border)] focus:border-[var(--neon-green)] outline-none text-white">
                          <option value="">Choose your bank</option>
                          <option value="hdfc">HDFC Bank</option>
                          <option value="icici">ICICI Bank</option>
                          <option value="sbi">State Bank of India</option>
                          <option value="axis">Axis Bank</option>
                          <option value="kotak">Kotak Mahindra Bank</option>
                          <option value="pnb">Punjab National Bank</option>
                        </select>
                      </div>
                      <div className="glass-card p-4 flex items-center gap-3">
                        <Building2 className="w-5 h-5 text-[var(--neon-cyan)]" />
                        <div className="text-sm text-gray-400">
                          You will be redirected to your bank's secure login page
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-4 mt-8">
            {step > 1 && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleBack}
                className="flex-1 glass-card py-3 rounded-full font-semibold"
              >
                Back
              </motion.button>
            )}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={step === 4 ? handleConfirmBooking : handleNext}
              className="flex-1 neon-glow py-3 rounded-full text-black font-semibold"
            >
              {step === 4 ? 'Confirm Booking' : 'Next'}
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
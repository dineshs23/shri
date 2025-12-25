import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const roles = ['Frontend Developer', 'Backend Developer', 'Full Stack Developer', 'Mobile Developer', 'DevOps Engineer', 'Software Engineer', 'UI/UX Developer']

const quotes = [
  "At Skynetic, we build tomorrow's solutions today.",
  "Innovation meets excellence. Welcome to the Skynetic family.",
  "Your journey with Skynetic begins now. Let's create the future together.",
  "Join a team where your code shapes the future. Welcome to Skynetic!"
]

const Signup = () => {
  const [done, setDone] = useState(false)
  const [selectedRole, setSelectedRole] = useState('')
  const [formData, setFormData] = useState({ name: '', email: '', comments: '' })
  const [showRoles, setShowRoles] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (selectedRole && formData.name && formData.email) {
      setDone(true)
    }
  }

  if (done) {   
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 flex items-center justify-center px-4 relative overflow-hidden">
        {/* Animated background elements */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 180],
            opacity: [0.03, 0.06, 0.03]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 left-20 w-96 h-96 bg-black rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [180, 90, 0],
            opacity: [0.03, 0.05, 0.03]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-20 right-20 w-[500px] h-[500px] bg-black rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            x: [-20, 20, -20],
            opacity: [0.02, 0.04, 0.02]
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 w-72 h-72 bg-black rounded-full blur-3xl"
        />

        <motion.div
          initial={{ scale: 0.8, opacity: 0, y: 50 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
          className="max-w-3xl w-full backdrop-blur-2xl bg-white/40 rounded-3xl p-16 shadow-2xl text-center relative z-10 border border-white/60"
          style={{
            boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.08), inset 0 1px 0 0 rgba(255, 255, 255, 0.9)'
          }}
        >
          {/* Glass reflection effect */}
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/60 via-transparent to-transparent pointer-events-none" />
          
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 100 }}
            className="relative mb-8"
          >
            {/* Removed emoji */}
          </motion.div>

          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-6xl font-bold text-black mb-6 drop-shadow-sm"
          >
            Welcome to Skynetic!
          </motion.h1>
          
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="space-y-6"
          >
            <motion.div 
              className="backdrop-blur-sm bg-white/30 rounded-2xl p-6 border border-white/50"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.7 }}
            >
              <p className="text-2xl text-gray-800 italic leading-relaxed font-medium">
                "{quotes[Math.floor(Math.random() * quotes.length)]}"
              </p>
            </motion.div>
            
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.9, duration: 0.8 }}
              className="h-1 bg-gradient-to-r from-transparent via-black to-transparent mx-auto w-48 rounded-full"
            />
            
            <motion.div
              initial={{ scale: 0, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ delay: 1.1, type: "spring", stiffness: 100 }}
              className="pt-4"
            >
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="inline-flex items-center gap-2 backdrop-blur-sm bg-black/90 text-white px-6 py-3 rounded-full text-lg font-semibold border border-white/20"
              >
                <span className="text-green-400">✓</span> Successfully Submitted
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="w-full max-w-4xl"
      >
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Side - Branding */}
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-8"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5, type: "spring", stiffness: 100 }}
            >
              <h1 className="text-7xl font-bold text-black leading-tight mb-4">
                Join the<br />Future
              </h1>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="h-2 bg-black rounded-full"
              />
            </motion.div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="text-2xl text-gray-700 leading-relaxed"
            >
              Become part of something extraordinary. Your journey with Skynetic begins here.
            </motion.p>
          </motion.div>

          {/* Right Side - Form */}
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <form onSubmit={handleSubmit} className="bg-black rounded-3xl p-8 shadow-2xl space-y-6">
              <motion.h2
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="text-3xl font-bold text-white mb-6"
              >
                Get Started
              </motion.h2>
              
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.7 }}
              >
                <input
                  className="w-full bg-white/10 border-2 border-white/20 rounded-xl px-4 py-4 text-white placeholder-white/60 focus:outline-none focus:border-white transition-all duration-300"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required
                />
              </motion.div>
              
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                <input
                  className="w-full bg-white/10 border-2 border-white/20 rounded-xl px-4 py-4 text-white placeholder-white/60 focus:outline-none focus:border-white transition-all duration-300"
                  placeholder="Email Address"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                />
              </motion.div>

              {/* Role Selection */}
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.9 }}
              >
                <motion.button
                  type="button"
                  onClick={() => setShowRoles(!showRoles)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-white/10 border-2 border-white/20 rounded-xl px-4 py-4 text-left text-white/60 focus:outline-none focus:border-white transition-all duration-300 flex justify-between items-center"
                >
                  <span className={selectedRole ? 'text-white' : ''}>
                    {selectedRole || 'Select Your Role'}
                  </span>
                  <motion.span
                    animate={{ rotate: showRoles ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    ▼
                  </motion.span>
                </motion.button>

                <AnimatePresence>
                  {showRoles && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="mt-3 space-y-2 max-h-64 overflow-y-auto custom-scrollbar">
                        {roles.map((role, index) => (
                          <motion.button
                            key={role}
                            type="button"
                            initial={{ x: -20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: index * 0.05 }}
                            whileHover={{ scale: 1.03, x: 5 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => {
                              setSelectedRole(role)
                              setShowRoles(false)
                            }}
                            className={`w-full py-3 px-4 rounded-lg font-medium transition-all duration-300 text-left ${
                              selectedRole === role
                                ? 'bg-white text-black shadow-lg'
                                : 'bg-white/5 text-white/80 hover:bg-white/10 border border-white/10'
                            }`}
                          >
                            {role}
                          </motion.button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
              
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 1 }}
              >
                <textarea
                  className="w-full bg-white/10 border-2 border-white/20 rounded-xl px-4 py-4 h-32 text-white placeholder-white/60 focus:outline-none focus:border-white transition-all duration-300 resize-none"
                  placeholder="Tell us why you want to join... (optional)"
                  value={formData.comments}
                  onChange={(e) => setFormData({...formData, comments: e.target.value})}
                />
              </motion.div>

              <motion.button
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1.1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                disabled={!selectedRole}
                className="w-full bg-white text-black font-bold py-4 rounded-xl hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                Join Skynetic →
              </motion.button>
            </form>
          </motion.div>
        </div>
      </motion.div>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.3);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.5);
        }
      `}</style>
    </div>
  )
}

export default Signup
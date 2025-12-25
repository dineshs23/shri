import { motion } from 'framer-motion'

const features = [
  {
    title: "Lightning Fast Applications",
    description: "Apply to hundreds of jobs in minutes, not hours. Our AI handles the heavy lifting."
  },
  {
    title: "Precision Targeting",
    description: "Smart matching ensures your applications reach the right recruiters every time."
  },
  {
    title: "AI-Powered Optimization",
    description: "Automatically tailor your resume and cover letter for each position."
  },
  {
    title: "Track Your Success",
    description: "Real-time analytics show you exactly how your applications are performing."
  }
]

const Features = () => {
  return (
    <section className="py-24 px-4 bg-white relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-black">
            Features That Work For You
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
AI Powered Matching. Verified Talent. Smart Applications
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, i) => {
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.6, 
                  delay: i * 0.15,
                  ease: "easeOut"
                }}
                whileHover={{ 
                  y: -8,
                  transition: { duration: 0.3 }
                }}
                className="group relative"
              >
                {/* Outer transparent layer */}
                <div className="absolute inset-0 bg-black/5 backdrop-blur-sm rounded-3xl"></div>
                
                {/* Inner transparent layer (card) */}
                <div className="relative h-full bg-white/60 backdrop-blur-xl border border-gray-300/40 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500">
                  
                  {/* Content */}
                  <div className="relative z-10">
                    {/* Title */}
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">
                      {feature.title}
                    </h3>
                    
                    {/* Description */}
                    <p className="text-gray-700 text-lg leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-black text-white text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Start Your Journey
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

export default Features
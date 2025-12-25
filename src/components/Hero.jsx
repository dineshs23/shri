import { motion } from 'framer-motion'
import { fadeUp } from '../animations/motion'

const Hero = () => {
  return (
    <motion.div
      initial="hidden"
      animate="show"  // Changed from whileInView
      variants={fadeUp}
      className="pt-32 flex justify-center"
    >
      <button className="border border-black rounded-full px-4 py-2">
        Job Search Super Charged
      </button>
    </motion.div>
  )
}

export default Hero
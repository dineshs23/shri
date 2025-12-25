import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

const Header = () => {
  const navigate = useNavigate()

  return (
    <header className="fixed top-0 w-full z-50 bg-white/10 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto flex items-center px-8 py-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="font-semibold uppercase"
        >
          Skynetic
        </motion.div>

        <nav className="flex-1 flex justify-center gap-8 text-sm text-black/80">
          {["About", "Product", "Pricing", "Connect"].map((item) => (
            <span key={item} className="hover:text-gray-500 cursor-pointer">
              {item}
            </span>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default Header


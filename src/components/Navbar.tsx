import { motion } from "motion/react";
import { ShoppingCart, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center gap-2"
            >
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <div className="w-4 h-4 bg-white rounded-sm rotate-45"></div>
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-800">FlavorFleet</span>
            </motion.div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-sm font-medium text-primary hover:text-primary-dark transition-colors">Restaurants</a>
            <a href="#" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">How it works</a>
            <a href="#" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">Service Areas</a>
            <div className="w-px h-6 bg-slate-200"></div>
            <button className="relative p-2 text-slate-600 hover:text-primary transition-colors">
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-4 h-4 bg-primary text-white text-[10px] flex items-center justify-center rounded-full">3</span>
            </button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-primary hover:bg-primary-dark text-white px-5 py-2 rounded-full text-sm font-semibold transition-all shadow-sm"
            >
              Sign In
            </motion.button>
          </div>

          {/* Mobile toggle */}
          <div className="md:hidden flex items-center gap-4">
            <button className="p-2 text-secondary">
              <ShoppingCart className="w-6 h-6" />
            </button>
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-secondary"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-b border-gray-100 px-4 pt-2 pb-6 flex flex-col space-y-4"
        >
          <a href="#" className="text-secondary font-medium px-2 py-1">Menu</a>
          <a href="#" className="text-secondary font-medium px-2 py-1">How it works</a>
          <a href="#" className="text-secondary font-medium px-2 py-1">Testimonials</a>
          <button className="bg-primary text-white w-full py-3 rounded-xl font-semibold">
            Order Now
          </button>
        </motion.div>
      )}
    </nav>
  );
}

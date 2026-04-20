import { motion } from "motion/react";
import { Gift, ArrowRight } from "lucide-react";

export default function PromotionBanner() {
  return (
    <section className="relative overflow-hidden bg-primary py-8 sm:py-6">
      {/* Decorative background circle */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-64 h-64 bg-slate-900/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12">
          <motion.div 
            animate={{ 
              rotate: [0, 10, -10, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-primary shadow-lg shadow-black/5"
          >
            <Gift className="w-6 h-6" />
          </motion.div>
          
          <div className="text-center sm:text-left">
            <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight mb-1">
              Limited Time: Free Standard Delivery on all orders!
            </h3>
            <p className="text-white/80 text-sm font-medium">
              Enjoy your favorite meals with zero delivery fees. No minimum spend required.
            </p>
          </div>

          <motion.button 
            whileHover={{ scale: 1.05, x: 5 }}
            whileTap={{ scale: 0.95 }}
            className="bg-slate-900 text-white font-bold px-8 py-3 rounded-xl text-sm flex items-center gap-2 hover:bg-slate-800 transition-all shadow-xl shadow-black/10"
          >
            Order Now <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </section>
  );
}

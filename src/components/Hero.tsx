import { motion, AnimatePresence } from "motion/react";
import { MapPin, Navigation, X, Clock, Loader2 } from "lucide-react";
import { useState, useRef, useEffect } from "react";

export default function Hero() {
  const [address, setAddress] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [isLocating, setIsLocating] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const recentSearches = [
    "123 Gourmet Ave, Food City",
    "Chef's Square, Downtown",
    "Gourmet District, West End"
  ];

  const handleLocate = () => {
    setIsLocating(true);
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setAddress(`Location: ${position.coords.latitude.toFixed(4)}, ${position.coords.longitude.toFixed(4)}`);
          setIsLocating(false);
        },
        () => setIsLocating(false)
      );
    } else {
      setIsLocating(false);
    }
  };

  const handleFindFood = () => {
    if (!address.trim()) return;
    
    setIsSearching(true);
    // Mocking a search delay
    setTimeout(() => {
      setIsSearching(false);
      // Scroll to the next section (Features/Promotion)
      const nextSection = document.getElementById("features-section");
      if (nextSection) {
        nextSection.scrollIntoView({ behavior: "smooth" });
      }
    }, 1500);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <section className="relative pt-32 pb-20 bg-white border-b border-slate-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 leading-tight mb-6 text-display">
              Gourmet meals delivered to your <span className="text-primary">doorstep.</span>
            </h1>
            <p className="text-lg text-slate-600 mb-8 max-w-lg leading-relaxed">
              Experience the finest cuisine from local top-rated chefs. Fast delivery, sustainable packaging, and zero hidden fees.
            </p>
            
            <div className="relative mb-12 max-w-xl" ref={dropdownRef}>
              <div className="flex flex-col sm:flex-row gap-4">
                <div className={`flex-1 flex items-center bg-slate-50 border transition-all rounded-xl px-4 py-4 ${isFocused ? 'border-primary ring-4 ring-primary/5 shadow-sm' : 'border-slate-200'}`}>
                  <MapPin className={`w-5 h-5 mr-3 transition-colors ${isFocused ? 'text-primary' : 'text-slate-400'}`} />
                  <input 
                    type="text" 
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    onFocus={() => setIsFocused(true)}
                    placeholder="Enter your delivery address" 
                    className="bg-transparent border-none outline-none focus:ring-0 text-sm w-full font-medium text-slate-900 placeholder:text-slate-400" 
                  />
                  
                  <div className="flex items-center gap-2">
                    {address && (
                      <button 
                        onClick={() => setAddress("")}
                        className="p-1 hover:bg-slate-200 rounded-full text-slate-400 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                    <button 
                      onClick={handleLocate}
                      disabled={isLocating || isSearching}
                      className={`p-2 rounded-lg transition-all ${isLocating ? 'text-primary' : 'text-slate-500 hover:text-primary hover:bg-primary/5'}`}
                      title="Use current location"
                    >
                      {isLocating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Navigation className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                <button 
                  onClick={handleFindFood}
                  disabled={isSearching || !address.trim()}
                  className="bg-slate-900 hover:bg-slate-800 disabled:bg-slate-400 text-white px-8 py-4 rounded-xl text-sm font-bold transition-all shadow-lg shadow-slate-900/10 active:scale-95 flex items-center justify-center min-w-[140px]"
                >
                  {isSearching ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin mr-2" />
                      Searching...
                    </>
                  ) : (
                    "Find Food"
                  )}
                </button>
              </div>

              {/* Suggestions Dropdown */}
              <AnimatePresence>
                {isFocused && (address.length === 0) && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-0 right-0 mt-2 bg-white border border-slate-100 rounded-2xl shadow-xl z-20 overflow-hidden divide-y divide-slate-50 sm:max-w-md"
                  >
                    <div className="px-4 py-3 bg-slate-50/50">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Recent Searches</p>
                    </div>
                    {recentSearches.map((loc, i) => (
                      <button
                        key={i}
                        onClick={() => {
                          setAddress(loc);
                          setIsFocused(false);
                        }}
                        className="w-full text-left px-4 py-3 hover:bg-slate-50 flex items-center gap-3 transition-colors group"
                      >
                        <Clock className="w-4 h-4 text-slate-400 group-hover:text-primary" />
                        <span className="text-sm text-slate-700 font-medium">{loc}</span>
                      </button>
                    ))}
                    <div className="px-4 py-3 bg-slate-50/50">
                      <p className="text-[10px] font-bold text-primary uppercase tracking-widest cursor-pointer hover:underline">Set home address</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Featured Items - NEW SECTION */}
            <div className="mt-12">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-6">Trending right now</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    name: "Signature Truffle Burger",
                    price: "$18.50",
                    image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?q=80&w=200&h=200&auto=format&fit=crop",
                    rating: 4.9
                  },
                  {
                    name: "Wild Salmon Poke",
                    price: "$16.00",
                    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=200&h=200&auto=format&fit=crop",
                    rating: 4.8
                  }
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    whileHover={{ y: -2 }}
                    className="flex items-center gap-4 bg-white p-3 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all group"
                  >
                    <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-bold text-slate-900 truncate">{item.name}</h4>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-primary font-bold text-xs">{item.price}</span>
                        <span className="text-[10px] text-slate-400">★ {item.rating}</span>
                      </div>
                    </div>
                    <motion.button 
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center hover:bg-primary transition-colors flex-shrink-0"
                    >
                      <span className="text-lg font-light leading-none">+</span>
                    </motion.button>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="ml-auto relative hidden lg:block"
          >
            <div className="w-[450px] h-[340px] bg-slate-100 rounded-2xl overflow-hidden border-4 border-white shadow-xl rotate-3 relative">
              <img 
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800&auto=format&fit=crop" 
                alt="Delicious Food"
                className="w-full h-full object-cover opacity-90"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent pointer-events-none" />
            </div>
            
            <div className="absolute -bottom-4 -left-8 bg-white p-4 rounded-xl shadow-lg border border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent font-bold text-xs">★ 4.9</div>
                <div>
                  <p className="text-xs font-bold text-slate-900">Average Rating</p>
                  <p className="text-[10px] text-slate-500">2k+ Monthly Reviews</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

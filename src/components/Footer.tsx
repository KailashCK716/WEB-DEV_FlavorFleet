import { Facebook, Instagram, Twitter, X, Search, Package, MapPin, Bike, History, User } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export default function Footer() {
  const [showTracker, setShowTracker] = useState(false);
  const [isTracking, setIsTracking] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [view, setView] = useState<"search" | "history">("search");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const pastOrders = [
    { id: "FF-1209", date: "Oct 12, 2023", items: "Truffle Burger, Fries", total: "$24.50", status: "Delivered" },
    { id: "FF-1182", date: "Oct 05, 2023", items: "Salmon Poke Bowl", total: "$19.00", status: "Delivered" },
    { id: "FF-1055", date: "Sep 28, 2023", items: "Margherita Pizza x2", total: "$32.00", status: "Delivered" }
  ];

  const handleLocate = (id?: string) => {
    const idToTrack = id || orderId;
    if (idToTrack.trim()) {
      setOrderId(idToTrack);
      setIsTracking(true);
      setView("search");
    }
  };

  const closeTracker = () => {
    setShowTracker(false);
    setIsTracking(false);
    setOrderId("");
    setView("search");
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
    setView("history");
  };

  return (
    <footer className="bg-slate-900 text-white py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
          <div className="flex items-center gap-8">
            <div className="text-xs">
              <p className="text-slate-400 font-medium uppercase tracking-wider mb-1">Contact Us</p>
              <p className="font-bold text-sm underline decoration-primary underline-offset-4">+44 800 123 4567</p>
            </div>
            <div className="text-xs">
              <p className="text-slate-400 font-medium uppercase tracking-wider mb-1">Business Inquiries</p>
              <p className="font-bold text-sm">partners@flavorfleet.com</p>
            </div>
          </div>
          <div className="flex gap-4">
            <button className="px-6 py-2.5 bg-primary text-white rounded font-bold text-xs uppercase tracking-widest hover:bg-primary-dark transition-colors">
              Order Now
            </button>
            <button className="px-6 py-2.5 bg-white text-slate-900 rounded font-bold text-xs uppercase tracking-widest hover:bg-slate-100 transition-colors">
              Become a Partner
            </button>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-slate-500">
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white transition-colors underline decoration-slate-700 underline-offset-4" onClick={(e) => { e.preventDefault(); setShowTracker(true); }}>
              Track Your Order
            </a>
            <span className="w-1 h-1 bg-slate-700 rounded-full hidden md:block"></span>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Sustainability</a>
          </div>

          <div className="flex items-center gap-5">
            <a href="#" className="hover:text-primary transition-colors">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              <Twitter className="w-4 h-4" />
            </a>
          </div>

          <p className="md:ml-auto">© {new Date().getFullYear()} FlavorFleet. All rights reserved.</p>
        </div>
      </div>

      {/* Tracker Modal */}
      <AnimatePresence>
        {showTracker && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeTracker}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className={`relative w-full ${isTracking ? 'max-w-2xl' : 'max-w-lg'} bg-white rounded-[2.5rem] overflow-hidden text-slate-900 shadow-2xl transition-all duration-500`}
            >
              <button 
                onClick={closeTracker}
                className="absolute top-6 right-6 p-2 text-slate-400 hover:text-slate-900 transition-colors z-[110]"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex flex-col lg:flex-row h-full min-h-[500px]">
                {/* Search/Status Column */}
                <div className={`p-10 ${isTracking ? 'lg:w-[45%]' : 'w-full'}`}>
                  <div className="flex items-center justify-between mb-8">
                    <div className="w-14 h-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center">
                      {view === "history" ? <History className="w-7 h-7" /> : <Package className="w-7 h-7" />}
                    </div>
                    {isLoggedIn && (
                      <div className="flex bg-slate-100 p-1 rounded-xl">
                        <button 
                          onClick={() => { setView("search"); setIsTracking(false); }}
                          className={`px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all ${view === "search" ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}
                        >
                          Track
                        </button>
                        <button 
                          onClick={() => setView("history")}
                          className={`px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all ${view === "history" ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}
                        >
                          History
                        </button>
                      </div>
                    )}
                  </div>

                  {view === "search" ? (
                    <>
                      <h2 className="text-2xl font-extrabold mb-2 text-display">
                        {isTracking ? "Order Progress" : "Track Your Delivery"}
                      </h2>
                      
                      {!isTracking ? (
                        <>
                          <p className="text-slate-500 mb-8 leading-relaxed text-sm">
                            Enter your order ID to see the real-time status of your gourmet meal.
                          </p>

                          <div className="space-y-4">
                            <div className={`relative flex items-center bg-slate-50 border transition-all rounded-xl px-4 py-4 ${orderId ? 'border-primary ring-4 ring-primary/5 shadow-sm' : 'border-slate-200'}`}>
                              <Search className={`absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors ${orderId ? 'text-primary' : 'text-slate-400'}`} />
                              <input 
                                type="text" 
                                value={orderId}
                                onChange={(e) => setOrderId(e.target.value)}
                                placeholder="Order ID (e.g. FF-9821)"
                                className="bg-transparent border-none outline-none focus:ring-0 text-sm w-full pl-8 font-medium"
                              />
                            </div>
                            <button 
                              onClick={() => handleLocate()}
                              className="w-full bg-slate-900 text-white font-bold py-4 rounded-xl hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/10"
                            >
                              Locate Fleet
                            </button>

                            {!isLoggedIn && (
                              <div className="pt-4 mt-4 border-t border-slate-100">
                                <p className="text-xs text-slate-400 mb-4 text-center">Want to see your full order history?</p>
                                <button 
                                  onClick={handleLogin}
                                  className="w-full flex items-center justify-center gap-2 text-primary bg-primary/5 font-bold py-3 rounded-xl hover:bg-primary/10 transition-all border border-primary/10 text-xs uppercase tracking-widest"
                                >
                                  <User className="w-4 h-4" /> Sign in to Account
                                </button>
                              </div>
                            )}
                          </div>
                        </>
                      ) : (
                        <div className="space-y-6">
                          <div className="flex items-center gap-3 bg-slate-50 p-4 rounded-xl border border-slate-100">
                            <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center text-primary font-bold text-xs uppercase tracking-tighter">
                              ID
                            </div>
                            <div>
                              <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Tracking Order</p>
                              <p className="text-sm font-extrabold text-slate-900">{orderId}</p>
                            </div>
                          </div>

                          <div className="space-y-4">
                            <div className="flex items-center gap-4">
                              <div className="w-2 h-2 rounded-full bg-primary" />
                              <div>
                                <p className="text-sm font-bold">Chef is preparing</p>
                                <p className="text-[10px] text-slate-500">10:12 AM</p>
                              </div>
                            </div>
                            <div className="w-px h-6 bg-slate-100 ml-1" />
                            <div className="flex items-center gap-4">
                              <div className="w-2 h-2 rounded-full bg-primary ring-4 ring-primary/20 animate-pulse" />
                              <div>
                                <p className="text-sm font-bold">Fleet is on the way</p>
                                <p className="text-[10px] text-slate-500">Expected in 8 mins</p>
                              </div>
                            </div>
                          </div>

                          <button 
                            onClick={() => setIsTracking(false)}
                            className="w-full bg-slate-100 text-slate-900 font-bold py-3 rounded-xl text-xs uppercase tracking-widest hover:bg-slate-200 transition-all"
                          >
                            New Search
                          </button>
                        </div>
                      )}
                    </>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="space-y-6"
                    >
                      <div>
                        <h2 className="text-2xl font-extrabold mb-1">Order History</h2>
                        <p className="text-xs text-slate-400 font-medium tracking-tight">Viewing your last 3 orders</p>
                      </div>

                      <div className="space-y-3">
                        {pastOrders.map((order) => (
                          <div key={order.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:border-primary/20 transition-all group">
                            <div className="flex justify-between items-start mb-2">
                              <div>
                                <p className="text-xs font-black text-slate-900">{order.id}</p>
                                <p className="text-[10px] text-slate-400 font-bold">{order.date}</p>
                              </div>
                              <span className="text-[9px] px-2 py-0.5 bg-emerald-100 text-emerald-600 rounded-full font-black uppercase tracking-wider">
                                {order.status}
                              </span>
                            </div>
                            <p className="text-xs text-slate-600 mb-4 truncate">{order.items}</p>
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-black text-slate-900">{order.total}</span>
                              <button 
                                onClick={() => handleLocate(order.id)}
                                className="text-[10px] font-black text-primary hover:underline uppercase tracking-widest"
                              >
                                Re-Track
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="pt-2">
                        <button className="w-full bg-slate-900 text-white font-bold py-3 rounded-xl text-xs uppercase tracking-widest hover:bg-slate-800 shadow-md">
                          View Full History
                        </button>
                      </div>
                    </motion.div>
                  )}
                  
                  <div className="mt-8 pt-6 border-t border-slate-100 text-center">
                    <p className="text-xs text-slate-400 font-medium">
                      Need help? <a href="#" className="text-primary font-bold hover:underline">Support Hub</a>
                    </p>
                  </div>
                </div>

                {/* Map Visualization Column (Shared between views or specific) */}
                <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`flex-1 ${isTracking ? 'bg-slate-50' : 'bg-slate-900'} relative min-h-[300px] lg:min-h-0 hidden lg:block`}
                >
                  {isTracking ? (
                    <div className="h-full relative">
                      {/* Live Map Content (Already implemented) */}
                      <div className="absolute inset-0 overflow-hidden">
                        <svg width="100%" height="100%" viewBox="0 0 400 400" className="opacity-40">
                          <path d="M0,100 L400,100 M100,0 L100,400 M300,0 L300,400 M0,300 L400,300" stroke="#CBD5E1" strokeWidth="2" fill="none" />
                          <path d="M50,0 Q150,150 250,50 T350,250" stroke="#94A3B8" strokeWidth="8" fill="none" strokeDasharray="4 8" />
                        </svg>
                      </div>
                      <motion.div className="absolute top-20 right-20 text-slate-900">
                        <MapPin className="w-8 h-8 fill-slate-900 text-white" />
                      </motion.div>
                      <motion.div 
                        className="absolute bottom-20 left-20 text-primary"
                        animate={{ x: [0, 180], y: [0, -120] }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      >
                        <Bike className="w-8 h-8 filter drop-shadow-lg" />
                      </motion.div>
                    </div>
                  ) : (
                    <div className="h-full flex items-center justify-center p-12 text-center">
                      <div className="max-w-xs transition-all">
                        <div className="w-20 h-20 bg-primary/10 text-primary rounded-3xl flex items-center justify-center mx-auto mb-6">
                          <User className="w-10 h-10" />
                        </div>
                        <h3 className="text-xl font-extrabold text-white mb-2">
                          {isLoggedIn ? "Welcome Back!" : "Account Service"}
                        </h3>
                        <p className="text-slate-400 text-sm leading-relaxed mb-6">
                          {isLoggedIn 
                            ? "View your personalized history, saved addresses, and active fleet tracking."
                            : "Login to access your personalized fleet dashboard and reward tier benefits."}
                        </p>
                        {!isLoggedIn && (
                          <button onClick={handleLogin} className="bg-primary text-white font-bold px-8 py-3 rounded-xl text-xs uppercase tracking-widest hover:bg-primary-dark">
                            Sign In
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </motion.div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </footer>
  );
}

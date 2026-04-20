/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import ServiceAreas from "./components/ServiceAreas";
import Reviews from "./components/Reviews";
import Footer from "./components/Footer";
import DeliveryOptions from "./components/DeliveryOptions";
import PromotionBanner from "./components/PromotionBanner";
import { motion } from "motion/react";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        
        {/* Features Row - Integrated into Hero/Features structure */}
        <Features />

        {/* Multi-Section Row (Split Layout like the theme) */}
        <div className="flex flex-col lg:flex-row border-b border-slate-200">
          <ServiceAreas />
          <Reviews />
        </div>

        {/* Clean Stats Section */}
        <section className="py-16 bg-white border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { label: "Daily Deliveries", val: "12K+" },
                { label: "Active Riders", val: "4.5K" },
                { label: "Local Partners", val: "850+" },
                { label: "Rated Cities", val: "24" }
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-3xl font-extrabold text-slate-900 mb-1">{stat.val}</div>
                  <div className="text-slate-500 text-xs font-bold uppercase tracking-widest">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <PromotionBanner />
        <DeliveryOptions />

        {/* Professional Newsletter / CTA */}
        <section className="bg-slate-50 py-24">
          <div className="max-w-xl mx-auto px-4 text-center">
            <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Taste the excellence.</h2>
            <p className="text-slate-600 mb-10 leading-relaxed">
              Join 50,000+ monthly active users enjoying top-tier cuisine delivered with speed and care. Subscribe for exclusive gourmet deals.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <input 
                type="email" 
                placeholder="Enter your professional email" 
                className="bg-white border border-slate-200 rounded-lg px-6 py-3.5 flex-1 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all shadow-sm text-sm"
              />
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-primary text-white font-bold px-8 py-3.5 rounded-lg hover:bg-primary-dark transition-colors shadow-sm text-sm"
              >
                Join FlavorFleet
              </motion.button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}


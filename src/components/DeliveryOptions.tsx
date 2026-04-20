import { motion } from "motion/react";
import { useState } from "react";
import { Clock, Zap, Crown, CheckCircle2 } from "lucide-react";

const deliverySpeeds = [
  {
    id: "standard",
    title: "Standard",
    time: "20-30 min",
    price: "Free",
    description: "Reliable delivery for your everyday cravings.",
    icon: <Clock className="w-6 h-6" />,
    color: "primary"
  },
  {
    id: "express",
    title: "Express",
    time: "15-20 min",
    price: "+$2.99",
    description: "Faster delivery for those extra hungry moments.",
    icon: <Zap className="w-6 h-6" />,
    color: "primary"
  },
  {
    id: "priority",
    title: "Priority",
    time: "10-15 min",
    price: "+$5.99",
    description: "Ultra-fast delivery with top-of-the-queue priority.",
    icon: <Crown className="w-6 h-6" />,
    color: "primary"
  }
];

export default function DeliveryOptions() {
  const [selected, setSelected] = useState("standard");

  return (
    <section className="py-24 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">Choose Your Delivery Speed</h2>
          <p className="text-slate-600">Tailor your delivery experience to your schedule and urgency.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {deliverySpeeds.map((option) => (
            <motion.div
              key={option.id}
              onClick={() => setSelected(option.id)}
              className={`relative cursor-pointer rounded-2xl p-8 border-2 transition-all duration-300 ${
                selected === option.id 
                  ? "border-primary bg-primary/5 shadow-lg shadow-primary/5" 
                  : "border-slate-100 hover:border-slate-200 bg-white"
              }`}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.98 }}
            >
              {selected === option.id && (
                <div className="absolute top-4 right-4 text-primary">
                  <CheckCircle2 className="w-6 h-6 fill-primary text-white" />
                </div>
              )}

              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${
                selected === option.id ? "bg-primary text-white" : "bg-slate-100 text-slate-600"
              }`}>
                {option.icon}
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-1">{option.title}</h3>
              <p className="text-primary font-bold text-sm mb-4">{option.time}</p>
              <p className="text-slate-500 text-sm leading-relaxed mb-6">{option.description}</p>
              
              <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">Adjustment</span>
                <span className={`font-bold ${selected === option.id ? "text-primary" : "text-slate-900"}`}>
                  {option.price}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

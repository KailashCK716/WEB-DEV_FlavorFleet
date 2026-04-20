import { Clock, ShieldCheck, Zap } from "lucide-react";

export default function Features() {
  return (
    <section id="features-section" className="h-24 bg-white hidden md:flex items-center justify-around px-8 border-b border-slate-200">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center">
          <Clock className="w-5 h-5" />
        </div>
        <span className="text-sm font-semibold text-slate-800">20 Min Average Delivery</span>
      </div>
      
      <div className="w-px h-8 bg-slate-200"></div>
      
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center">
          <ShieldCheck className="w-5 h-5" />
        </div>
        <span className="text-sm font-semibold text-slate-800">Certified Safety Standards</span>
      </div>
      
      <div className="w-px h-8 bg-slate-200"></div>
      
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center">
          <Zap className="w-5 h-5" />
        </div>
        <span className="text-sm font-semibold text-slate-800">Zero Plastic Packaging</span>
      </div>
    </section>
  );
}

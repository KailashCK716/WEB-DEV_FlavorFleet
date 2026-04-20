import { Star } from "lucide-react";

const reviews = [
  {
    name: "Adrian Miller",
    comment: "The food arrived piping hot and the presentation was restaurant quality. Best delivery in the city by far!"
  },
  {
    name: "Sasha Kane",
    comment: "Incredible selection of healthy bowls. The 20-minute delivery promise is actually true! Highly recommend."
  },
  {
    name: "Elena Rodriguez",
    comment: "I love how they handle delicate gourmet orders. The packaging is always pristine and sustainable."
  }
];

export default function Reviews() {
  return (
    <section className="w-full lg:w-1/2 p-8 bg-slate-50">
      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">Recent Reviews</h3>
      <div className="space-y-3">
        {reviews.map((review, idx) => (
          <div key={idx} className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold ${
                idx % 2 === 0 ? "bg-indigo-100 text-indigo-700" : "bg-rose-100 text-rose-700"
              }`}>
                {review.name.split(' ').map(n => n[0]).join('')}
              </div>
              <span className="text-xs font-bold text-slate-900">{review.name}</span>
              <div className="ml-auto flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-2.5 h-2.5 fill-accent text-accent" />
                ))}
              </div>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed italic">"{review.comment}"</p>
          </div>
        ))}
      </div>
    </section>
  );
}

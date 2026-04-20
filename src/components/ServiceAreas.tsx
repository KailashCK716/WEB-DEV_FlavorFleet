const areas = [
  { name: "Central London" },
  { name: "Manchester City" },
  { name: "Birmingham Hub" },
  { name: "Bristol West" },
];

export default function ServiceAreas() {
  return (
    <section className="w-full lg:w-1/2 p-8 bg-slate-50 border-r border-slate-200">
      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">Service Coverage</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {areas.map((area, idx) => (
          <div key={idx} className="p-4 bg-white border border-slate-200 rounded-lg flex justify-between items-center shadow-sm">
            <span className="text-sm font-medium text-slate-800">{area.name}</span>
            <span className="w-2.5 h-2.5 rounded-full bg-primary ring-4 ring-primary/10"></span>
          </div>
        ))}
      </div>
      <p className="mt-4 text-xs text-slate-500">Expanding to 12 more locations by end of 2024.</p>
    </section>
  );
}

const tasks = [
  { label: "Draft your lean canvas", done: true },
  { label: "Pick your brand colours", done: true },
  { label: "Practise your 60-second pitch", done: false },
];

export function PhoneMockup() {
  return (
    <div className="relative mx-auto w-[270px] rounded-[44px] border-[10px] border-ink bg-white shadow-[0_30px_60px_-25px_rgba(35,18,18,0.45)]">
      <div className="absolute left-1/2 top-2 h-5 w-24 -translate-x-1/2 rounded-full bg-ink" />
      <div className="overflow-hidden rounded-[34px]">
        <div className="bg-sky px-4 pb-3 pt-9">
          <div className="flex justify-between text-[10px] font-medium">
            <span>9:41</span>
            <span>SIYS</span>
          </div>
          <p className="mt-3 text-xl font-medium">My learning</p>
          <div className="mt-2 flex gap-4 text-[9px] font-bold uppercase tracking-wide">
            <span className="border-b-2 border-ink pb-1">This week</span>
            <span className="text-ink-soft">Units</span>
            <span className="text-ink-soft">Journal</span>
          </div>
        </div>

        <div className="space-y-3 bg-white px-3 py-3">
          <div className="rounded-2xl border border-black/10 p-3">
            <p className="text-[9px] text-ink-soft">Week 3 of 5</p>
            <p className="text-sm font-bold">Plan It: strategy and money</p>
            <div className="mt-2 h-1.5 rounded-full bg-mist">
              <div className="h-1.5 w-3/5 rounded-full bg-purple" />
            </div>
            <p className="mt-1 text-[9px] text-ink-soft">60% complete</p>
          </div>

          <div className="rounded-2xl bg-lilac p-3">
            <p className="text-[11px] font-bold">Tasks for this week</p>
            <ul className="mt-2 space-y-1.5">
              {tasks.map((t) => (
                <li key={t.label} className="flex items-center gap-2 text-[10px]">
                  <span
                    className={`grid h-3.5 w-3.5 place-items-center rounded-full border border-ink text-[8px] ${
                      t.done ? "bg-ink text-white" : ""
                    }`}
                  >
                    {t.done ? "✓" : ""}
                  </span>
                  <span className={t.done ? "text-ink-soft line-through" : ""}>{t.label}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center gap-2 rounded-2xl border border-black/10 p-3">
            <div className="grid h-8 w-8 place-items-center rounded-full bg-purple text-white text-[10px] font-bold">DA</div>
            <div className="text-[10px] leading-tight">
              <p className="font-bold">Mentor check-in</p>
              <p className="text-ink-soft">Thursday, 6:00 pm</p>
            </div>
          </div>
        </div>

        <div className="flex justify-around border-t border-black/10 bg-white py-2.5 text-[9px] text-ink-soft">
          <span>Home</span>
          <span className="font-bold text-ink">Learning</span>
          <span>Journal</span>
          <span>Profile</span>
        </div>
      </div>
    </div>
  );
}

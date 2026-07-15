const stages = [
  { code: "00:00:00:00", title: "الطلب", desc: "العميل يوصف مشروعه" },
  { code: "00:00:04:12", title: "الاختيار", desc: "نطابقه مع أنسب مونتير" },
  { code: "00:00:11:08", title: "التنفيذ", desc: "المونتير ينفذ المشروع" },
  { code: "00:00:18:20", title: "المراجعة", desc: "فريقنا يراجع الجودة" },
  { code: "00:00:23:04", title: "التسليم", desc: "العميل يستلم النسخة النهائية" },
];

export default function EditTimeline() {
  return (
    <div
      className="rounded-xl border border-line bg-panel p-6"
      role="img"
      aria-label="خط سير المشروع من الطلب إلى التسليم، بشكل خط زمني مونتاج"
    >
      {/* ruler */}
      <div className="mb-3 flex justify-between text-[10px] text-paper/30 timecode">
        {stages.map((s) => (
          <span key={s.code}>{s.code}</span>
        ))}
      </div>

      {/* track */}
      <div className="relative flex h-2 w-full items-center rounded-full bg-line/60">
        <div className="h-2 w-full rounded-full bg-gradient-to-l from-amber via-amber/60 to-record/70" />
      </div>

      {/* clips */}
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-5">
        {stages.map((s, i) => (
          <div key={s.title} className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <span
                className="h-2 w-2 shrink-0 rounded-full bg-amber"
                aria-hidden
              />
              <span className="text-xs font-bold text-paper/40 timecode">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <p className="font-display text-sm font-bold text-paper">
              {s.title}
            </p>
            <p className="text-xs leading-relaxed text-paper/50">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

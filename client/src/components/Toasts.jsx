const TONE_STYLES = {
  info: {
    container: 'bg-slate-900/90 border-white/20 text-white',
    badge: 'bg-amber-500/20 text-amber-400',
    icon: 'fa-circle-info',
  },
  warn: {
    container: 'bg-amber-600/95 border-amber-300/40 text-white',
    badge: 'bg-white/20 text-white',
    icon: 'fa-triangle-exclamation',
  },
  error: {
    container: 'bg-rose-600/95 border-rose-300/40 text-white',
    badge: 'bg-white/20 text-white',
    icon: 'fa-circle-exclamation',
  },
  ok: {
    container: 'bg-emerald-600/95 border-emerald-300/40 text-white',
    badge: 'bg-white/20 text-white',
    icon: 'fa-circle-check',
  },
};

export default function Toasts({ toasts, dismiss }) {
  if (!toasts.length) return null;

  return (
    <div
      className="fixed top-4 right-4 z-50 space-y-2.5 w-80 max-w-[90vw]"
      aria-live="polite"
    >
      {toasts.map((t) => {
        const style = TONE_STYLES[t.kind] || TONE_STYLES.info;

        return (
          <div
            key={t.id}
            className={`${style.container} backdrop-blur-xl border text-xs sm:text-sm font-medium rounded-2xl shadow-[0_12px_32px_rgba(0,0,0,0.28)] px-4 py-3 flex items-center gap-3 transition-all`}
          >
            <span
              className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-xs ${style.badge}`}
            >
              <i className={`fa-solid ${style.icon}`} />
            </span>

            <span className="flex-1 leading-snug">{t.text}</span>

            <button
              type="button"
              onClick={() => dismiss(t.id)}
              className="w-6 h-6 rounded-full hover:bg-white/15 flex items-center justify-center opacity-80 hover:opacity-100 transition shrink-0 cursor-pointer"
              aria-label="Dismiss"
            >
              <i className="fa-solid fa-xmark text-xs" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
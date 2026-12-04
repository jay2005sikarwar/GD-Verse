export default function ConfirmModal({
  open,
  title,
  body,
  confirmLabel = 'Confirm',
  danger,
  onConfirm,
  onCancel,
}) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="rounded-[28px] bg-white/95 backdrop-blur-xl border border-white shadow-[0_24px_60px_rgba(0,0,0,0.35)] max-w-sm w-full p-6 sm:p-7 text-gray-800">
        <div className="flex items-start gap-3.5 mb-3">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${danger
                ? 'bg-rose-500/15 text-rose-600'
                : 'bg-amber-500/15 text-amber-600'
              }`}
          >
            <i
              className={`fa-solid ${danger ? 'fa-triangle-exclamation' : 'fa-circle-question'
                }`}
            />
          </div>
          <div>
            <h3 className="font-heading text-lg font-extrabold text-gray-900 leading-snug">
              {title}
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 mt-1.5 leading-relaxed">
              {body}
            </p>
          </div>
        </div>

        <div className="flex justify-end gap-2.5 mt-6">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2.5 rounded-full border border-gray-300 text-gray-700 hover:bg-gray-100 text-xs sm:text-sm font-semibold transition cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`px-5 py-2.5 rounded-full text-white text-xs sm:text-sm font-semibold shadow-md transition flex items-center gap-2 cursor-pointer ${danger
                ? 'bg-rose-600 hover:bg-rose-700 shadow-rose-500/25'
                : 'bg-amber-500 hover:bg-amber-600 shadow-amber-500/25'
              }`}
          >
            <i
              className={`fa-solid ${danger ? 'fa-right-from-bracket' : 'fa-check'
                } text-xs`}
            />
            <span>{confirmLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
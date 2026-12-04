export default function Controls({ micOn, videoOn, hasVideo, onToggleMic, onToggleVideo, onLeave }) {
  const on = 'bg-emerald-500/15 text-emerald-700 hover:bg-emerald-500/25 border border-emerald-400/50';
  const off = 'bg-rose-500/15 text-rose-700 hover:bg-rose-500/25 border border-rose-400/50';

  return (
    <div className="grid grid-cols-3 gap-2.5">
      <button
        type="button"
        onClick={onToggleMic}
        className={`py-3 px-3 rounded-full text-xs sm:text-sm font-semibold transition flex items-center justify-center gap-2 cursor-pointer ${micOn ? on : off
          }`}
      >
        <i className={`fa-solid ${micOn ? 'fa-microphone' : 'fa-microphone-slash'}`} />
        <span>{micOn ? 'Mic On' : 'Mic Off'}</span>
      </button>

      <button
        type="button"
        onClick={onToggleVideo}
        disabled={!hasVideo}
        title={hasVideo ? '' : 'No camera detected'}
        className={`py-3 px-3 rounded-full text-xs sm:text-sm font-semibold transition flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer ${videoOn ? on : off
          }`}
      >
        <i className={`fa-solid ${videoOn ? 'fa-video' : 'fa-video-slash'}`} />
        <span>{videoOn ? 'Cam On' : 'Cam Off'}</span>
      </button>

      <button
        type="button"
        onClick={onLeave}
        className="py-3 px-3 rounded-full text-xs sm:text-sm font-semibold bg-rose-600 hover:bg-rose-700 text-white shadow-sm transition flex items-center justify-center gap-2 cursor-pointer"
      >
        <i className="fa-solid fa-right-from-bracket" />
        <span>Leave</span>
      </button>
    </div>
  );
}
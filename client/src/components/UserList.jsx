const fmt = (ms) => {
  const s = Math.round((ms || 0) / 1000);
  return s >= 60 ? `${Math.floor(s / 60)}m ${s % 60}s` : `${s}s`;
};

export default function UserList({ users, contributions = [], selfClientId }) {
  if (!users.length) {
    return (
      <div className="rounded-xl bg-gray-50 border border-gray-200/70 py-5 px-3 text-center">
        <i className="fa-solid fa-user-clock text-gray-400 text-base mb-1.5" />
        <p className="text-xs font-medium text-gray-500">No participants yet</p>
      </div>
    );
  }

  const stat = (id) => contributions.find((c) => c.clientId === id);

  return (
    <ul className="space-y-2.5">
      {users.map((u) => {
        const c = stat(u.clientId);
        const isSelf = u.clientId === selfClientId;
        const initial = (u.name || '?').trim().charAt(0).toUpperCase();

        return (
          <li
            key={u.clientId}
            className={`rounded-2xl p-3 border transition ${u.speaking
                ? 'bg-emerald-500/[0.08] border-emerald-400/50 shadow-sm'
                : isSelf
                  ? 'bg-amber-500/[0.06] border-amber-500/20'
                  : 'bg-gray-50/80 border-gray-200/70'
              }`}
          >
            <div className="flex items-center justify-between gap-2.5">
              {/* Avatar + Name + Badges */}
              <div className="flex items-center gap-2.5 min-w-0">
                <div
                  className={`w-8 h-8 rounded-full font-heading font-extrabold text-xs flex items-center justify-center shrink-0 ${u.speaking
                      ? 'bg-emerald-500 text-white ring-2 ring-emerald-300'
                      : isSelf
                        ? 'bg-amber-500 text-white'
                        : 'bg-gray-200 text-gray-700'
                    }`}
                >
                  {initial}
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="font-heading text-xs sm:text-sm font-bold text-gray-900 truncate">
                      {u.name}
                    </span>

                    {isSelf && (
                      <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded-full bg-amber-500/15 text-amber-700">
                        You
                      </span>
                    )}

                    {u.isHost && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide bg-amber-500 text-white px-2 py-0.5 rounded-full">
                        <i className="fa-solid fa-crown text-[8px]" />
                        <span>Host</span>
                      </span>
                    )}
                  </div>

                  {/* Speaking Time or Reconnecting Subtext */}
                  <div className="flex items-center gap-2 mt-0.5 text-[11px]">
                    {!u.connected ? (
                      <span className="text-amber-600 font-semibold flex items-center gap-1">
                        <i className="fa-solid fa-spinner fa-spin text-[9px]" />
                        <span>Reconnecting...</span>
                      </span>
                    ) : u.speaking ? (
                      <span className="text-emerald-600 font-bold flex items-center gap-1 animate-pulse">
                        <i className="fa-solid fa-waveform-lines text-[10px]" />
                        <span>Speaking now</span>
                      </span>
                    ) : c && c.speakingMs > 0 ? (
                      <span className="text-gray-500 font-medium flex items-center gap-1">
                        <i className="fa-regular fa-clock text-[10px] text-amber-500" />
                        <span>Spoke {fmt(c.speakingMs)}</span>
                      </span>
                    ) : (
                      <span className="text-gray-400">Ready</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Mic & Camera Status Pills */}
              <div className="flex items-center gap-1.5 shrink-0">
                <span
                  title={u.mic ? 'Microphone on' : 'Microphone muted'}
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs ${u.mic
                      ? 'bg-emerald-500/15 text-emerald-600'
                      : 'bg-rose-500/15 text-rose-600'
                    }`}
                >
                  <i className={`fa-solid ${u.mic ? 'fa-microphone' : 'fa-microphone-slash'}`} />
                </span>

                <span
                  title={u.video ? 'Camera on' : 'Camera off'}
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs ${u.video
                      ? 'bg-emerald-500/15 text-emerald-600'
                      : 'bg-gray-200/80 text-gray-400'
                    }`}
                >
                  <i className={`fa-solid ${u.video ? 'fa-video' : 'fa-video-slash'}`} />
                </span>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
import { useEffect, useRef } from 'react';

function Tile({ stream, name, muted, mic, video, speaking, isSelf }) {
  const ref = useRef(null);

  useEffect(() => {
    if (ref.current && ref.current.srcObject !== stream) {
      ref.current.srcObject = stream || null;
    }
  }, [stream]);

  const showVideo = !!stream && video !== false;
  const initial = (name || '?').trim().charAt(0).toUpperCase();

  return (
    <div
      className={`relative bg-slate-900 rounded-2xl overflow-hidden aspect-video transition-all duration-300 shadow-md ${speaking
          ? 'ring-4 ring-emerald-400 shadow-lg shadow-emerald-500/25'
          : 'ring-1 ring-black/15'
        }`}
    >
      {/* The element stays mounted even with video off so remote audio keeps playing. */}
      <video
        ref={ref}
        autoPlay
        playsInline
        muted={muted}
        className={`w-full h-full object-cover ${isSelf ? '-scale-x-100' : ''} ${showVideo ? '' : 'invisible'
          }`}
      />

      {/* Camera-Off Avatar Placeholder */}
      {!showVideo && (
        <div className="absolute inset-0 bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 flex flex-col items-center justify-center gap-2">
          <div
            className={`w-16 h-16 rounded-full font-heading text-2xl font-extrabold text-white flex items-center justify-center shadow-lg ${speaking
                ? 'bg-gradient-to-br from-emerald-500 to-teal-500 ring-4 ring-emerald-400/40'
                : 'bg-gradient-to-br from-amber-500 to-orange-500 shadow-amber-500/25'
              }`}
          >
            {initial}
          </div>
          <span className="text-[11px] font-medium text-white/50 flex items-center gap-1.5">
            <i className="fa-solid fa-video-slash text-[10px]" />
            <span>Camera off</span>
          </span>
        </div>
      )}

      {/* Top-Right Live Speaking Badge */}
      {speaking && (
        <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-emerald-500/90 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-md">
          <i className="fa-solid fa-circle text-[6px] animate-ping" />
          <span>Speaking</span>
        </div>
      )}

      {/* Bottom Frosted Nameplate & Mic Status */}
      <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent px-3.5 py-2.5 flex items-center justify-between gap-2 text-white">
        <div className="flex items-center gap-2 min-w-0">
          <span className="font-heading text-xs sm:text-sm font-bold truncate drop-shadow-sm">
            {name}
          </span>
          {isSelf && (
            <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-amber-500 text-white shrink-0">
              You
            </span>
          )}
        </div>

        <span
          title={mic === false ? 'Microphone muted' : 'Microphone active'}
          className={`w-7 h-7 rounded-full flex items-center justify-center text-xs shrink-0 backdrop-blur-md border ${mic === false
              ? 'bg-rose-500/85 border-rose-300/40 text-white'
              : speaking
                ? 'bg-emerald-500/85 border-emerald-300/40 text-white'
                : 'bg-white/20 border-white/25 text-white'
            }`}
        >
          <i className={`fa-solid ${mic === false ? 'fa-microphone-slash' : 'fa-microphone'}`} />
        </span>
      </div>
    </div>
  );
}

export default function VideoGrid({
  localStream,
  self,
  participants,
  remoteStreams,
  micOn,
  videoOn,
  speakingSelf,
}) {
  const others = participants.filter((p) => p.clientId !== self?.clientId && p.connected);

  return (
    <div className="grid gap-3.5 grid-cols-1 sm:grid-cols-2 xl:grid-cols-3">
      <Tile
        stream={localStream}
        name={self?.name || 'You'}
        muted
        isSelf
        mic={micOn}
        video={videoOn}
        speaking={speakingSelf}
      />
      {others.map((p) => (
        <Tile
          key={p.socketId}
          stream={remoteStreams.get(p.socketId)}
          name={p.name}
          mic={p.mic}
          video={p.video}
          speaking={p.speaking}
        />
      ))}
    </div>
  );
}
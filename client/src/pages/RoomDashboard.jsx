import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate, useParams, Link } from 'react-router-dom';
import { toast as notify } from 'react-toastify';
import useLocalMedia from '../hooks/useLocalMedia';
import useRoomSocket from '../hooks/useRoomSocket';
import useWebRTC from '../hooks/useWebRTC';
import useVoiceActivity from '../hooks/useVoiceActivity';
import useRecorder from '../hooks/useRecorder';
import useCountdown from '../hooks/useCountdown';
import { getClientId, getSavedName } from '../utils/identity';
import VideoGrid from '../components/VideoGrid';
import PhasePanel from '../components/PhasePanel';
import Controls from '../components/Controls';
import UserList from '../components/UserList';
import ContributionPie from '../components/ContributionPie';
import AnalysisReport from '../components/AnalysisReport';
import ConfirmModal from '../components/ConfirmModal';

export default function RoomDashboard() {
  const { id: roomId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const clientId = useMemo(() => getClientId(), []);
  const name = location.state?.name || getSavedName();

  const [micOn, setMicOn] = useState(true);
  const [videoOn, setVideoOn] = useState(true);
  const micRef = useRef(true);
  const [confirm, setConfirm] = useState(null); // 'end' | 'leave' | null
  const [slow, setSlow] = useState(false);

  const toast = useCallback((kind, text) => {
    if (kind === 'ok') notify.success(text);
    else if (kind === 'warn') notify.warning(text);
    else if (kind === 'error') notify.error(text);
    else notify.info(text);
  }, []);

  // No name (opened a shared link directly)? Ask for it on the join page.
  useEffect(() => {
    if (!name) navigate(`/join?room=${roomId}`, { replace: true });
  }, [name, roomId, navigate]);

  const media = useLocalMedia();
  const ready = !!name && (media.status === 'ready' || media.status === 'skipped');
  const rs = useRoomSocket({ roomId, clientId, name, ready });
  const { state, participants, contributions, offset, joined, error, emit } = rs;

  const remoteStreams = useWebRTC({
    socket: rs.socket,
    localStream: media.stream,
    joined,
    joinCount: rs.joinCount,
  });

  const phase = state?.phase;
  const inDiscussion = phase === 'discussion';
  const isHost = !!state && state.hostClientId === clientId;
  const hostName = participants.find((p) => p.isHost)?.name;
  const self = joined?.self;

  const speaking = useVoiceActivity(media.stream, {
    enabled: inDiscussion && ready,
    micOn: micRef,
    onStart: () => emit('start-speaking'),
    onStop: () => emit('stop-speaking'),
  });
  const rec = useRecorder(media.stream, inDiscussion, state?.sessionId);

  // --- warnings at 60 s and 10 s (derived from the shared deadline) ---
  const discLeft = useCountdown(inDiscussion ? state.discussionEndsAt : null, offset);
  const warned = useRef({});
  useEffect(() => {
    if (!inDiscussion || discLeft == null || !state?.sessionId) return;
    const key = state.sessionId;
    const w = (warned.current[key] ||= {});
    if (discLeft <= 60 && discLeft > 10 && !w.m) {
      w.m = true;
      toast('warn', 'One minute left. Start wrapping up.');
    }
    if (discLeft <= 10 && discLeft > 0 && !w.s) {
      w.s = true;
      toast('error', '10 seconds left!');
    }
  }, [discLeft, inDiscussion, state?.sessionId, toast]);

  // --- errors, phase changes, slow connection hints ---
  useEffect(() => {
    if (error && error.code !== 'ROOM_NOT_FOUND') {
      toast('error', error.message);
      rs.clearError();
    }
  }, [error, toast, rs]);

  const prevPhase = useRef(null);
  useEffect(() => {
    if (!phase || prevPhase.current === phase) {
      prevPhase.current = phase;
      return;
    }
    if (phase === 'prep') toast('info', 'Topic announced. Prepare your thoughts - no speaking yet.');
    if (phase === 'discussion') toast('ok', 'Discussion started. Your microphone is being recorded.');
    if (phase === 'ended') toast('info', 'Discussion over. Generating your report...');
    prevPhase.current = phase;
  }, [phase, toast]);

  useEffect(() => {
    if (joined || !ready) return undefined;
    const t = setTimeout(() => setSlow(true), 8000);
    return () => clearTimeout(t);
  }, [joined, ready]);

  const toggleMic = () => {
    const next = !micOn;
    setMicOn(next);
    micRef.current = next;
    media.setEnabled('audio', next);
    emit('toggle-media', { mic: next });
  };

  const toggleVideo = () => {
    const next = !videoOn;
    setVideoOn(next);
    media.setEnabled('video', next);
    emit('toggle-media', { video: next });
  };

  const leave = () => navigate('/');

  // ----- blocking states -----
  if (!name) return null;

  if (error?.code === 'ROOM_NOT_FOUND') {
    return (
      <div
        className="min-h-screen w-full bg-cover bg-center bg-no-repeat flex items-center justify-center p-4 relative"
        style={{ backgroundImage: `url('/gd-bg.jpg')` }}
      >
        <div className="absolute inset-0 bg-slate-900/45 backdrop-blur-[2px]" />
        <div className="relative z-10 rounded-[28px] bg-white/25 backdrop-blur-xl border border-white/40 shadow-2xl p-8 max-w-md w-full text-center text-white">
          <div className="w-12 h-12 rounded-full bg-rose-500/25 border border-rose-300/40 text-rose-200 flex items-center justify-center mx-auto mb-4">
            <i className="fa-solid fa-circle-exclamation text-xl" />
          </div>
          <h1 className="font-heading text-2xl font-extrabold mb-2">Room not found</h1>
          <p className="text-sm text-white/85 mb-6">{error.message}</p>
          <Link
            to="/join"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold shadow-lg transition"
          >
            <i className="fa-solid fa-arrow-left text-xs" />
            <span>Try another code</span>
          </Link>
        </div>
      </div>
    );
  }

  if (media.status === 'denied') {
    return (
      <div
        className="min-h-screen w-full bg-cover bg-center bg-no-repeat flex items-center justify-center p-4 relative"
        style={{ backgroundImage: `url('/gd-bg.jpg')` }}
      >
        <div className="absolute inset-0 bg-slate-900/45 backdrop-blur-[2px]" />
        <div className="relative z-10 rounded-[28px] bg-white/25 backdrop-blur-xl border border-white/40 shadow-2xl p-8 max-w-md w-full text-center text-white">
          <div className="w-12 h-12 rounded-full bg-amber-500/25 border border-amber-300/40 text-amber-300 flex items-center justify-center mx-auto mb-4">
            <i className="fa-solid fa-microphone-slash text-xl" />
          </div>
          <h1 className="font-heading text-2xl font-extrabold mb-2">We need your microphone</h1>
          <p className="text-sm text-white/85 mb-6">{media.error}</p>
          <div className="flex flex-col gap-3">
            <button
              type="button"
              onClick={media.retry}
              className="w-full bg-amber-500 hover:bg-amber-600 text-white py-3 px-5 rounded-full font-semibold text-sm shadow-lg transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <i className="fa-solid fa-rotate-right text-xs" />
              <span>Try again</span>
            </button>
            <button
              type="button"
              onClick={media.skip}
              className="text-xs text-white/80 hover:text-white underline cursor-pointer"
            >
              Continue without a microphone (no report for you)
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (media.status === 'loading') {
    return (
      <div
        className="min-h-screen w-full bg-cover bg-center bg-no-repeat flex items-center justify-center p-4 relative"
        style={{ backgroundImage: `url('/gd-bg.jpg')` }}
      >
        <div className="absolute inset-0 bg-slate-900/45 backdrop-blur-[2px]" />
        <div className="relative z-10 rounded-[28px] bg-white/25 backdrop-blur-xl border border-white/40 shadow-2xl px-8 py-6 text-white flex items-center gap-3.5">
          <i className="fa-solid fa-spinner fa-spin text-amber-400 text-lg" />
          <span className="font-medium text-sm">Requesting camera and microphone...</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen w-full bg-cover bg-center bg-no-repeat p-3 sm:p-6 relative overflow-x-hidden"
      style={{ backgroundImage: `url('/gd-bg.jpg')` }}
    >
      {/* Background overlay */}
      <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-[2px] pointer-events-none" />

      <ConfirmModal
        open={confirm === 'end'}
        danger
        title="End the discussion now?"
        body="Everyone's recording stops and reports start generating."
        confirmLabel="End discussion"
        onCancel={() => setConfirm(null)}
        onConfirm={() => {
          emit('end-discussion');
          setConfirm(null);
        }}
      />
      <ConfirmModal
        open={confirm === 'leave'}
        danger
        title="Leave the room?"
        body={
          inDiscussion
            ? 'The discussion is still running. If you leave now your recording is discarded and you will not get a report.'
            : 'You can rejoin with the same room code.'
        }
        confirmLabel="Leave"
        onCancel={() => setConfirm(null)}
        onConfirm={leave}
      />

      {/* Main Frosted Glass Workspace */}
      <div className="relative z-10 max-w-7xl mx-auto rounded-[32px] bg-white/25 backdrop-blur-xl border border-white/40 shadow-[0_24px_60px_rgba(0,0,0,0.28)] p-4 sm:p-7 space-y-5">

        {/* Top Room Header */}
        <header className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-white/20 text-white">
          <div className="flex items-center gap-3.5">
            <div
              onClick={() => setConfirm('leave')}
              className="flex items-center gap-2.5 cursor-pointer"
              title="Back to Home"
            >
              <div className="w-9 h-9 rounded-full bg-amber-500 flex items-center justify-center shadow-md">
                <i className="fa-solid fa-comments text-white text-sm" />
              </div>
              <span className="font-heading text-xl font-extrabold tracking-tight drop-shadow-sm">
                GD<span className="text-amber-400">Verse</span>
              </span>
            </div>

            <span className="text-white/30">|</span>

            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(roomId);
                toast('ok', 'Room code copied to clipboard!');
              }}
              className="font-mono tracking-widest text-xs sm:text-sm font-bold bg-white/20 hover:bg-white/30 border border-white/35 px-3.5 py-1.5 rounded-full text-white flex items-center gap-2 transition cursor-pointer"
              title="Click to copy the room code"
            >
              <i className="fa-solid fa-key text-amber-300 text-xs" />
              <span>{roomId}</span>
              <i className="fa-regular fa-copy text-white/75 text-xs" />
            </button>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium px-3.5 py-1.5 rounded-full bg-white/15 border border-white/25 text-white/90">
              <i className="fa-regular fa-user text-amber-300 text-[11px]" />
              <span>{self?.name || name}</span>
            </span>

            <span
              className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-1.5 rounded-full border ${rs.connected && joined
                ? 'bg-emerald-500/25 border-emerald-300/40 text-emerald-100'
                : 'bg-amber-500/25 border-amber-300/40 text-amber-100'
                }`}
            >
              <i
                className={`fa-solid fa-circle text-[7px] ${rs.connected && joined ? 'text-emerald-400' : 'text-amber-400 animate-pulse'
                  }`}
              />
              <span>{rs.connected && joined ? 'Connected' : 'Connecting...'}</span>
            </span>
          </div>
        </header>

        {/* Status Banners */}
        {!joined && (
          <div className="rounded-2xl bg-amber-500/25 backdrop-blur-md border border-amber-300/40 text-white px-4 py-3 text-xs sm:text-sm font-medium flex items-center gap-2.5">
            <i className="fa-solid fa-spinner fa-spin text-amber-300" />
            <span>
              Connecting to the room
              {slow ? '. The server may be waking up (free hosting) - this can take up to a minute.' : '...'}
            </span>
          </div>
        )}

        {media.status === 'skipped' && (
          <div className="rounded-2xl bg-amber-500/25 backdrop-blur-md border border-amber-300/40 text-white px-4 py-3 text-xs sm:text-sm font-medium flex items-center gap-2.5">
            <i className="fa-solid fa-microphone-slash text-amber-300" />
            <span>You joined without a microphone: you can watch, but nothing is recorded for you.</span>
          </div>
        )}

        {rec.error && (
          <div
            role="alert"
            className="rounded-2xl bg-red-500/80 backdrop-blur-md border border-red-300/50 text-white px-4 py-3 text-xs sm:text-sm font-medium flex items-center gap-2.5"
          >
            <i className="fa-solid fa-circle-exclamation" />
            <span>{rec.error}</span>
          </div>
        )}

        {/* Phase & Topic Control Card */}
        {state && (
          <div className="rounded-2xl bg-white/90 text-gray-800 shadow-lg overflow-hidden">
            <PhasePanel
              state={state}
              offset={offset}
              isHost={isHost}
              hostName={hostName}
              onConfigure={(c) => emit('configure', c)}
              onStart={(customTopic) => emit('start-gd', { customTopic })}
              onEnd={() => (phase === 'discussion' ? setConfirm('end') : emit('end-discussion'))}
              onReset={() => emit('reset-round')}
            />
          </div>
        )}

        {/* Video Stage & Sidebar */}
        <div className="grid lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 rounded-2xl bg-white/90 p-3 sm:p-4 shadow-lg">
            <VideoGrid
              localStream={media.stream}
              self={self ? { ...self, name: self.name } : { name }}
              participants={participants}
              remoteStreams={remoteStreams}
              micOn={micOn}
              videoOn={videoOn && media.hasVideo}
              speakingSelf={speaking}
            />
          </div>

          <aside className="space-y-4">
            <div className="rounded-2xl bg-white/90 text-gray-800 shadow-lg p-4">
              <Controls
                micOn={micOn}
                videoOn={videoOn}
                hasVideo={media.hasVideo}
                onToggleMic={toggleMic}
                onToggleVideo={toggleVideo}
                onLeave={() => setConfirm('leave')}
              />
            </div>

            <div className="rounded-2xl bg-white/90 text-gray-800 shadow-lg p-4">
              <h3 className="font-heading text-sm font-bold text-gray-900 mb-3 flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <i className="fa-solid fa-users text-amber-500" />
                  <span>Participants</span>
                </span>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-600">
                  {participants.length}
                </span>
              </h3>
              <UserList users={participants} contributions={contributions} selfClientId={clientId} />
            </div>

            {(phase === 'discussion' || phase === 'ended') && (
              <div className="rounded-2xl bg-white/90 text-gray-800 shadow-lg p-4">
                <h3 className="font-heading text-sm font-bold text-gray-900 mb-2 flex items-center gap-2">
                  <i className="fa-solid fa-chart-pie text-amber-500" />
                  <span>Talk-Time Share</span>
                </h3>
                <ContributionPie data={contributions} />
              </div>
            )}
          </aside>
        </div>

        {/* Post-Session AI Report */}
        {phase === 'ended' && state.sessionId && (
          <div className="rounded-2xl bg-white/95 text-gray-800 shadow-xl p-4 sm:p-6">
            <AnalysisReport
              key={state.sessionId}
              sessionId={state.sessionId}
              clientId={clientId}
              userName={self?.name || name}
              roomId={roomId}
              blob={rec.result?.blob}
              ext={rec.result?.ext}
              noRecording="No recording was captured on this device (you joined after the discussion or without a microphone), so only the group comparison is shown."
            />
          </div>
        )}
      </div>
    </div>
  );
}
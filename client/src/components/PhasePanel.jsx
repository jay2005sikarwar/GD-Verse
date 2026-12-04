import { useState } from 'react';
import useCountdown, { formatClock } from '../hooks/useCountdown';

const PREP = [30, 60, 90];
const DISC = [180, 300, 600, 900];

export default function PhasePanel({ state, offset, isHost, hostName, onConfigure, onStart, onEnd, onReset }) {
  const [custom, setCustom] = useState('');
  const prepLeft = useCountdown(state.phase === 'prep' ? state.prepEndsAt : null, offset);
  const discLeft = useCountdown(state.phase === 'discussion' ? state.discussionEndsAt : null, offset);

  const left = state.phase === 'prep' ? prepLeft : discLeft;
  const urgent = state.phase === 'discussion' && discLeft != null && discLeft <= 10;
  const warn = state.phase === 'discussion' && discLeft != null && discLeft <= 60;

  const sel =
    'border border-gray-200 rounded-2xl px-3.5 py-2.5 text-sm font-medium text-gray-800 bg-gray-50/80 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-400 disabled:bg-gray-100 disabled:text-gray-400 transition';

  if (state.phase === 'lobby') {
    return (
      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h2 className="font-heading font-extrabold text-gray-900 text-lg flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-amber-500/15 text-amber-600 flex items-center justify-center text-sm">
              <i className="fa-solid fa-door-open" />
            </span>
            <span>Session Lobby</span>
          </h2>

          <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-amber-500/15 text-amber-700 border border-amber-500/25">
            <i className={`fa-solid ${isHost ? 'fa-crown' : 'fa-user-tie'} text-[11px]`} />
            <span>{isHost ? 'You are the host' : `Host: ${hostName || '...'}`}</span>
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-4">
          <label className="text-xs font-semibold text-gray-600 flex flex-col gap-1.5">
            <span className="flex items-center gap-1.5">
              <i className="fa-regular fa-clock text-amber-500" />
              <span>Preparation Time</span>
            </span>
            <select
              className={sel}
              disabled={!isHost}
              value={state.prepSec}
              onChange={(e) => onConfigure({ prepSec: Number(e.target.value) })}
            >
              {PREP.map((s) => (
                <option key={s} value={s}>
                  {s} seconds
                </option>
              ))}
            </select>
          </label>

          <label className="text-xs font-semibold text-gray-600 flex flex-col gap-1.5">
            <span className="flex items-center gap-1.5">
              <i className="fa-solid fa-stopwatch text-amber-500" />
              <span>Discussion Duration</span>
            </span>
            <select
              className={sel}
              disabled={!isHost}
              value={state.discussionSec}
              onChange={(e) => onConfigure({ discussionSec: Number(e.target.value) })}
            >
              {DISC.map((s) => (
                <option key={s} value={s}>
                  {s / 60} minutes
                </option>
              ))}
            </select>
          </label>
        </div>

        {isHost ? (
          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <div className="relative flex-1">
              <i className="fa-solid fa-lightbulb absolute left-4 top-1/2 -translate-y-1/2 text-amber-500 text-xs" />
              <input
                className={`${sel} w-full pl-10 rounded-full`}
                placeholder="Custom topic (optional — leave blank for random)"
                value={custom}
                maxLength={200}
                onChange={(e) => setCustom(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && onStart(custom.trim())}
              />
            </div>

            <button
              type="button"
              onClick={() => onStart(custom.trim())}
              className="bg-amber-500 hover:bg-amber-600 text-white py-2.5 px-6 rounded-full font-semibold text-sm shadow-md shadow-amber-500/25 transition flex items-center justify-center gap-2 shrink-0 cursor-pointer"
            >
              <i className="fa-solid fa-play text-xs" />
              <span>Start Discussion</span>
            </button>
          </div>
        ) : (
          <div className="rounded-2xl bg-amber-500/10 border border-amber-500/20 px-4 py-3 text-xs sm:text-sm text-amber-900 font-medium flex items-center gap-2.5">
            <i className="fa-solid fa-hourglass-half text-amber-600" />
            <span>Waiting for the host to start. Check that your mic and camera look good.</span>
          </div>
        )}
      </div>
    );
  }

  if (state.phase === 'ended') {
    return (
      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-600">
              <i className="fa-solid fa-flag-checkered" />
              <span>{state.endReason === 'host' ? 'Ended by Host' : 'Time Is Up'}</span>
            </div>
            <h2 className="font-heading font-extrabold text-gray-900 text-lg sm:text-xl">
              Discussion Ended
            </h2>
            <p className="text-xs sm:text-sm text-gray-600">
              <span className="font-semibold text-gray-800">Topic:</span> {state.topic}
            </p>
          </div>

          {isHost && (
            <button
              type="button"
              onClick={onReset}
              className="bg-amber-500 hover:bg-amber-600 text-white px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold shadow-md shadow-amber-500/25 transition flex items-center gap-2 cursor-pointer"
            >
              <i className="fa-solid fa-rotate-right text-xs" />
              <span>New Round</span>
            </button>
          )}
        </div>
      </div>
    );
  }

  const isPrep = state.phase === 'prep';

  return (
    <div
      className={`p-5 sm:p-6 text-white transition-colors duration-300 ${isPrep
          ? 'bg-gradient-to-r from-amber-500 to-orange-500'
          : urgent
            ? 'bg-gradient-to-r from-rose-600 to-red-600'
            : warn
              ? 'bg-gradient-to-r from-amber-600 to-orange-600'
              : 'bg-gradient-to-r from-emerald-600 to-teal-600'
        }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider bg-black/15 px-3 py-1 rounded-full mb-2">
            <i
              className={`fa-solid ${isPrep ? 'fa-brain' : 'fa-circle text-[8px] animate-pulse'
                }`}
            />
            <span>
              {isPrep ? 'Preparation — No Speaking Yet' : 'Discussion in Progress — Recording'}
            </span>
          </div>

          <div className="font-heading text-lg sm:text-2xl font-extrabold leading-snug">
            {state.topic}
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div
            className={`font-heading text-3xl sm:text-4xl font-extrabold tabular-nums bg-black/20 backdrop-blur-sm px-4 py-2 rounded-2xl border border-white/20 ${urgent ? 'animate-pulse' : ''
              }`}
            aria-label="Time left"
          >
            {formatClock(left)}
          </div>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-white/20 flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs sm:text-sm font-semibold">
          {warn && !isPrep ? (
            <span className="flex items-center gap-2">
              <i className="fa-solid fa-triangle-exclamation" />
              <span>
                {urgent ? 'Wrap up now — 10 seconds left!' : 'One minute left — start concluding.'}
              </span>
            </span>
          ) : (
            <span className="text-white/85 font-normal">
              {isPrep
                ? 'Structure 2–3 key points before the floor opens.'
                : 'Keep interventions concise and build on peers’ points.'}
            </span>
          )}
        </div>

        {isHost && (
          <button
            type="button"
            onClick={onEnd}
            className="bg-white/20 hover:bg-white/30 border border-white/30 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition flex items-center gap-2 cursor-pointer"
          >
            <i className={`fa-solid ${isPrep ? 'fa-xmark' : 'fa-stop'} text-xs`} />
            <span>{isPrep ? 'Cancel Round' : 'End Discussion'}</span>
          </button>
        )}
      </div>
    </div>
  );
}
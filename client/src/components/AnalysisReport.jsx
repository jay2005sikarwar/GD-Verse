import { useCallback, useEffect, useRef, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { SERVER_URL } from '../utils/config';

const api = (p) => `${SERVER_URL}/api/analysis${p}`;
const fmtDur = (ms) => {
  const s = Math.round((ms || 0) / 1000);
  return s >= 60 ? `${Math.floor(s / 60)}m ${s % 60}s` : `${s}s`;
};

function Metric({ label, value, hint, icon }) {
  return (
    <div className="rounded-2xl bg-amber-500/[0.06] border border-amber-500/15 p-3.5 transition hover:bg-amber-500/10">
      <div className="flex items-center justify-between text-xs text-gray-500 font-medium mb-1">
        <span>{label}</span>
        {icon && <i className={`fa-solid ${icon} text-amber-500/80 text-[11px]`} />}
      </div>
      <div className="font-heading text-xl font-extrabold text-gray-900">{value}</div>
      {hint && <div className="text-[11px] text-gray-400 mt-0.5">{hint}</div>}
    </div>
  );
}

function Bullets({ title, items, tone, icon, badgeBg }) {
  if (!items?.length) return null;
  return (
    <div className={`rounded-2xl p-4 border ${badgeBg}`}>
      <h4 className={`font-heading text-sm font-bold mb-2.5 flex items-center gap-2 ${tone}`}>
        <i className={`fa-solid ${icon}`} />
        <span>{title}</span>
      </h4>
      <ul className="space-y-2 text-xs sm:text-sm text-gray-700 leading-relaxed">
        {items.map((t, i) => (
          <li key={i} className="flex items-start gap-2">
            <span className={`font-bold mt-0.5 text-xs ${tone}`}>•</span>
            <span>{t}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Personal({ r, sessionId, clientId }) {
  const a = r.analysis;
  const f = r.feedback;
  if (!a) return null;

  if (a.noSpeech) {
    return (
      <div className="rounded-2xl bg-amber-500/15 border border-amber-400/40 p-5 flex items-start gap-3.5">
        <div className="w-10 h-10 rounded-full bg-amber-500/20 text-amber-600 flex items-center justify-center shrink-0 mt-0.5">
          <i className="fa-solid fa-microphone-slash" />
        </div>
        <div>
          <h3 className="font-heading text-base font-bold text-amber-900 mb-1">No speech detected</h3>
          <p className="text-xs sm:text-sm text-amber-800/90 leading-relaxed">
            We could not hear you in this round, so there is no score to show. Check that your microphone was allowed and unmuted, then speak at least a few sentences next time.
          </p>
        </div>
      </div>
    );
  }

  const s = a.sentiments || {};

  return (
    <div className="space-y-6">
      {/* Overall Score Hero Strip */}
      <div className="rounded-2xl bg-gradient-to-r from-amber-500/15 via-amber-500/5 to-transparent border border-amber-500/20 p-5 flex flex-col sm:flex-row items-center gap-5">
        <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-amber-500 to-orange-500 text-white flex flex-col items-center justify-center shrink-0 shadow-lg shadow-amber-500/25">
          <span className="font-heading text-3xl font-extrabold leading-none">{a.overallScore}</span>
          <span className="text-[10px] uppercase tracking-wider font-semibold opacity-90 mt-1">
            out of 100
          </span>
        </div>
        <div className="text-center sm:text-left">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-600 mb-1">
            <i className="fa-solid fa-award" />
            <span>Individual AI Scorecard</span>
          </div>
          <h3 className="font-heading text-xl font-extrabold text-gray-900">{r.userName}</h3>
          <p className="text-sm text-gray-600 mt-1 leading-relaxed">{f?.summary}</p>
        </div>
      </div>

      {/* 8 Telemetry Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <Metric
          label="Speaking time"
          value={fmtDur(a.speakingMs)}
          hint={a.sharePercent != null ? `${a.sharePercent}% of the group` : ''}
          icon="fa-clock"
        />
        <Metric
          label="Words"
          value={a.totalWords}
          hint={`${a.turns} turns`}
          icon="fa-comment-dots"
        />
        <Metric
          label="Pace"
          value={`${a.wpm} wpm`}
          hint="ideal 110–160"
          icon="fa-gauge-high"
        />
        <Metric
          label="Clarity"
          value={`${a.clarity}%`}
          icon="fa-ear-listen"
        />
        <Metric
          label="Filler words"
          value={a.fillerCount}
          hint={`${a.fillerRate} per 100 words`}
          icon="fa-wave-square"
        />
        <Metric
          label="Words per turn"
          value={a.wordsPerTurn}
          icon="fa-align-left"
        />
        <Metric
          label="Interruptions"
          value={a.interruptions || 0}
          hint="approximate"
          icon="fa-hand"
        />
        <Metric
          label="Tone"
          value={`${s.positive || 0}+ ${s.neutral || 0}= ${s.negative || 0}-`}
          hint="pos / neutral / neg"
          icon="fa-face-smile"
        />
      </div>

      {/* Competency Score Breakdown */}
      <div className="rounded-2xl bg-gray-50/90 border border-gray-200/70 p-5">
        <h4 className="font-heading text-sm font-bold text-gray-900 mb-3.5 flex items-center gap-2">
          <i className="fa-solid fa-sliders text-amber-500" />
          <span>Score Breakdown</span>
        </h4>
        <div className="space-y-3.5">
          {a.breakdown.map((p) => (
            <div key={p.key} className="space-y-1.5">
              <div className="flex justify-between text-xs sm:text-sm">
                <span className="font-semibold text-gray-800">
                  {p.label} <span className="font-normal text-gray-400">— {p.note}</span>
                </span>
                <span className="font-heading font-extrabold text-amber-600">
                  {p.score}/{p.max}
                </span>
              </div>
              <div className="h-2.5 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full transition-all duration-500"
                  style={{ width: `${(p.score / p.max) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Strengths, Improvements, Next Round Tips */}
      <div className="grid md:grid-cols-3 gap-4">
        <Bullets
          title="Strengths"
          items={f?.strengths}
          tone="text-emerald-700"
          icon="fa-circle-check"
          badgeBg="bg-emerald-500/[0.06] border-emerald-500/20"
        />
        <Bullets
          title="Improve"
          items={f?.improvements}
          tone="text-rose-700"
          icon="fa-circle-exclamation"
          badgeBg="bg-rose-500/[0.06] border-rose-500/20"
        />
        <Bullets
          title="Next Round"
          items={f?.tips}
          tone="text-amber-700"
          icon="fa-lightbulb"
          badgeBg="bg-amber-500/[0.08] border-amber-500/25"
        />
      </div>

      {/* Key Phrases & Collapsible Transcript */}
      {a.keyPoints?.length > 0 && (
        <div className="rounded-xl bg-gray-50 border border-gray-200/80 px-4 py-3 text-xs sm:text-sm text-gray-600 flex items-start gap-2">
          <i className="fa-solid fa-tags text-amber-500 mt-1" />
          <div>
            <span className="font-bold text-gray-800">Key phrases: </span>
            {a.keyPoints.join(', ')}
          </div>
        </div>
      )}

      {a.transcript && (
        <details className="rounded-xl bg-gray-50 border border-gray-200/80 p-4 text-sm text-gray-600 group">
          <summary className="cursor-pointer font-heading font-bold text-gray-800 flex items-center gap-2 select-none">
            <i className="fa-solid fa-closed-captioning text-amber-500" />
            <span>View your transcript</span>
          </summary>
          <p className="mt-3 pt-3 border-t border-gray-200 whitespace-pre-wrap text-xs sm:text-sm leading-relaxed text-gray-700">
            {a.transcript}
          </p>
        </details>
      )}

      {/* Download PDF Pill CTA */}
      <div className="pt-1">
        <a
          href={api(`/download/${sessionId}/${clientId}`)}
          className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white px-5 py-2.5 rounded-full font-semibold text-xs sm:text-sm shadow-md shadow-amber-500/25 transition"
        >
          <i className="fa-solid fa-file-pdf" />
          <span>Download PDF Report</span>
        </a>
      </div>
    </div>
  );
}

function Leaderboard({ group, clientId }) {
  if (!group) return null;
  return (
    <div className="pt-4 border-t border-gray-200/80">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <h3 className="font-heading font-bold text-gray-900 text-base sm:text-lg flex items-center gap-2">
          <i className="fa-solid fa-trophy text-amber-500" />
          <span>Group Comparison</span>
        </h3>
        {group.pending > 0 && (
          <span className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full bg-amber-500/10 text-amber-700">
            <i className="fa-solid fa-spinner fa-spin text-[10px]" />
            <span>
              Waiting for {group.pending} more report{group.pending > 1 ? 's' : ''}...
            </span>
          </span>
        )}
      </div>

      <div className="overflow-x-auto rounded-2xl border border-gray-200/80">
        <table className="w-full text-xs sm:text-sm">
          <thead>
            <tr className="text-left text-gray-500 bg-gray-50/90 border-b border-gray-200/80">
              <th className="py-3 pl-4 pr-3 font-semibold">#</th>
              <th className="pr-3 font-semibold">Name</th>
              <th className="pr-3 font-semibold">Score</th>
              <th className="pr-3 font-semibold">Speaking</th>
              <th className="pr-3 font-semibold">Share</th>
              <th className="pr-3 font-semibold">Words</th>
              <th className="pr-3 font-semibold">WPM</th>
              <th className="pr-4 font-semibold">Interruptions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {group.participants.map((p) => {
              const isSelf = p.clientId === clientId;
              return (
                <tr
                  key={p.clientId}
                  className={isSelf ? 'bg-amber-500/10 font-semibold text-gray-900' : 'text-gray-700 hover:bg-gray-50/70'}
                >
                  <td className="py-3 pl-4 pr-3 font-heading font-bold text-amber-600">
                    {p.rank ?? '-'}
                  </td>
                  <td className="pr-3">
                    {p.name}
                    {isSelf && (
                      <span className="ml-1.5 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-amber-500 text-white">
                        You
                      </span>
                    )}
                  </td>
                  <td className="pr-3 font-heading font-bold">
                    {p.overallScore ?? (p.noSpeech ? 'no speech' : p.status === 'failed' ? 'failed' : '...')}
                  </td>
                  <td className="pr-3">{fmtDur(p.speakingMs)}</td>
                  <td className="pr-3">{p.sharePercent}%</td>
                  <td className="pr-3">{p.words ?? '-'}</td>
                  <td className="pr-3">{p.wpm ?? '-'}</td>
                  <td className="pr-4">{p.interruptions}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/**
 * Props: sessionId, clientId, userName, roomId
 *        blob/ext   - this learner's recording (omit when viewing a past report)
 *        viewOnly   - never upload, only show what is stored
 *        noRecording - reason text when this person has nothing to upload
 */
export default function AnalysisReport({ sessionId, clientId, userName, roomId, blob, ext, viewOnly, noRecording }) {
  const [uploadState, setUploadState] = useState(viewOnly ? 'done' : 'idle'); // idle | uploading | done | error
  const [uploadErr, setUploadErr] = useState('');
  const [pct, setPct] = useState(0);
  const [result, setResult] = useState(null);
  const [group, setGroup] = useState(null);
  const [missing, setMissing] = useState(false);
  const started = useRef('');

  const upload = useCallback(async () => {
    if (!blob) return;
    setUploadState('uploading');
    setUploadErr('');
    setPct(0);
    setResult(null);
    const fd = new FormData();
    fd.append('audio', blob, `${userName || 'speaker'}.${ext || 'webm'}`);
    fd.append('roomId', roomId || '');
    fd.append('sessionId', sessionId);
    fd.append('clientId', clientId);
    fd.append('userName', userName);
    try {
      await axios.post(api('/upload'), fd, {
        timeout: 180000,
        onUploadProgress: (e) => e.total && setPct(Math.round((e.loaded / e.total) * 100)),
      });
      setUploadState('done');
    } catch (e) {
      setUploadErr(
        e.response?.data?.message ||
        (e.response ? 'The server rejected the recording.' : 'Could not reach the server. Check your connection and retry.')
      );
      setUploadState('error');
    }
  }, [blob, ext, roomId, sessionId, clientId, userName]);

  // Auto-upload exactly once per recording.
  useEffect(() => {
    if (viewOnly || !blob || !sessionId) return;
    const key = `${sessionId}:${blob.size}`;
    if (started.current === key) return;
    started.current = key;
    upload();
  }, [viewOnly, blob, sessionId, upload]);

  // Poll the personal report.
  useEffect(() => {
    if (uploadState !== 'done' || !sessionId) return undefined;
    let stop = false;
    let timer;
    const tick = async () => {
      try {
        const { data } = await axios.get(api(`/result/${sessionId}/${clientId}`));
        if (stop) return;
        setResult(data);
        setMissing(false);
        if (data.status === 'completed' || data.status === 'failed') return;
      } catch (e) {
        if (e.response?.status === 404) setMissing(true);
      }
      if (!stop) timer = setTimeout(tick, 3000);
    };
    tick();
    return () => {
      stop = true;
      clearTimeout(timer);
    };
  }, [uploadState, sessionId, clientId]);

  // Poll the group report until everyone's is in.
  useEffect(() => {
    if (!sessionId) return undefined;
    let stop = false;
    let timer;
    const tick = async () => {
      try {
        const { data } = await axios.get(api(`/session/${sessionId}`));
        if (stop) return;
        setGroup(data);
        if (data.pending === 0) return;
      } catch {
        /* keep trying */
      }
      if (!stop) timer = setTimeout(tick, 5000);
    };
    tick();
    return () => {
      stop = true;
      clearTimeout(timer);
    };
  }, [sessionId, result?.status]);

  const copyLink = () => {
    navigator.clipboard?.writeText(`${window.location.origin}/report/${sessionId}`);
    toast.success('Report link copied to clipboard!');
  };

  const processing = uploadState === 'done' && (!result || result.status === 'processing');

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-gray-200/80">
        <h2 className="font-heading text-xl font-extrabold text-gray-900 flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-xl bg-amber-500/15 text-amber-600 flex items-center justify-center text-sm">
            <i className="fa-solid fa-chart-line" />
          </span>
          <span>Your AI Report</span>
        </h2>

        <button
          type="button"
          onClick={copyLink}
          className="text-xs font-semibold px-3.5 py-2 rounded-full bg-amber-500/10 hover:bg-amber-500/20 text-amber-700 border border-amber-500/25 transition flex items-center gap-1.5 cursor-pointer"
        >
          <i className="fa-solid fa-link text-[11px]" />
          <span>Copy Report Link</span>
        </button>
      </div>

      {noRecording && !blob && !viewOnly && (
        <div className="rounded-xl bg-gray-50 border border-gray-200/80 p-3.5 text-xs sm:text-sm text-gray-600 flex items-start gap-2.5">
          <i className="fa-solid fa-circle-info text-amber-500 mt-0.5" />
          <span>{noRecording}</span>
        </div>
      )}

      {uploadState === 'uploading' && (
        <div className="rounded-2xl bg-amber-500/10 border border-amber-500/20 p-4 space-y-2">
          <div className="flex items-center justify-between text-xs sm:text-sm font-semibold text-gray-800">
            <span className="flex items-center gap-2">
              <i className="fa-solid fa-cloud-arrow-up text-amber-600 animate-bounce" />
              <span>Uploading your recording...</span>
            </span>
            <span className="font-heading text-amber-600">{pct}%</span>
          </div>
          <div className="h-2.5 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-amber-500 rounded-full transition-all"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      )}

      {uploadState === 'error' && (
        <div
          role="alert"
          className="rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 p-4 text-xs sm:text-sm space-y-3"
        >
          <p className="flex items-center gap-2 font-medium">
            <i className="fa-solid fa-circle-exclamation text-rose-600" />
            <span>{uploadErr}</span>
          </p>
          <button
            type="button"
            onClick={upload}
            className="bg-rose-600 hover:bg-rose-700 text-white px-4 py-2 rounded-full text-xs font-semibold transition inline-flex items-center gap-1.5 cursor-pointer"
          >
            <i className="fa-solid fa-rotate-right" />
            <span>Retry Upload</span>
          </button>
        </div>
      )}

      {processing && !missing && (
        <div className="rounded-2xl bg-amber-500/10 border border-amber-500/20 p-4 space-y-2">
          <div className="flex items-center justify-between text-xs sm:text-sm font-semibold text-gray-800">
            <span className="flex items-center gap-2">
              <i className="fa-solid fa-wand-magic-sparkles text-amber-600 animate-pulse" />
              <span>
                Generating your report...{' '}
                <span className="font-normal text-gray-500">{result?.stage || 'Starting'}</span>
              </span>
            </span>
            <span className="font-heading text-amber-600">{result?.progress || 5}%</span>
          </div>
          <div className="h-2.5 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full transition-all"
              style={{ width: `${result?.progress || 5}%` }}
            />
          </div>
          <p className="text-xs text-gray-500">
            This usually takes under a minute. You can keep this page open.
          </p>
        </div>
      )}

      {viewOnly && missing && (
        <div className="rounded-xl bg-gray-50 border border-gray-200/80 p-3.5 text-xs sm:text-sm text-gray-600 flex items-center gap-2">
          <i className="fa-solid fa-circle-info text-amber-500" />
          <span>No personal report exists for this browser tab. The group comparison is below.</span>
        </div>
      )}

      {result?.status === 'failed' && (
        <div
          role="alert"
          className="rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 p-4 text-xs sm:text-sm space-y-3"
        >
          <p className="flex items-center gap-2 font-medium">
            <i className="fa-solid fa-circle-exclamation text-rose-600" />
            <span>{result.error || 'We could not generate your report.'}</span>
          </p>
          {blob && !viewOnly && (
            <button
              type="button"
              onClick={upload}
              className="bg-rose-600 hover:bg-rose-700 text-white px-4 py-2 rounded-full text-xs font-semibold transition inline-flex items-center gap-1.5 cursor-pointer"
            >
              <i className="fa-solid fa-rotate-right" />
              <span>Try Again</span>
            </button>
          )}
        </div>
      )}

      {result?.status === 'completed' && (
        <Personal r={result} sessionId={sessionId} clientId={clientId} />
      )}

      <Leaderboard group={group} clientId={clientId} />
    </div>
  );
}
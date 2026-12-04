import { useParams, useNavigate } from 'react-router-dom';
import AnalysisReport from '../components/AnalysisReport';
import { getClientId, getSavedName } from '../utils/identity';

// Re-open a stored report later: /report/:sessionId
export default function ReportPage() {
  const { sessionId } = useParams();
  const navigate = useNavigate();

  return (
    <div
      className="min-h-screen w-full bg-cover bg-center bg-no-repeat flex items-center justify-center p-4 sm:p-8 relative overflow-x-hidden"
      style={{ backgroundImage: `url('/gd-bg.jpg')` }}
    >
      {/* Background overlay */}
      <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-[2px] pointer-events-none" />

      {/* Main Frosted Glass Container */}
      <div className="relative z-10 w-full max-w-5xl rounded-[32px] bg-white/25 backdrop-blur-xl border border-white/40 shadow-[0_24px_60px_rgba(0,0,0,0.28)] p-6 sm:p-10 text-white">

        {/* Top Navigation Bar */}
        <header className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/20">
          <div
            onClick={() => navigate('/')}
            className="flex items-center gap-3 cursor-pointer"
          >
            <div className="w-9 h-9 rounded-full bg-amber-500 flex items-center justify-center shadow-md">
              <i className="fa-solid fa-comments text-white text-sm" />
            </div>
            <span className="font-heading text-xl font-extrabold tracking-tight text-white drop-shadow-sm">
              GD<span className="text-amber-400">Room</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            {sessionId && (
              <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium px-3.5 py-1.5 rounded-full bg-white/15 border border-white/25 text-white/90">
                <i className="fa-solid fa-file-lines text-amber-300 text-[11px]" />
                <span>Session #{sessionId.slice(0, 8)}</span>
              </span>
            )}

            <button
              type="button"
              onClick={() => navigate('/')}
              className="text-xs sm:text-sm font-semibold px-5 py-2 rounded-full bg-amber-500 hover:bg-amber-600 text-white shadow-md transition flex items-center gap-2 cursor-pointer"
            >
              <i className="fa-solid fa-arrow-left text-xs" />
              <span>Back to Home</span>
            </button>
          </div>
        </header>

        {/* Report Header */}
        <div className="pt-7 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-500/25 border border-amber-300/40 text-amber-200 text-xs font-semibold mb-3">
              <i className="fa-solid fa-chart-line" />
              <span>Saved Performance Report</span>
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight drop-shadow-sm">
              Session <span className="text-amber-400">Analysis</span>
            </h1>
            <p className="mt-1.5 text-xs sm:text-sm text-white/85">
              Archived AI evaluation and group speaking breakdown for <strong className="text-white">{getSavedName() || 'Participant'}</strong>.
            </p>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="self-start sm:self-auto px-4 py-2.5 rounded-full bg-white/20 hover:bg-white/30 border border-white/35 text-xs sm:text-sm font-semibold transition flex items-center gap-2 cursor-pointer"
          >
            <i className="fa-solid fa-print text-amber-300 text-xs" />
            <span>Print / Save PDF</span>
          </button>
        </div>

        {/* AnalysisReport Card */}
        <div className="rounded-2xl bg-white/95 text-gray-800 shadow-xl p-5 sm:p-7">
          <AnalysisReport
            sessionId={sessionId}
            clientId={getClientId()}
            userName={getSavedName()}
            viewOnly
          />
        </div>

        {/* Bottom Footer Actions */}
        <div className="mt-7 pt-5 border-t border-white/20 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="px-5 py-2.5 rounded-full bg-white/20 hover:bg-white/30 border border-white/35 text-xs sm:text-sm font-semibold transition flex items-center gap-2 cursor-pointer"
          >
            <i className="fa-solid fa-arrow-left text-xs" />
            <span>Back to Home</span>
          </button>

          <button
            type="button"
            onClick={() => navigate('/')}
            className="px-6 py-2.5 rounded-full bg-amber-500 hover:bg-amber-600 text-white text-xs sm:text-sm font-semibold shadow-lg transition flex items-center gap-2 cursor-pointer"
          >
            <i className="fa-solid fa-plus text-xs" />
            <span>Start New Practice</span>
          </button>
        </div>
      </div>
    </div>
  );
}
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { getSavedName } from '../utils/identity';

const FALLBACK_REPORT = {
    topic: 'Should Artificial Intelligence Replace Entry-Level White-Collar Jobs?',
    duration: '12m 40s',
    participantsCount: 5,
    overallScore: 84,
    rankLabel: 'Top Contributor',
    summary:
        'You articulated clear, structured arguments early in the discussion and bridged opposing viewpoints effectively. Raising your speaking share slightly during the closing synthesis would make your presence even stronger.',
    metrics: [
        { label: 'Clarity & Structure', score: 88, detail: 'Well-organized points with concrete examples.' },
        { label: 'Active Listening', score: 85, detail: 'Referenced 2 peers by name before building on their ideas.' },
        { label: 'Confidence & Tone', score: 82, detail: 'Steady pacing with minimal filler words.' },
        { label: 'Initiative & Leadership', score: 80, detail: 'Opened the second round and kept the group on topic.' },
    ],
    speakingStats: {
        talkTimePercent: 24,
        idealRange: '18% – 25%',
        interventions: 6,
        fillerWords: 3,
    },
    strengths: [
        'Framed the economic vs. skill-upskilling trade-off clearly within your first 45 seconds.',
        'Maintained a calm, inclusive tone when moderating a heated exchange between participants.',
    ],
    improvements: [
        'Summarize the group’s consensus in the final 60 seconds to leave a stronger closing impression.',
        'Avoid trailing off at the end of longer analytical points.',
    ],
};

export default function AIFeedbackPage() {
    const { passkey } = useParams();
    const location = useLocation();
    const navigate = useNavigate();

    const userName = location.state?.name || getSavedName() || 'Participant';
    const report = location.state?.report || FALLBACK_REPORT;

    return (
        <div
            className="min-h-screen w-full bg-cover bg-center bg-no-repeat flex items-center justify-center p-4 sm:p-8 relative overflow-x-hidden"
            style={{ backgroundImage: `url('/gd-bg.jpg')` }}
        >
            <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px]" />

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
                        {passkey && (
                            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium px-3.5 py-1.5 rounded-full bg-white/15 border border-white/25 text-white/90">
                                <i className="fa-solid fa-hashtag text-amber-300 text-[10px]" />
                                <span>Room {passkey}</span>
                            </span>
                        )}
                        <button
                            type="button"
                            onClick={() => navigate('/')}
                            className="text-xs sm:text-sm font-semibold px-5 py-2 rounded-full bg-amber-500 hover:bg-amber-600 text-white shadow-md transition flex items-center gap-2 cursor-pointer"
                        >
                            <i className="fa-solid fa-plus text-xs" />
                            <span>New Session</span>
                        </button>
                    </div>
                </header>

                {/* Report Header & Overall Score */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-7 pb-8 border-b border-white/20">
                    <div className="lg:col-span-8 space-y-3">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/25 border border-amber-300/40 text-amber-200 text-xs font-semibold">
                            <i className="fa-solid fa-wand-magic-sparkles" />
                            <span>AI Performance Report</span>
                            <span>•</span>
                            <span>{report.rankLabel}</span>
                        </div>

                        <h1 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight drop-shadow-sm">
                            Great session, <span className="text-amber-400">{userName}</span>
                        </h1>

                        <p className="text-xs sm:text-sm text-white/80 font-medium flex items-start gap-2">
                            <i className="fa-solid fa-quote-left text-amber-300 mt-0.5 text-xs" />
                            <span>{report.topic}</span>
                        </p>

                        <p className="text-sm text-white/90 leading-relaxed pt-1 max-w-2xl">
                            {report.summary}
                        </p>
                    </div>

                    {/* Circular Score Ring */}
                    <div className="lg:col-span-4 flex flex-col items-center justify-center">
                        <div className="relative w-40 h-40 rounded-full border-4 border-white/30 flex items-center justify-center bg-white/10 shadow-xl">
                            <div className="absolute -right-2 w-20 h-40 rounded-r-full bg-amber-500/85 -z-0" />
                            <div className="relative z-10 w-32 h-32 rounded-full bg-white text-gray-900 flex flex-col items-center justify-center shadow-inner">
                                <span className="font-heading text-4xl font-extrabold text-gray-900 leading-none">
                                    {report.overallScore}
                                </span>
                                <span className="text-[11px] font-bold uppercase tracking-wider text-amber-600 mt-1">
                                    Overall / 100
                                </span>
                            </div>
                        </div>
                        <div className="mt-3 flex items-center gap-4 text-xs text-white/85 font-medium">
                            <span className="flex items-center gap-1.5">
                                <i className="fa-regular fa-clock text-amber-300" />
                                {report.duration}
                            </span>
                            <span>•</span>
                            <span className="flex items-center gap-1.5">
                                <i className="fa-solid fa-users text-amber-300" />
                                {report.participantsCount} Peers
                            </span>
                        </div>
                    </div>
                </div>

                {/* Middle Grid: Competency Breakdown + Speaking Telemetry */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-7">

                    {/* Left 7 Cols: Skill Bars */}
                    <div className="lg:col-span-7 rounded-2xl bg-white/90 text-gray-800 p-5 sm:p-6 shadow-lg space-y-5">
                        <div className="flex items-center justify-between">
                            <h2 className="font-heading text-base font-bold text-gray-900 flex items-center gap-2">
                                <i className="fa-solid fa-chart-simple text-amber-500" />
                                <span>Competency Breakdown</span>
                            </h2>
                            <span className="text-xs font-semibold text-amber-600 bg-amber-500/10 px-2.5 py-1 rounded-full">
                                4 Core Dimensions
                            </span>
                        </div>

                        <div className="space-y-4">
                            {report.metrics.map((item) => (
                                <div key={item.label} className="space-y-1.5">
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="font-bold text-gray-800">{item.label}</span>
                                        <span className="font-heading font-extrabold text-amber-600">{item.score}%</span>
                                    </div>
                                    <div className="w-full h-2.5 rounded-full bg-gray-200 overflow-hidden">
                                        <div
                                            className="h-full rounded-full bg-amber-500 transition-all duration-500"
                                            style={{ width: `${item.score}%` }}
                                        />
                                    </div>
                                    <p className="text-xs text-gray-500">{item.detail}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right 5 Cols: Speaking Stats + Strengths/Improvements */}
                    <div className="lg:col-span-5 flex flex-col gap-5">

                        {/* Mini Telemetry Row */}
                        <div className="grid grid-cols-3 gap-3">
                            <div className="rounded-2xl bg-white/90 text-gray-900 p-3.5 text-center shadow-md">
                                <div className="font-heading text-xl font-extrabold text-amber-600">
                                    {report.speakingStats.talkTimePercent}%
                                </div>
                                <div className="text-[11px] font-bold text-gray-700 mt-0.5">Talk Share</div>
                                <div className="text-[10px] text-gray-400">Ideal {report.speakingStats.idealRange}</div>
                            </div>

                            <div className="rounded-2xl bg-white/90 text-gray-900 p-3.5 text-center shadow-md">
                                <div className="font-heading text-xl font-extrabold text-gray-900">
                                    {report.speakingStats.interventions}
                                </div>
                                <div className="text-[11px] font-bold text-gray-700 mt-0.5">Entries</div>
                                <div className="text-[10px] text-gray-400">Turn-taking</div>
                            </div>

                            <div className="rounded-2xl bg-white/90 text-gray-900 p-3.5 text-center shadow-md">
                                <div className="font-heading text-xl font-extrabold text-emerald-600">
                                    {report.speakingStats.fillerWords}
                                </div>
                                <div className="text-[11px] font-bold text-gray-700 mt-0.5">Fillers</div>
                                <div className="text-[10px] text-gray-400">Um / Uh count</div>
                            </div>
                        </div>

                        {/* Key Strengths Card */}
                        <div className="rounded-2xl bg-white/90 text-gray-800 p-5 shadow-md flex-1">
                            <h3 className="font-heading text-sm font-bold text-emerald-700 flex items-center gap-2 mb-2.5">
                                <i className="fa-solid fa-circle-check text-emerald-500" />
                                <span>What Went Well</span>
                            </h3>
                            <ul className="space-y-2 text-xs text-gray-700 leading-relaxed">
                                {report.strengths.map((point, idx) => (
                                    <li key={idx} className="flex items-start gap-2">
                                        <i className="fa-solid fa-check text-emerald-600 mt-0.5 text-[11px]" />
                                        <span>{point}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Actionable Improvements Card */}
                        <div className="rounded-2xl bg-white/90 text-gray-800 p-5 shadow-md flex-1">
                            <h3 className="font-heading text-sm font-bold text-amber-700 flex items-center gap-2 mb-2.5">
                                <i className="fa-solid fa-bullseye text-amber-500" />
                                <span>Next Focus Areas</span>
                            </h3>
                            <ul className="space-y-2 text-xs text-gray-700 leading-relaxed">
                                {report.improvements.map((point, idx) => (
                                    <li key={idx} className="flex items-start gap-2">
                                        <i className="fa-solid fa-arrow-right text-amber-600 mt-0.5 text-[11px]" />
                                        <span>{point}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Bottom Footer Actions */}
                <div className="mt-8 pt-6 border-t border-white/20 flex flex-wrap items-center justify-between gap-4">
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
                        onClick={() => window.print()}
                        className="px-5 py-2.5 rounded-full bg-white text-gray-900 hover:bg-gray-100 text-xs sm:text-sm font-semibold shadow-md transition flex items-center gap-2 cursor-pointer"
                    >
                        <i className="fa-solid fa-print text-amber-600 text-xs" />
                        <span>Save / Print Report</span>
                    </button>
                </div>
            </div>
        </div>
    );
}
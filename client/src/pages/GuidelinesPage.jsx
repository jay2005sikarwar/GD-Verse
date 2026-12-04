import { useNavigate } from 'react-router-dom';

const PHASES = [
    {
        icon: 'fa-lightbulb',
        title: 'Topic Reveal & Prep',
        time: '1 – 2 Mins',
        desc: 'Once everyone joins the lobby, the prompt is revealed. Jot down 2–3 structured angles (economic, social, practical) before speaking.',
    },
    {
        icon: 'fa-comments',
        title: 'Open Discussion',
        time: '8 – 10 Mins',
        desc: 'Build on peers’ points, introduce real-world examples, and keep interventions crisp (30–45 seconds each) so everyone gets airtime.',
    },
    {
        icon: 'fa-list-check',
        title: 'Group Summary',
        time: '1 – 2 Mins',
        desc: 'Synthesize key arguments and consensus points neutrally without introducing brand-new arguments at the last second.',
    },
];

const DOS = [
    'Acknowledge the previous speaker by name before adding or contrasting a point.',
    'Back claims with concise facts, examples, or structured frameworks.',
    'Invite quieter participants into the conversation to demonstrate team leadership.',
    'Maintain steady pacing and keep your microphone clear of background noise.',
];

const DONTS = [
    'Interrupt mid-sentence or monopolize more than 30% of the total talk time.',
    'Turn the discussion into a one-on-one debate while ignoring the rest of the room.',
    'Repeat points already made without adding a fresh perspective or example.',
    'Use aggressive language or dismiss opposing viewpoints without reasoning.',
];

const RUBRIC_WEIGHTS = [
    { label: 'Clarity & Structure', weight: '30%', note: 'Logical flow, crisp framing, and concrete examples.' },
    { label: 'Active Listening', weight: '25%', note: 'Referencing peers and building continuity.' },
    { label: 'Confidence & Tone', weight: '25%', note: 'Vocal steadiness, pacing, and low filler-word rate.' },
    { label: 'Initiative & Leadership', weight: '20%', note: 'Opening rounds, steering off-track talk, and summarizing.' },
];

export default function GuidelinesPage() {
    const navigate = useNavigate();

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

                    <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-white/85">
                        <button
                            type="button"
                            onClick={() => navigate('/')}
                            className="hover:text-amber-300 transition cursor-pointer"
                        >
                            Home
                        </button>
                        <button
                            type="button"
                            onClick={() => navigate('/join')}
                            className="hover:text-amber-300 transition cursor-pointer"
                        >
                            Join Room
                        </button>
                        <button
                            type="button"
                            onClick={() => navigate('/feedback')}
                            className="hover:text-amber-300 transition cursor-pointer"
                        >
                            AI Feedback
                        </button>
                        <button
                            type="button"
                            onClick={() => navigate('/guidelines')}
                            className="text-white font-semibold cursor-pointer"
                        >
                            Guidelines
                        </button>
                    </nav>

                    <button
                        type="button"
                        onClick={() => navigate('/')}
                        className="text-xs sm:text-sm font-semibold px-5 py-2 rounded-full bg-amber-500 hover:bg-amber-600 text-white shadow-md transition flex items-center gap-2 cursor-pointer"
                    >
                        <i className="fa-solid fa-play text-[10px]" />
                        <span>Start Practice</span>
                    </button>
                </header>

                {/* Hero Title */}
                <div className="pt-7 pb-7 border-b border-white/20 flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-500/25 border border-amber-300/40 text-amber-200 text-xs font-semibold mb-3">
                            <i className="fa-solid fa-book-open" />
                            <span>Session Playbook</span>
                        </span>
                        <h1 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight drop-shadow-sm">
                            Discussion <span className="text-amber-400">Guidelines</span> & Rules
                        </h1>
                        <p className="mt-2 text-sm text-white/90 max-w-2xl leading-relaxed">
                            Follow these best practices during your live room session to keep discussions constructive and maximize your AI evaluation score.
                        </p>
                    </div>

                    <div className="text-xs font-medium px-4 py-2.5 rounded-2xl bg-white/15 border border-white/25 text-white/90 shrink-0 flex items-center gap-2">
                        <i className="fa-solid fa-users text-amber-300" />
                        <span>Ideal Group Size: <strong className="text-amber-300">4 – 6 Peers</strong></span>
                    </div>
                </div>

                {/* Section 1: 3-Phase Session Flow */}
                <div className="pt-7">
                    <h2 className="font-heading text-sm font-bold tracking-wide text-white/95 mb-4">
                        How a Session Flows
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {PHASES.map((phase) => (
                            <div
                                key={phase.title}
                                className="rounded-2xl bg-white/90 text-gray-800 p-5 shadow-md flex flex-col justify-between"
                            >
                                <div>
                                    <div className="flex items-center justify-between mb-3">
                                        <span className="w-9 h-9 rounded-xl bg-amber-500/15 text-amber-600 text-sm flex items-center justify-center">
                                            <i className={`fa-solid ${phase.icon}`} />
                                        </span>
                                        <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-gray-100 text-gray-600 flex items-center gap-1">
                                            <i className="fa-regular fa-clock text-[10px]" />
                                            {phase.time}
                                        </span>
                                    </div>
                                    <h3 className="font-heading text-base font-bold text-gray-900">{phase.title}</h3>
                                    <p className="mt-1.5 text-xs text-gray-600 leading-relaxed">{phase.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Section 2: Do's & Don'ts + AI Scoring Weights */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-7">

                    {/* Do's */}
                    <div className="lg:col-span-4 rounded-2xl bg-white/90 text-gray-800 p-5 shadow-md">
                        <h3 className="font-heading text-sm font-bold text-emerald-700 flex items-center gap-2 mb-3">
                            <i className="fa-solid fa-circle-check text-emerald-500" />
                            <span>Best Practices (Do)</span>
                        </h3>
                        <ul className="space-y-2.5 text-xs text-gray-700 leading-relaxed">
                            {DOS.map((item, idx) => (
                                <li key={idx} className="flex items-start gap-2">
                                    <i className="fa-solid fa-check text-emerald-600 mt-0.5 text-[11px]" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Don'ts */}
                    <div className="lg:col-span-4 rounded-2xl bg-white/90 text-gray-800 p-5 shadow-md">
                        <h3 className="font-heading text-sm font-bold text-rose-700 flex items-center gap-2 mb-3">
                            <i className="fa-solid fa-circle-xmark text-rose-500" />
                            <span>Common Pitfalls (Avoid)</span>
                        </h3>
                        <ul className="space-y-2.5 text-xs text-gray-700 leading-relaxed">
                            {DONTS.map((item, idx) => (
                                <li key={idx} className="flex items-start gap-2">
                                    <i className="fa-solid fa-xmark text-rose-600 mt-0.5 text-[11px]" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* AI Scoring Rubric */}
                    <div className="lg:col-span-4 rounded-2xl bg-white/90 text-gray-800 p-5 shadow-md flex flex-col justify-between">
                        <div>
                            <h3 className="font-heading text-sm font-bold text-amber-700 flex items-center gap-2 mb-3">
                                <i className="fa-solid fa-scale-balanced text-amber-500" />
                                <span>How AI Evaluates You</span>
                            </h3>
                            <div className="space-y-3">
                                {RUBRIC_WEIGHTS.map((r) => (
                                    <div key={r.label} className="border-b border-gray-100 last:border-none pb-2 last:pb-0">
                                        <div className="flex items-center justify-between text-xs">
                                            <span className="font-bold text-gray-900">{r.label}</span>
                                            <span className="font-heading font-extrabold text-amber-600">{r.weight}</span>
                                        </div>
                                        <p className="text-[11px] text-gray-500 mt-0.5">{r.note}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom CTA Footer */}
                <div className="mt-8 pt-6 border-t border-white/20 flex flex-wrap items-center justify-between gap-4">
                    <button
                        type="button"
                        onClick={() => navigate('/')}
                        className="px-5 py-2.5 rounded-full bg-white/20 hover:bg-white/30 border border-white/35 text-xs sm:text-sm font-semibold transition flex items-center gap-2 cursor-pointer"
                    >
                        <i className="fa-solid fa-arrow-left text-xs" />
                        <span>Back to Home</span>
                    </button>

                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            onClick={() => navigate('/feedback')}
                            className="px-5 py-2.5 rounded-full bg-white/20 hover:bg-white/30 border border-white/35 text-xs sm:text-sm font-semibold transition flex items-center gap-2 cursor-pointer"
                        >
                            <i className="fa-solid fa-chart-line text-amber-300 text-xs" />
                            <span>Preview Sample Report</span>
                        </button>
                        <button
                            type="button"
                            onClick={() => navigate('/')}
                            className="px-6 py-2.5 rounded-full bg-amber-500 hover:bg-amber-600 text-white text-xs sm:text-sm font-semibold shadow-lg transition flex items-center gap-2 cursor-pointer"
                        >
                            <span>Create a Room</span>
                            <i className="fa-solid fa-arrow-right text-xs" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
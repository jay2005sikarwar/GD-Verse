import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { SERVER_URL, CONFIG_MISSING } from '../utils/config';
import { getSavedName, saveName } from '../utils/identity';

export default function HomePage() {
  const [loading, setLoading] = useState(false);
  const [userName, setUserName] = useState(getSavedName());
  const navigate = useNavigate();

  const handleCreateRoom = async () => {
    const name = userName.trim();
    if (!name) {
      toast.warning('Please enter your name before creating a room.');
      return;
    }
    if (CONFIG_MISSING) {
      toast.error('The app is not configured: VITE_SERVER_URL is missing on this deployment.');
      return;
    }

    setLoading(true);
    const toastId = toast.loading('Creating your GD room...');

    try {
      const { data } = await axios.post(`${SERVER_URL}/api/rooms/create`, null, { timeout: 45000 });
      saveName(name);

      toast.update(toastId, {
        render: `Room created! Passkey: ${data.passkey}`,
        type: 'success',
        isLoading: false,
        autoClose: 3500,
      });

      navigate(`/room/${data.passkey}`, { state: { name } });
    } catch (err) {
      console.error('Error creating room:', err);
      const errorMsg =
        err.code === 'ECONNABORTED' || !err.response
          ? 'Could not reach the server. It may be waking up (free hosting) - wait 30 seconds and try again.'
          : err.response?.data?.message || 'Could not create the room. Please try again.';

      toast.update(toastId, {
        render: errorMsg,
        type: 'error',
        isLoading: false,
        autoClose: 5000,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen w-full bg-cover bg-center bg-no-repeat flex items-center justify-center p-4 sm:p-8 relative overflow-hidden"
      style={{ backgroundImage: `url('/gd-bg.jpg')` }}
    >
      {/* Background overlay */}
      <div className="absolute inset-0 bg-slate-900/35 backdrop-blur-[2px]" />

      {/* Main Frosted Glass Container */}
      <div className="relative z-10 w-full max-w-5xl rounded-[32px] bg-white/25 backdrop-blur-xl border border-white/40 shadow-[0_24px_60px_rgba(0,0,0,0.28)] p-6 sm:p-10 text-white">

        {/* Top Navigation Bar */}
        <header className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-white/20">
          <div
            onClick={() => navigate('/')}
            className="flex items-center gap-3 cursor-pointer"
          >
            <div className="w-9 h-9 rounded-full bg-amber-500 flex items-center justify-center shadow-md">
              <i className="fa-solid fa-comments text-white text-sm" />
            </div>
            <span className="font-heading text-xl font-extrabold tracking-tight text-white drop-shadow-sm">
              GD<span className="text-amber-400">Verse</span>
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-white/85">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="text-white font-semibold cursor-pointer"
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
              className="hover:text-amber-300 transition cursor-pointer"
            >
              Guidelines
            </button>
          </nav>

          <button
            type="button"
            onClick={() => navigate('/join')}
            className="text-xs sm:text-sm font-medium px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 border border-white/30 transition flex items-center gap-2 cursor-pointer"
          >
            <i className="fa-solid fa-key text-amber-300 text-xs" />
            <span>Have a passkey?</span>
          </button>
        </header>

        {/* Hero Split Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center pt-8">

          {/* Left Column: Headline, Description & Room Controls */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h1 className="font-heading text-4xl sm:text-5xl font-extrabold leading-[1.15] tracking-tight drop-shadow-sm">
                Where <span className="text-amber-400">ideas</span> <br />
                meet confidence
              </h1>
              <p className="mt-4 text-sm sm:text-base text-white/90 max-w-md leading-relaxed">
                Practice live group discussions with peers and receive an instant, structured AI performance report on communication, clarity, and leadership.
              </p>
            </div>

            {/* Interactive Name Input & Action Pills */}
            <div className="max-w-md space-y-3 pt-1">
              <div className="relative">
                <label htmlFor="name" className="sr-only">
                  Your name
                </label>
                <i className="fa-regular fa-user absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                <input
                  id="name"
                  type="text"
                  value={userName}
                  maxLength={40}
                  onChange={(e) => setUserName(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && !loading && handleCreateRoom()}
                  placeholder="Enter your display name..."
                  disabled={loading}
                  className="w-full pl-11 pr-5 py-3.5 rounded-full bg-white/90 text-gray-900 placeholder-gray-500 text-sm font-medium shadow-inner border border-white focus:outline-none focus:ring-2 focus:ring-amber-400 transition"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleCreateRoom}
                  disabled={loading || !userName.trim()}
                  className="flex-1 min-w-[165px] bg-amber-500 hover:bg-amber-600 text-white py-3.5 px-6 rounded-full font-semibold text-sm shadow-lg shadow-amber-500/30 transition disabled:bg-gray-400/70 disabled:shadow-none disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
                >
                  <i className={`fa-solid ${loading ? 'fa-spinner fa-spin' : 'fa-plus'}`} />
                  <span>{loading ? 'Creating room...' : 'Create a Room'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => navigate('/join')}
                  disabled={loading}
                  className="flex-1 min-w-[145px] bg-white/20 hover:bg-white/30 text-white py-3.5 px-6 rounded-full font-semibold text-sm border border-white/40 backdrop-blur-md transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <i className="fa-solid fa-right-to-bracket text-xs" />
                  <span>Join a Room</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Circular Orbit Focal Visual */}
          <div className="lg:col-span-5 flex items-center justify-center relative py-4">
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-full border border-white/35 flex items-center justify-center">

              {/* Floating AI Icon Badge */}
              <div className="absolute -top-3 left-8 w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center text-amber-500 border-2 border-amber-400">
                <i className="fa-solid fa-robot text-lg" />
              </div>

              {/* Bold Amber Semi-Circle Accent on the Right */}
              <div className="absolute -right-3 w-36 h-72 rounded-r-full bg-amber-500/90 shadow-xl" />

              {/* Center Circular Showcase Card */}
              <div className="relative z-10 w-52 h-52 sm:w-56 sm:h-56 rounded-full bg-white shadow-2xl p-2 flex items-center justify-center overflow-hidden">
                <img
                  src="/gd-bg.jpg"
                  alt="Group Discussion Session"
                  className="w-full h-full object-cover rounded-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent flex flex-col justify-end items-center pb-5 text-center px-3">
                  <span className="text-[11px] uppercase tracking-wider text-amber-300 font-bold flex items-center gap-1">
                    <i className="fa-solid fa-circle text-[7px] animate-pulse" />
                    Live Simulation
                  </span>
                  <span className="text-xs font-semibold text-white">
                    Real-Time Peer Rooms
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Feature Cards Row */}
        <div id="features" className="mt-8 pt-6 border-t border-white/20">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading text-sm font-bold tracking-wide text-white/95">
              Session Highlights
            </h2>
            <div className="flex items-center gap-1.5">
              <span className="w-5 h-1.5 rounded-full bg-amber-400" />
              <span className="w-1.5 h-1.5 rounded-full bg-white/50" />
              <span className="w-1.5 h-1.5 rounded-full bg-white/50" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Card 1 */}
            <div
              onClick={() => !loading && handleCreateRoom()}
              className="group cursor-pointer rounded-2xl bg-white/90 hover:bg-white text-gray-800 p-3.5 flex items-center gap-3.5 shadow-md transition"
            >
              <div className="w-11 h-11 rounded-xl bg-amber-500/15 text-amber-600 flex items-center justify-center shrink-0 group-hover:bg-amber-500 group-hover:text-white transition">
                <i className="fa-solid fa-bolt text-base" />
              </div>
              <div>
                <h3 className="font-heading text-sm font-bold text-gray-900">Instant Rooms</h3>
                <p className="text-xs text-amber-600 font-medium flex items-center gap-1">
                  <span>Create & share passkey</span>
                  <i className="fa-solid fa-arrow-right text-[10px]" />
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div
              onClick={() => navigate('/guidelines')}
              className="group cursor-pointer rounded-2xl bg-white/90 hover:bg-white text-gray-800 p-3.5 flex items-center gap-3.5 shadow-md transition"
            >
              <div className="w-11 h-11 rounded-xl bg-emerald-500/15 text-emerald-600 flex items-center justify-center shrink-0 group-hover:bg-emerald-500 group-hover:text-white transition">
                <i className="fa-solid fa-book-open text-base" />
              </div>
              <div>
                <h3 className="font-heading text-sm font-bold text-gray-900">GD Guidelines</h3>
                <p className="text-xs text-emerald-600 font-medium flex items-center gap-1">
                  <span>View rules & rubric</span>
                  <i className="fa-solid fa-arrow-right text-[10px]" />
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div
              onClick={() => navigate('/feedback')}
              className="group cursor-pointer rounded-2xl bg-white/90 hover:bg-white text-gray-800 p-3.5 flex items-center gap-3.5 shadow-md transition sm:col-span-2 lg:col-span-1"
            >
              <div className="w-11 h-11 rounded-xl bg-amber-500/15 text-amber-600 flex items-center justify-center shrink-0 group-hover:bg-amber-500 group-hover:text-white transition">
                <i className="fa-solid fa-chart-line text-base" />
              </div>
              <div>
                <h3 className="font-heading text-sm font-bold text-gray-900">AI Scorecard</h3>
                <p className="text-xs text-amber-600 font-medium flex items-center gap-1">
                  <span>Preview sample report</span>
                  <i className="fa-solid fa-arrow-right text-[10px]" />
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import HomePage from './components/HomePage';
import JoinRoom from './components/JoinRoom';
import RoomDashboard from './pages/RoomDashboard';
import ReportPage from './pages/ReportPage';
import IntroVideo from './components/IntroVideo';
import AIFeedbackPage from './pages/AIFeedbackPage';
import GuidelinesPage from './pages/GuidelinesPage';

export default function App() {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={3500}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="dark"
      />

      {showIntro ? (
        <IntroVideo onComplete={() => setShowIntro(false)} />
      ) : (
        <Router>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/feedback/:passkey?" element={<AIFeedbackPage />} />
            <Route path="/guidelines" element={<GuidelinesPage />} />
            <Route path="/join" element={<JoinRoom />} />
            <Route path="/room/:id" element={<RoomDashboard />} />
            <Route path="/report/:sessionId" element={<ReportPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      )}
    </>
  );
}
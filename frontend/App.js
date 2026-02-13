import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { MedicineProvider } from './context/MedicineContext';
import ProtectedRoute from './components/ProtectedRoute';
import './App.css';

import Login from './pages/Login';
import SignUp from './pages/SignUp';
import EmailVerification from './pages/EmailVerification';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';

import Home from './pages/Home';
import AddMedicine from './pages/AddMedicine';
import Tracker from './pages/Tracker';
import Overview from './pages/Overview';
import Account from './pages/Account';

import Achievements from './pages/Achievements';
import AchievementDetail from './pages/AchievementDetail';
import Streaks from './pages/Streaks';
import Calendar from './pages/Calendar';
import LogicPuzzle from './pages/LogicPuzzle';
import LevelComplete from './pages/LevelComplete';
import WeekComplete from './pages/WeekComplete';

function App() {
  return (
    <AuthProvider>
      <MedicineProvider>
        <Router>
          <div className="App">
            <Routes>
              <Route path="/" element={<Navigate to="/login" replace />} />

              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<SignUp />} />
              <Route path="/email-verification" element={<EmailVerification />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/reset-password" element={<ResetPassword />} />

              <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
              <Route path="/add-medicine" element={<ProtectedRoute><AddMedicine /></ProtectedRoute>} />
              <Route path="/tracker" element={<ProtectedRoute><Tracker /></ProtectedRoute>} />
              <Route path="/overview" element={<ProtectedRoute><Overview /></ProtectedRoute>} />
              <Route path="/account" element={<ProtectedRoute><Account /></ProtectedRoute>} />

              <Route path="/achievements" element={<ProtectedRoute><Achievements /></ProtectedRoute>} />
              <Route path="/achievements/:id" element={<ProtectedRoute><AchievementDetail /></ProtectedRoute>} />
              <Route path="/streaks/:type" element={<ProtectedRoute><Streaks /></ProtectedRoute>} />
              <Route path="/calendar" element={<ProtectedRoute><Calendar /></ProtectedRoute>} />
              <Route path="/logic-puzzle" element={<ProtectedRoute><LogicPuzzle /></ProtectedRoute>} />
              <Route path="/level-complete" element={<ProtectedRoute><LevelComplete /></ProtectedRoute>} />
              <Route path="/week-complete" element={<ProtectedRoute><WeekComplete /></ProtectedRoute>} />

              <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
          </div>
        </Router>
      </MedicineProvider>
    </AuthProvider>
  );
}

export default App;

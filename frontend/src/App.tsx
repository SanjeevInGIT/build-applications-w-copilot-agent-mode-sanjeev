import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { UserProfile } from './components/UserProfile';
import { ActivityLogger } from './components/ActivityLogger';
function App() {
  return (
    <Router>
      {/* Navigation component can go here */}
      <Routes>
        <Route path="/profile" element={<UserProfile />} />
        <Route path="/log-activity" element={<ActivityLogger />} />
        {/* Other routes: dashboard, teams, leaderboard, suggestions */}
      </Routes>
    </Router>
  );
}
export default App;
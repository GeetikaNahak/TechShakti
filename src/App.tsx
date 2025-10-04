import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import Chatbot from './components/Chatbot';
import ComplaintForm from './components/ComplaintForm';
import ComplaintTracker from './components/ComplaintTracker';
import ComplaintDetails from './components/ComplaintDetails';
import LegalResources from './components/LegalResources';
import { User } from './types';
import { getCurrentUser } from './data/mockData';
import IntroPage from './components/Intro';

function App() {
  const [currentUser, setCurrentUser] = useState<User>(getCurrentUser());
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar 
          currentUser={currentUser}
          setCurrentUser={setCurrentUser}
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
        />
        
        <main className="pt-16">
          <Routes>
            <Route path="/" element={<Dashboard currentUser={currentUser} />} />
            <Route path="/chat" element={<Chatbot currentUser={currentUser} />} />
            <Route path="/file-complaint" element={<ComplaintForm currentUser={currentUser} />} />
            <Route path="/track-complaints" element={<ComplaintTracker currentUser={currentUser} />} />
            <Route path="/complaint/:id" element={<ComplaintDetails currentUser={currentUser} />} />
            <Route path="/resources" element={<LegalResources currentUser={currentUser} />} />
            <Route path="/intro" element={<IntroPage/>}/>
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
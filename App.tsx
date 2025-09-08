import React, { useState, useEffect } from 'react';
import LoginPage from './pages/LoginPage';
import LandingPage from './pages/LandingPage';
import ChatPage from './pages/ChatPage';
import MemoryKeeperPage from './pages/MemoryKeeperPage';
import PhdSupportPage from './pages/PhdSupportPage';
import NeedsPage from './pages/NeedsPage'; // Import the new page
import { User } from './types';
import { CURRENT_USER_KEY } from './constants';

// Defines the possible pages in the application for navigation
type Page = 'landing' | 'chat' | 'memory' | 'phd' | 'needs'; // Add 'needs' page

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentPage, setCurrentPage] = useState<Page>('landing');

  // On initial load, check if a user is stored in localStorage
  useEffect(() => {
    try {
      const storedUser = localStorage.getItem(CURRENT_USER_KEY);
      if (storedUser && (storedUser === 'Shagun' || storedUser === 'ShagunPaglu')) {
        setCurrentUser(storedUser as User);
      }
    } catch (error) {
        console.error("Failed to read user from localStorage", error);
    }
  }, []);

  // Handle user login
  const handleLogin = (user: User) => {
    try {
        localStorage.setItem(CURRENT_USER_KEY, user);
        setCurrentUser(user);
        setCurrentPage('landing');
    } catch (error) {
        console.error("Failed to save user to localStorage", error);
    }
  };

  // Handle user logout
  const handleLogout = () => {
    try {
        localStorage.removeItem(CURRENT_USER_KEY);
        setCurrentUser(null);
    } catch (error) {
        console.error("Failed to remove user from localStorage", error);
    }
  };

  // Handle navigation between pages
  const handleNavigate = (page: Page) => {
    setCurrentPage(page);
  };
  
  // If no user is logged in, show the login page
  if (!currentUser) {
    return <LoginPage onLogin={handleLogin} />;
  }

  // Render the current page based on the state
  switch (currentPage) {
    case 'landing':
      return <LandingPage currentUser={currentUser} onLogout={handleLogout} onNavigate={handleNavigate} />;
    case 'chat':
      return <ChatPage currentUser={currentUser} onLogout={handleLogout} onNavigate={handleNavigate} />;
    case 'memory':
      return <MemoryKeeperPage currentUser={currentUser} onLogout={handleLogout} onNavigate={handleNavigate} />;
    case 'phd':
      return <PhdSupportPage currentUser={currentUser} onLogout={handleLogout} onNavigate={handleNavigate} />;
    case 'needs': // Add the new case for the NeedsPage
      return <NeedsPage currentUser={currentUser} onLogout={handleLogout} onNavigate={handleNavigate} />;
    default:
      return <LandingPage currentUser={currentUser} onLogout={handleLogout} onNavigate={handleNavigate} />;
  }
};

export default App;

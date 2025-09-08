import React from 'react';
import Header from '../components/Header';
import TinyChat from '../components/TinyChat';
import { User } from '../types';
import { HeartIcon, PhdIcon, CuddleIcon, CheckInIcon, PawIcon } from '../components/icons/DashboardIcons';

interface LandingPageProps {
  currentUser: User;
  onLogout: () => void;
  onNavigate: (page: 'chat' | 'memory' | 'phd' | 'needs') => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ currentUser, onLogout, onNavigate }) => {
  // SVG paw pattern for the background, encoded as a data URI. It's subtle.
  const pawPattern = `data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 24 24'%3e%3cpath fill='rgba(255, 255, 255, 0.025)' d='M7.71 10.29c.79-.79 2.05-.79 2.83 0s.79 2.05 0 2.83c-.79.79-2.05.79-2.83 0s-.78-2.05 0-2.83zm3.18-5.3c1.1-.99 2.7-.99 3.79 0 1.1 1 1.1 2.6 0 3.59-1.1 1-2.7 1-3.79 0-1.1-.99-1.1-2.61 0-3.59zm-6.37 0c1.1-.99 2.7-.99 3.79 0 1.1 1 1.1 2.6 0 3.59-1.1 1-2.7 1-3.79 0-1.1-.99-1.1-2.61 0-3.59zm11.66 0c1.1-.99 2.7-.99 3.79 0 1.1 1 1.1 2.6 0 3.59-1.1 1-2.7 1-3.79 0-1.1-.99-1.1-2.61 0-3.59zm-1.1 8.2c-.79.79-2.05.79-2.83 0s-.79-2.05 0-2.83.79-2.05 2.83 0c.78.78.78 2.04 0 2.83zm-8.49-.01c-.79.79-2.05.79-2.83 0s-.79-2.05 0-2.83.79-2.05 2.83 0c.78.79.78 2.05 0 2.83zM12 11.5c-2.34 0-4.25 1.91-4.25 4.25 0 1.41.69 2.66 1.75 3.42V21c0 .55.45 1 1 1h3c.55 0 1-.45 1-1v-1.83c1.06-.76 1.75-2.01 1.75-3.42 0-2.34-1.91-4.25-4.25-4.25z'/%3e%3c/svg%3e`;

  return (
    <div 
        className="min-h-screen bg-gray-900 text-white font-sans"
        style={{ backgroundImage: `url("${pawPattern}")` }}
    >
      <Header onLogout={onLogout} />
      <main className="p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-4 text-center mb-2">
            <PawIcon className="w-8 h-8 text-pink-400/60 opacity-80" />
            <h1 className="text-3xl md:text-4xl font-bold">
                Welcome, <span className="text-pink-400">{currentUser}</span>!
            </h1>
            <PawIcon className="w-8 h-8 text-pink-400/60 opacity-80" />
          </div>

          <p className="text-center text-gray-400 mb-10">What are we doing today, my love?</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <DashboardCard
              icon={<HeartIcon />}
              title="Memory Keeper & Adventure Planner"
              description="Relive our best moments and plan our future adventures together."
              onClick={() => onNavigate('memory')}
              color="pink"
            />

            <DashboardCard
              icon={<PhdIcon />}
              title="PhD Support Zone"
              description="Progress trackers, motivational boosts, and tools for your research."
              onClick={() => onNavigate('phd')}
              color="indigo"
            />

            <DashboardCard
              icon={<CuddleIcon />}
              title="Mood & Needs Communicator"
              description="Instantly send a 'need for cuddles' notification or share how you're feeling."
              onClick={() => onNavigate('needs')}
              color="teal"
              disabled={false}
            />

            <DashboardCard
              icon={<CheckInIcon />}
              title="Daily Check-in"
              description="Track moods, progress, and share special moments from our day."
              onClick={() => {}}
              color="green"
              disabled={true}
            />
            
             <div 
                className="md:col-span-2 p-6 bg-gray-800 rounded-2xl border border-gray-700 hover:border-blue-500 hover:bg-gray-700 transition-all duration-300 cursor-pointer flex flex-col items-center justify-center text-center transform hover:-translate-y-1"
                onClick={() => onNavigate('chat')}
             >
                <h2 className="text-2xl font-bold text-blue-400 mb-2">Go to Full Chat</h2>
                <p className="text-gray-400">Open the dedicated chat window to talk across tabs.</p>
            </div>
          </div>
        </div>
      </main>
      { currentUser === 'Shagun' && <TinyChat currentUser={currentUser} /> }
    </div>
  );
};

interface DashboardCardProps {
    icon: React.ReactNode;
    title: string;
    description: string;
    onClick: () => void;
    color: 'pink' | 'indigo' | 'teal' | 'green';
    disabled?: boolean;
}

const DashboardCard: React.FC<DashboardCardProps> = ({ icon, title, description, onClick, color, disabled = false }) => {
    const colors = {
        pink: 'hover:border-pink-500 text-pink-400',
        indigo: 'hover:border-indigo-500 text-indigo-400',
        teal: 'hover:border-teal-500 text-teal-400',
        green: 'hover:border-green-500 text-green-400',
    };
    
    const disabledClasses = "opacity-50 cursor-not-allowed transform-none";
    
    return (
        <div 
            className={`p-6 bg-gray-800 rounded-2xl border border-gray-700 transition-all duration-300 flex flex-col items-start ${!disabled ? `cursor-pointer transform hover:-translate-y-1 ${colors[color]}` : disabledClasses }`}
            onClick={!disabled ? onClick : undefined}
        >
            <div className={`mb-4 p-3 rounded-full bg-gray-700`}>
                {icon}
            </div>
            <h2 className={`text-xl font-bold text-white mb-2`}>{title}</h2>
            <p className="text-gray-400 text-sm flex-grow">{description}</p>
            {disabled && (
                <div className="mt-4 text-xs font-semibold text-gray-500 uppercase">Coming Soon</div>
            )}
        </div>
    );
};

export default LandingPage;

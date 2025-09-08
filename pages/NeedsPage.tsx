import React, { useState } from 'react';
import Header from '../components/Header';
import { useLocalStorageChat } from '../hooks/useLocalStorageChat';
import { User } from '../types';
import { BackIcon, CuddleIcon, EncourageIcon, FocusIcon, SnackIcon } from '../components/icons/DashboardIcons';

interface NeedsPageProps {
  currentUser: User;
  onLogout: () => void;
  onNavigate: (page: 'landing') => void;
}

const NeedsPage: React.FC<NeedsPageProps> = ({ currentUser, onLogout, onNavigate }) => {
  const { sendMessage } = useLocalStorageChat();
  const [lastSent, setLastSent] = useState<string | null>(null);

  const handleSendNeed = (need: string, message: string) => {
    sendMessage(message, currentUser);
    setLastSent(need);
    setTimeout(() => setLastSent(null), 2000); // Reset after 2 seconds
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Header onLogout={onLogout} />
      <main className="p-4 md:p-8 max-w-2xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
            <button 
                onClick={() => onNavigate('landing')} 
                className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 text-pink-400 transition-colors"
                aria-label="Back to dashboard"
            >
                <BackIcon />
            </button>
            <h1 className="text-3xl md:text-4xl font-bold">How Are You Feeling?</h1>
        </div>
        
        <div className="text-center bg-gray-800 p-6 rounded-lg border border-gray-700 mb-8">
            <p className="text-gray-300">Let Paglu know what you need right now. Clicking a button will send a notification to the chat!</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <NeedButton
                icon={<CuddleIcon />}
                title="Need Cuddles"
                onClick={() => handleSendNeed('cuddles', '🚨 Emergency Cuddle Request! 🫂 Please report to the cuddle station immediately.')}
                color="teal"
                isSent={lastSent === 'cuddles'}
            />
            <NeedButton
                icon={<EncourageIcon />}
                title="Need Encouragement"
                onClick={() => handleSendNeed('encouragement', '💖 A boost of encouragement is needed! Please send supportive vibes.')}
                color="yellow"
                isSent={lastSent === 'encouragement'}
            />
            <NeedButton
                icon={<FocusIcon />}
                title="Need Focus Time"
                onClick={() => handleSendNeed('focus', '🤫 Shhh! I\'m entering deep focus mode. Please minimize distractions.')}
                color="blue"
                isSent={lastSent === 'focus'}
            />
             <NeedButton
                icon={<SnackIcon />}
                title="Snack Request"
                onClick={() => handleSendNeed('snack', ' snacking crisis is imminent! 🍪 A delicious snack delivery would save the day.')}
                color="orange"
                isSent={lastSent === 'snack'}
            />
        </div>
      </main>
    </div>
  );
};

interface NeedButtonProps {
    icon: React.ReactNode;
    title: string;
    onClick: () => void;
    color: 'teal' | 'yellow' | 'blue' | 'orange';
    isSent: boolean;
}

const NeedButton: React.FC<NeedButtonProps> = ({ icon, title, onClick, color, isSent }) => {
    const colors = {
        teal: 'border-teal-500/50 hover:bg-teal-500/20 text-teal-300',
        yellow: 'border-yellow-500/50 hover:bg-yellow-500/20 text-yellow-300',
        blue: 'border-blue-500/50 hover:bg-blue-500/20 text-blue-300',
        orange: 'border-orange-500/50 hover:bg-orange-500/20 text-orange-300',
    };

    return (
        <button
            onClick={onClick}
            className={`p-6 bg-gray-800 rounded-2xl border transition-all duration-300 flex flex-col items-center justify-center text-center transform hover:-translate-y-1 ${colors[color]}`}
        >
            <div className="mb-4">{icon}</div>
            <h2 className="text-xl font-bold text-white">{title}</h2>
            {isSent && <p className="text-sm font-semibold mt-2 text-green-400">Sent!</p>}
        </button>
    );
};


export default NeedsPage;

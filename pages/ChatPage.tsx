import React from 'react';
import Header from '../components/Header';
import ChatWindow from '../components/ChatWindow';
import MessageInput from '../components/MessageInput';
import { useLocalStorageChat } from '../hooks/useLocalStorageChat';
import { User } from '../types';

interface ChatPageProps {
  currentUser: User;
  onLogout: () => void;
  // Fix: Adding onNavigate prop for navigation
  onNavigate: (page: 'landing') => void;
}

const ChatPage: React.FC<ChatPageProps> = ({ currentUser, onLogout, onNavigate }) => {
  const { messages, sendMessage } = useLocalStorageChat();

  const handleSendMessage = (text: string) => {
    sendMessage(text, currentUser);
  };

  return (
    <div className="flex flex-col h-screen bg-gray-900 text-white">
      <div className="flex flex-col max-w-2xl mx-auto w-full h-full border border-gray-700 rounded-lg shadow-2xl overflow-hidden">
        <Header onLogout={onLogout} />
         {/* Fix: Adding a sub-header with a back button and better alignment */}
         <div className="p-2 flex justify-between items-center bg-gray-800 border-b border-gray-700">
            <button onClick={() => onNavigate('landing')} className="text-sm text-pink-400 hover:underline pl-2">
                &larr; Dashboard
            </button>
            <p className="text-sm font-medium text-white">Chatting as: {currentUser}</p>
            <div className="w-24"></div> {/* Spacer to help center the text */}
        </div>
        <ChatWindow messages={messages} currentUser={currentUser} />
        <MessageInput onSendMessage={handleSendMessage} />
      </div>
    </div>
  );
};

export default ChatPage;

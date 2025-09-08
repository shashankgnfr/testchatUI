import React, { useState } from 'react';
import ChatWindow from './ChatWindow';
import MessageInput from './MessageInput';
import { useLocalStorageChat } from '../hooks/useLocalStorageChat';
import { User } from '../types';
import { ChatIcon, CloseIcon } from './icons/ChatIcons';

interface TinyChatProps {
    currentUser: User;
}

const TinyChat: React.FC<TinyChatProps> = ({ currentUser }) => {
    const [isOpen, setIsOpen] = useState(false);
    const { messages, sendMessage } = useLocalStorageChat();

    const handleSendMessage = (text: string) => {
        sendMessage(text, currentUser);
    };

    if (!isOpen) {
        return (
            <button
                onClick={() => setIsOpen(true)}
                className="fixed bottom-6 right-6 w-16 h-16 bg-pink-600 text-white rounded-full shadow-2xl flex items-center justify-center hover:bg-pink-700 transition-transform transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-pink-500 z-50"
                aria-label="Open chat"
            >
                <ChatIcon />
            </button>
        );
    }

    return (
        <div className="fixed bottom-6 right-6 w-full max-w-sm h-[60vh] flex flex-col bg-gray-800 rounded-2xl shadow-2xl border border-gray-700 z-50 animate-slide-in">
            <div className="flex items-center justify-between p-3 border-b border-gray-700">
                <h3 className="font-bold text-white">Chat with Paglu</h3>
                <button
                    onClick={() => setIsOpen(false)}
                    className="p-1 text-gray-400 hover:text-white rounded-full hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500"
                    aria-label="Close chat"
                >
                    <CloseIcon />
                </button>
            </div>
            <ChatWindow messages={messages} currentUser={currentUser} />
            <MessageInput onSendMessage={handleSendMessage} />
        </div>
    );
};

export default TinyChat;

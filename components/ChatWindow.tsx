
import React, { useEffect, useRef } from 'react';
import { Message, User } from '../types';
import ChatBubble from './ChatBubble';

interface ChatWindowProps {
  messages: Message[];
  currentUser: User;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ messages, currentUser }) => {
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <div className="flex-1 p-4 overflow-y-auto bg-gray-800">
        {messages.length === 0 ? (
            <div className="flex items-center justify-center h-full">
                <p className="text-gray-500">
                    No messages yet. Open another tab and start chatting!
                </p>
            </div>
        ) : (
            <div className="space-y-4">
                {messages.map((msg) => (
                    <ChatBubble key={msg.id} message={msg} isCurrentUser={msg.sender === currentUser} />
                ))}
                <div ref={endOfMessagesRef} />
            </div>
        )}
    </div>
  );
};

export default ChatWindow;

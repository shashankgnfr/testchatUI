
import React from 'react';
import { Message } from '../types';

interface ChatBubbleProps {
  message: Message;
  isCurrentUser: boolean;
}

const ChatBubble: React.FC<ChatBubbleProps> = ({ message, isCurrentUser }) => {
  const bubbleAlignment = isCurrentUser ? 'justify-end' : 'justify-start';
  const bubbleColor = isCurrentUser ? 'bg-blue-600' : 'bg-gray-700';
  const time = new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <div className={`flex ${bubbleAlignment} animate-fade-in`}>
      <div className={`flex flex-col max-w-xs md:max-w-md`}>
        <div className={`px-4 py-2 rounded-lg shadow ${bubbleColor}`}>
          <p className="text-sm text-white">{message.text}</p>
        </div>
        <div className={`text-xs mt-1 ${isCurrentUser ? 'text-right' : 'text-left'} text-gray-500`}>
          <span>{message.sender}, {time}</span>
        </div>
      </div>
    </div>
  );
};

// Add fade-in animation to tailwind config or a style tag if needed.
// For simplicity, we'll rely on a small style addition in index.html if this were a real project.
// For now, `animate-fade-in` is a placeholder for a potential custom animation.
// A simple way without config is to add a style tag in index.html, but let's stick to pure tailwind classes.
// Let's assume a basic animation.
// We can define a keyframe animation and class using a style tag in the head of index.html for a full solution.
// But since we can't do that, we rely on standard tailwind animations or none.
// For a better look, let's use tailwind's default `animate-pulse` briefly on load for effect. Let's adjust this. No, that's not right.
// Let's remove the custom animation class for now to keep it strictly within the provided tailwind CDN.
// Re-evaluating: a simple custom CSS class won't hurt, but the prompt says no CSS files. Let's just make it look good statically.
// Let's just remove `animate-fade-in` and ensure the rest looks great.

const ChatBubbleFinal: React.FC<ChatBubbleProps> = ({ message, isCurrentUser }) => {
    const bubbleAlignment = isCurrentUser ? 'justify-end' : 'justify-start';
    const bubbleColor = isCurrentUser ? 'bg-blue-700' : 'bg-gray-600';
    const time = new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  
    return (
      <div className={`flex ${bubbleAlignment}`}>
        <div className={`flex flex-col max-w-xs md:max-w-md`}>
          <div className={`px-4 py-2 rounded-2xl shadow ${bubbleColor}`}>
            <p className="text-sm text-white break-words">{message.text}</p>
          </div>
          <div className={`text-xs mt-1 px-2 ${isCurrentUser ? 'text-right' : 'text-left'} text-gray-500`}>
            <span>{message.sender}, {time}</span>
          </div>
        </div>
      </div>
    );
  };
  
export default ChatBubbleFinal;


import { useState, useEffect, useCallback } from 'react';
import { Message, User } from '../types';
import { CHAT_MESSAGES_KEY } from '../constants';

export const useLocalStorageChat = () => {
  const [messages, setMessages] = useState<Message[]>([]);

  useEffect(() => {
    try {
      const storedMessages = localStorage.getItem(CHAT_MESSAGES_KEY);
      if (storedMessages) {
        setMessages(JSON.parse(storedMessages));
      }
    } catch (error) {
      console.error("Failed to parse messages from localStorage", error);
      setMessages([]);
    }
  }, []);

  const handleStorageChange = useCallback((event: StorageEvent) => {
    if (event.key === CHAT_MESSAGES_KEY && event.newValue) {
      try {
        setMessages(JSON.parse(event.newValue));
      } catch (error) {
        console.error("Failed to parse messages from storage event", error);
      }
    }
  }, []);

  useEffect(() => {
    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [handleStorageChange]);

  const sendMessage = (text: string, sender: User) => {
    if (!text.trim()) return;

    const newMessage: Message = {
      id: `${Date.now()}-${Math.random()}`,
      text,
      sender,
      timestamp: Date.now(),
    };

    try {
        // Fix: Use the component's state as the source of truth, not localStorage.
        const updatedMessages = [...messages, newMessage];
        
        localStorage.setItem(CHAT_MESSAGES_KEY, JSON.stringify(updatedMessages));
        setMessages(updatedMessages); // Update state for the current tab
    } catch (error) {
        console.error("Failed to send message", error);
    }
  };

  const clearChat = () => {
    try {
      localStorage.setItem(CHAT_MESSAGES_KEY, JSON.stringify([]));
      setMessages([]);
    } catch (error) {
      console.error("Failed to clear chat", error);
    }
  };

  return { messages, sendMessage, clearChat };
};

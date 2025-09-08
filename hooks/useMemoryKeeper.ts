// Fix: Populating file with a custom hook to manage "memories".
import { useState, useEffect } from 'react';
import { Memory } from '../types';
import { MEMORIES_KEY } from '../constants';

const initialMemories: Memory[] = [
    {
        id: '1',
        title: 'Our First Date',
        description: 'We went to that small cafe downtown. It was raining, but we didn\'t care. You were wearing that blue dress.',
        date: '2022-10-26',
        image: 'https://storage.googleapis.com/aai-web-samples/previews/first-date.png',
        rating: 5,
    },
    {
        id: '2',
        title: 'Trip to Leopard Trail',
        description: 'That amazing hike we took. The view from the top was breathtaking, and we saw so many beautiful birds. Unforgettable.',
        date: '2023-07-15',
        image: 'https://storage.googleapis.com/aai-web-samples/previews/hiking-trail.png',
        rating: 4,
    }
];

export const useMemoryKeeper = () => {
    const [memories, setMemories] = useState<Memory[]>([]);

    useEffect(() => {
        try {
            const storedMemories = localStorage.getItem(MEMORIES_KEY);
            if (storedMemories) {
                const parsedMemories = JSON.parse(storedMemories);
                if(Array.isArray(parsedMemories) && parsedMemories.length > 0) {
                    setMemories(parsedMemories);
                } else {
                    localStorage.setItem(MEMORIES_KEY, JSON.stringify(initialMemories));
                    setMemories(initialMemories);
                }
            } else {
                localStorage.setItem(MEMORIES_KEY, JSON.stringify(initialMemories));
                setMemories(initialMemories);
            }
        } catch (error) {
            console.error("Failed to load memories from localStorage", error);
            setMemories(initialMemories);
        }
    }, []);

    const addMemory = (memory: Omit<Memory, 'id'>) => {
        const newMemory: Memory = {
            id: `${Date.now()}`,
            ...memory
        };
        const updatedMemories = [...memories, newMemory];
        localStorage.setItem(MEMORIES_KEY, JSON.stringify(updatedMemories));
        setMemories(updatedMemories);
    };

    const deleteMemory = (id: string) => {
        const updatedMemories = memories.filter(mem => mem.id !== id);
        localStorage.setItem(MEMORIES_KEY, JSON.stringify(updatedMemories));
        setMemories(updatedMemories);
    };

    const updateMemoryRating = (id: string, rating: number) => {
        const updatedMemories = memories.map(mem => 
            mem.id === id ? { ...mem, rating } : mem
        );
        localStorage.setItem(MEMORIES_KEY, JSON.stringify(updatedMemories));
        setMemories(updatedMemories);
    };


    return { memories, addMemory, deleteMemory, updateMemoryRating };
};
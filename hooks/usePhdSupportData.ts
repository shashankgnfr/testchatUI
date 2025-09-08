import { useState, useEffect } from 'react';
import { PhdTask } from '../types';
import { PHD_TASKS_KEY } from '../constants';

const initialTasks: PhdTask[] = [
    {
        id: '1',
        title: 'Draft Chapter 1: Introduction',
        current: 4500,
        target: 10000,
        unit: 'words',
        deadline: '2024-09-30',
    },
    {
        id: '2',
        title: 'Complete Literature Review',
        current: 35,
        target: 50,
        unit: 'papers read',
        deadline: '2024-08-15',
    },
];

export const usePhdSupportData = () => {
    const [tasks, setTasks] = useState<PhdTask[]>([]);

    useEffect(() => {
        try {
            const storedTasks = localStorage.getItem(PHD_TASKS_KEY);
            if (storedTasks) {
                const parsedTasks = JSON.parse(storedTasks);
                if (Array.isArray(parsedTasks) && parsedTasks.length > 0) {
                    setTasks(parsedTasks);
                } else {
                    localStorage.setItem(PHD_TASKS_KEY, JSON.stringify(initialTasks));
                    setTasks(initialTasks);
                }
            } else {
                localStorage.setItem(PHD_TASKS_KEY, JSON.stringify(initialTasks));
                setTasks(initialTasks);
            }
        } catch (error) {
            console.error("Failed to load PhD tasks from localStorage", error);
            setTasks(initialTasks);
        }
    }, []);

    const addTask = (task: Omit<PhdTask, 'id' | 'current'>) => {
        const newTask: PhdTask = {
            id: `${Date.now()}`,
            current: 0,
            ...task
        };
        const updatedTasks = [...tasks, newTask];
        localStorage.setItem(PHD_TASKS_KEY, JSON.stringify(updatedTasks));
        setTasks(updatedTasks);
    };

    const updateTaskProgress = (id: string, current: number) => {
        const updatedTasks = tasks.map(task =>
            task.id === id ? { ...task, current: Math.max(0, current) } : task
        );
        localStorage.setItem(PHD_TASKS_KEY, JSON.stringify(updatedTasks));
        setTasks(updatedTasks);
    };

    const deleteTask = (id: string) => {
        const updatedTasks = tasks.filter(task => task.id !== id);
        localStorage.setItem(PHD_TASKS_KEY, JSON.stringify(updatedTasks));
        setTasks(updatedTasks);
    };

    return { tasks, addTask, updateTaskProgress, deleteTask };
};
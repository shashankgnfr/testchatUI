import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import Header from '../components/Header';
import { User } from '../types';
import { BackIcon, PhdIcon } from '../components/icons/DashboardIcons';
import { usePhdSupportData } from '../hooks/usePhdSupportData';
import { PhdTask } from '../types';


// --- Reusable Progress Bar Component ---
interface ProgressBarProps {
  current: number;
  target: number;
  unit: string;
}
const ProgressBar: React.FC<ProgressBarProps> = ({ current, target, unit }) => {
    const percentage = target > 0 ? Math.min((current / target) * 100, 100) : 0;
    return (
        <div>
            <div className="flex justify-between items-center mb-1 text-sm">
                <span className="font-medium text-indigo-200">{percentage.toFixed(0)}% Complete</span>
                <span className="text-gray-400">{current.toLocaleString()} / {target.toLocaleString()} {unit}</span>
            </div>
            <div className="w-full bg-gray-600 rounded-full h-2.5">
                <div 
                    className="bg-indigo-500 h-2.5 rounded-full transition-all duration-500" 
                    style={{ width: `${percentage}%` }}
                ></div>
            </div>
        </div>
    );
};

// --- Task Item Component ---
interface TaskItemProps {
    task: PhdTask;
    onUpdate: (id: string, current: number) => void;
    onDelete: (id: string) => void;
}
const TaskItem: React.FC<TaskItemProps> = ({ task, onUpdate, onDelete }) => {
    const [currentProgress, setCurrentProgress] = useState(task.current);

    const handleUpdate = (e: React.FormEvent) => {
        e.preventDefault();
        onUpdate(task.id, Number(currentProgress));
    };
    
    const isOverdue = new Date(task.deadline) < new Date() && task.current < task.target;

    return (
        <div className="bg-gray-700/50 p-4 rounded-lg border border-gray-600 space-y-3">
            <div className="flex justify-between items-start">
                <div>
                    <h3 className="font-bold text-white">{task.title}</h3>
                    <p className={`text-sm ${isOverdue ? 'text-red-400 font-semibold' : 'text-gray-400'}`}>
                        Deadline: {new Date(task.deadline).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })}
                    </p>
                </div>
                 <button 
                    onClick={() => onDelete(task.id)}
                    className="p-1 rounded-full text-gray-400 hover:text-red-500 hover:bg-gray-600 transition-colors"
                    aria-label="Delete task"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>
            <ProgressBar current={task.current} target={task.target} unit={task.unit} />
            <form onSubmit={handleUpdate} className="flex items-center gap-2">
                <input 
                    type="number" 
                    value={currentProgress}
                    onChange={(e) => setCurrentProgress(Number(e.target.value))}
                    className="w-full px-3 py-1 bg-gray-600 border border-gray-500 rounded-md text-sm focus:ring-indigo-500 focus:border-indigo-500"
                    aria-label={`Update progress for ${task.title}`}
                />
                <button type="submit" className="px-3 py-1 bg-indigo-600 text-white text-sm font-semibold rounded-md hover:bg-indigo-700 transition-colors">
                    Update
                </button>
            </form>
        </div>
    );
};


interface PhdSupportPageProps {
  currentUser: User;
  onLogout: () => void;
  onNavigate: (page: 'landing') => void;
}

const PhdSupportPage: React.FC<PhdSupportPageProps> = ({ currentUser, onLogout, onNavigate }) => {
  const [motivation, setMotivation] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [isFormVisible, setIsFormVisible] = useState(false);

  // PhD Task Management
  const { tasks, addTask, updateTaskProgress, deleteTask } = usePhdSupportData();
  const [title, setTitle] = useState('');
  const [target, setTarget] = useState(100);
  const [unit, setUnit] = useState('words');
  const [deadline, setDeadline] = useState('');

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    addTask({ title, target, unit, deadline });
    // Reset form
    setTitle('');
    setTarget(100);
    setUnit('words');
    setDeadline('');
    setIsFormVisible(false);
  };

  const getMotivation = async () => {
    setIsLoading(true);
    setError('');
    setMotivation('');
    try {
      if (!process.env.API_KEY) {
        throw new Error("API key is missing. Please ensure the API_KEY environment variable is set.");
      }
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `You are a supremely supportive and loving partner. Your partner, Shagun, is a brilliant PhD student who is feeling a bit overwhelmed. Write a short, personalized, and incredibly sweet message of encouragement (about 2-3 sentences) for her. Address her as "my dearest Shagun" or "my brilliant Shagun" and sign off with love from "your Paglu". Keep it heartwarming and uplifting.`;
      
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });

      const text = response.text;
      setMotivation(text);
    } catch (e) {
      console.error(e);
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
      setError(`Failed to get motivation. Please check your API key and network. Error: ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Header onLogout={onLogout} />
      <main className="p-4 md:p-8 max-w-2xl mx-auto space-y-10">
        <div className="flex items-center gap-4">
            <button 
                onClick={() => onNavigate('landing')} 
                className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 text-pink-400 transition-colors"
                aria-label="Back to dashboard"
            >
                <BackIcon />
            </button>
            <h1 className="text-3xl md:text-4xl font-bold">PhD Support Zone</h1>
        </div>

        {/* Motivation Section */}
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 text-center">
            {/* ... Motivation content from previous step ... */}
             <div className="flex justify-center mb-4">
                <PhdIcon />
            </div>
            <h2 className="text-2xl font-semibold text-indigo-400 mb-2">Feeling Overwhelmed, Shagun?</h2>
            <p className="text-gray-300 mb-6">
                Click the button below to get a little boost of motivation from your biggest fan, Paglu.
            </p>
            <button
                onClick={getMotivation}
                disabled={isLoading}
                className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-transform transform hover:scale-105 disabled:opacity-50 disabled:cursor-wait"
            >
                {isLoading ? 'Thinking...' : 'Get Motivation'}
            </button>
             {isLoading && (
                <div className="mt-6">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-400 mx-auto"></div>
                </div>
            )}
            {error && (
                <div className="mt-6 p-4 bg-red-900/50 border border-red-700 rounded-lg text-red-300">
                    <p>{error}</p>
                </div>
            )}
            {motivation && !isLoading && (
                <div className="mt-6 p-6 bg-gray-700/50 border border-gray-600 rounded-lg text-left animate-slide-in">
                    <p className="text-lg whitespace-pre-wrap font-serif italic text-indigo-200">{motivation}</p>
                </div>
            )}
        </div>

        {/* Progress Tracker Section */}
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">PhD Progress Tracker</h2>
                <button 
                    onClick={() => setIsFormVisible(!isFormVisible)}
                    className="px-4 py-2 bg-pink-600 text-white font-semibold rounded-lg hover:bg-pink-700 transition-transform transform hover:scale-105"
                >
                    {isFormVisible ? 'Cancel' : 'Add New Goal'}
                </button>
            </div>

            {isFormVisible && (
                <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 animate-slide-in">
                    <form onSubmit={handleAddTask} className="space-y-4">
                         <div>
                            <label htmlFor="title" className="block text-sm font-medium text-gray-300 mb-1">Goal / Task</label>
                            <input type="text" id="title" value={title} onChange={e => setTitle(e.target.value)} required className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:ring-pink-500 focus:border-pink-500" />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="target" className="block text-sm font-medium text-gray-300 mb-1">Target</label>
                                <input type="number" id="target" value={target} onChange={e => setTarget(Number(e.target.value))} min="1" required className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:ring-pink-500 focus:border-pink-500" />
                            </div>
                             <div>
                                <label htmlFor="unit" className="block text-sm font-medium text-gray-300 mb-1">Unit</label>
                                <input type="text" id="unit" value={unit} onChange={e => setUnit(e.target.value)} required className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:ring-pink-500 focus:border-pink-500" />
                            </div>
                        </div>
                         <div>
                            <label htmlFor="deadline" className="block text-sm font-medium text-gray-300 mb-1">Deadline</label>
                            <input type="date" id="deadline" value={deadline} onChange={e => setDeadline(e.target.value)} required className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:ring-pink-500 focus:border-pink-500" />
                        </div>
                        <div className="flex justify-end">
                            <button type="submit" className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors">Save Goal</button>
                        </div>
                    </form>
                </div>
            )}
            
            {/* Task List */}
            <div className="space-y-4">
                {tasks.length > 0 ? (
                    tasks
                        .slice()
                        .sort((a,b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime())
                        .map(task => (
                            <TaskItem key={task.id} task={task} onUpdate={updateTaskProgress} onDelete={deleteTask} />
                        ))
                ) : (
                    <div className="text-center py-10 bg-gray-800 rounded-lg">
                        <p className="text-gray-400">No goals set yet. Add a new goal to get started!</p>
                    </div>
                )}
            </div>
        </div>
      </main>
    </div>
  );
};

export default PhdSupportPage;
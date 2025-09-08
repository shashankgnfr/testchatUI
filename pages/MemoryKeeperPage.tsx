// Fix: Populating MemoryKeeperPage to display memories.
import React, { useState } from 'react';
import Header from '../components/Header';
import { useMemoryKeeper } from '../hooks/useMemoryKeeper';
import { User } from '../types';
import { BackIcon, StarIcon } from '../components/icons/DashboardIcons';

interface MemoryKeeperPageProps {
  currentUser: User;
  onLogout: () => void;
  onNavigate: (page: 'landing' | 'chat' | 'memory') => void;
}

const StarRating: React.FC<{
    rating: number;
    onRatingChange?: (rating: number) => void;
    interactive?: boolean;
}> = ({ rating, onRatingChange, interactive = false }) => {
    const [hoverRating, setHoverRating] = useState(0);

    return (
        <div className="flex items-center">
            {[1, 2, 3, 4, 5].map((star) => (
                <button
                    key={star}
                    type="button"
                    className={`text-yellow-400 transition-transform ${interactive ? 'cursor-pointer hover:scale-125' : 'cursor-default'}`}
                    onClick={() => interactive && onRatingChange?.(star)}
                    onMouseEnter={() => interactive && setHoverRating(star)}
                    onMouseLeave={() => interactive && setHoverRating(0)}
                    aria-label={`Rate ${star} stars`}
                >
                    <StarIcon filled={star <= (hoverRating || rating)} />
                </button>
            ))}
        </div>
    );
};

const MemoryKeeperPage: React.FC<MemoryKeeperPageProps> = ({ currentUser, onLogout, onNavigate }) => {
  const { memories, addMemory, deleteMemory, updateMemoryRating } = useMemoryKeeper();
  
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [image, setImage] = useState('');
  const [rating, setRating] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !date.trim()) {
      alert('Title and Date are required fields.');
      return;
    }
    addMemory({ title, description, date, image, rating: rating > 0 ? rating : undefined });
    // Reset form and hide it
    setTitle('');
    setDescription('');
    setDate('');
    setImage('');
    setRating(0);
    setIsFormVisible(false);
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Header onLogout={onLogout} />
      <main className="p-4 md:p-8 max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
                <button 
                    onClick={() => onNavigate('landing')} 
                    className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 text-pink-400 transition-colors"
                    aria-label="Back to dashboard"
                >
                    <BackIcon />
                </button>
                <h1 className="text-3xl md:text-4xl font-bold">Our Memories</h1>
            </div>
            {!isFormVisible && (
                 <button 
                    onClick={() => setIsFormVisible(true)}
                    className="px-4 py-2 bg-pink-600 text-white font-semibold rounded-lg hover:bg-pink-700 transition-transform transform hover:scale-105"
                 >
                    Add New Memory
                 </button>
            )}
        </div>

        {isFormVisible && (
            <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 mb-8 animate-slide-in">
                <h2 className="text-2xl font-semibold text-white mb-4">Add a New Memory or Plan</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="title" className="block text-sm font-medium text-gray-300 mb-1">Title*</label>
                            <input type="text" id="title" value={title} onChange={e => setTitle(e.target.value)} required className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:ring-pink-500 focus:border-pink-500" />
                        </div>
                        <div>
                            <label htmlFor="date" className="block text-sm font-medium text-gray-300 mb-1">Date*</label>
                            <input type="date" id="date" value={date} onChange={e => setDate(e.target.value)} required max={today} className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:ring-pink-500 focus:border-pink-500" />
                        </div>
                    </div>
                    <div>
                        <label htmlFor="description" className="block text-sm font-medium text-gray-300 mb-1">Description</label>
                        <textarea id="description" value={description} onChange={e => setDescription(e.target.value)} rows={3} className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:ring-pink-500 focus:border-pink-500"></textarea>
                    </div>
                     <div>
                        <label htmlFor="image" className="block text-sm font-medium text-gray-300 mb-1">Image URL (Optional)</label>
                        <input type="url" id="image" value={image} onChange={e => setImage(e.target.value)} placeholder="https://example.com/image.png" className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:ring-pink-500 focus:border-pink-500" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Rating</label>
                        <StarRating rating={rating} onRatingChange={setRating} interactive={true} />
                    </div>
                    <div className="flex justify-end gap-4 pt-2">
                        <button type="button" onClick={() => setIsFormVisible(false)} className="px-4 py-2 bg-gray-600 text-white font-semibold rounded-lg hover:bg-gray-500 transition-colors">Cancel</button>
                        <button type="submit" className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors">Save Memory</button>
                    </div>
                </form>
            </div>
        )}

        {memories.length === 0 ? (
            <div className="text-center py-16 bg-gray-800 rounded-lg">
                <p className="text-gray-400">No memories saved yet. Let's make some!</p>
            </div>
        ) : (
            <div className="space-y-6">
                {memories
                    .slice() // Create a copy to avoid mutating the original array
                    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()) // Sort by date descending
                    .map((memory) => (
                    <div key={memory.id} className="bg-gray-800 p-6 rounded-lg border border-gray-700 flex flex-col md:flex-row gap-6 items-start relative">
                        {memory.image && (
                            <img src={memory.image} alt={memory.title} className="w-full md:w-48 h-48 object-cover rounded-md" />
                        )}
                        <div className="flex-1">
                            <span className="text-sm text-gray-400">{new Date(memory.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })}</span>
                            <h2 className="text-2xl font-semibold text-pink-400 mt-1">{memory.title}</h2>
                            <p className="text-gray-300 mt-2 whitespace-pre-wrap">{memory.description}</p>
                            <div className="mt-4">
                                <StarRating rating={memory.rating || 0} onRatingChange={(newRating) => updateMemoryRating(memory.id, newRating)} interactive={true} />
                            </div>
                        </div>
                        <button 
                            onClick={() => deleteMemory(memory.id)}
                            className="absolute top-4 right-4 p-1 rounded-full bg-gray-700/50 hover:bg-gray-600 text-gray-400 hover:text-red-500 transition-colors"
                            aria-label="Delete memory"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                ))}
            </div>
        )}
      </main>
    </div>
  );
};

export default MemoryKeeperPage;
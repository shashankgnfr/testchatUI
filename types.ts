// Fix: Defining User, Message, and Memory types.
export type User = 'Shagun' | 'ShagunPaglu';

export interface Message {
  id: string;
  text: string;
  sender: User;
  timestamp: number;
}

export interface Memory {
    id: string;
    title: string;
    description: string;
    date: string;
    image?: string;
    rating?: number;
}

export interface PhdTask {
    id: string;
    title: string;
    current: number;
    target: number;
    unit: string;
    deadline: string;
}
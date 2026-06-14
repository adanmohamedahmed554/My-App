import React, { createContext, useContext, useMemo, useState } from 'react';

type Profile = {
  id: string;
  name: string;
  age: number;
  location: string;
  bio: string;
  hobbies: string[];
  avatar: string;
};

type Message = {
  id: string;
  sender: 'you' | 'match';
  content: string;
  time: string;
};

type User = {
  name: string;
  email: string;
};

type AppContextValue = {
  user: User | null;
  profiles: Profile[];
  activeMatch: Profile | null;
  chatHistory: Message[];
  handleLogin: (name: string, email: string) => void;
  handleSwipe: (direction: 'like' | 'pass') => void;
  sendMessage: (content: string) => void;
};

const AppContext = createContext<AppContextValue | undefined>(undefined);

const sampleProfiles: Profile[] = [
  {
    id: 'p1',
    name: 'Mia',
    age: 28,
    location: 'Brooklyn, NY',
    bio: 'Coffee lover, museum explorer, and part-time poet.',
    hobbies: ['Live music', 'Sunset walks', 'Art classes'],
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'p2',
    name: 'Noah',
    age: 31,
    location: 'Austin, TX',
    bio: 'Food truck fan with a side hustle in indie photography.',
    hobbies: ['Street food', 'Road trips', 'Analog cameras'],
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'p3',
    name: 'Lena',
    age: 26,
    location: 'Seattle, WA',
    bio: 'Ocean swimmer who never says no to a spontaneous getaway.',
    hobbies: ['Kayaking', 'Brunch spots', 'Travel blogs'],
    avatar: 'https://images.unsplash.com/photo-1502685104226-ee32379fefbe?auto=format&fit=crop&w=600&q=80',
  },
];

const initialMessages: Message[] = [
  { id: 'm1', sender: 'match', content: 'Hey there! Your travel photos are amazing.', time: '9:12 AM' },
  { id: 'm2', sender: 'you', content: 'Thanks! I love exploring new cities. What’s your favorite destination?', time: '9:14 AM' },
];

export const AppProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profiles, setProfiles] = useState<Profile[]>(sampleProfiles);
  const [activeMatch, setActiveMatch] = useState<Profile | null>(sampleProfiles[0]);
  const [chatHistory, setChatHistory] = useState<Message[]>(initialMessages);

  const handleLogin = (name: string, email: string) => {
    setUser({ name, email });
  };

  const handleSwipe = (direction: 'like' | 'pass') => {
    setProfiles((current) => current.slice(1));
    if (direction === 'like' && profiles.length > 0) {
      setActiveMatch(profiles[0]);
      setChatHistory((messages) => [
        ...messages,
        { id: `m${messages.length + 1}`, sender: 'match', content: 'I liked your profile too! Want to say hi?', time: 'Now' },
      ]);
    }
  };

  const sendMessage = (content: string) => {
    setChatHistory((messages) => [
      ...messages,
      { id: `m${messages.length + 1}`, sender: 'you', content, time: 'Now' },
    ]);
  };

  const value = useMemo(
    () => ({ user, profiles, activeMatch, chatHistory, handleLogin, handleSwipe, sendMessage }),
    [user, profiles, activeMatch, chatHistory],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};

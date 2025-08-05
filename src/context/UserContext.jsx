import React, { createContext, useContext, useState } from 'react';

const UserContext = createContext();

export function UserProvider({ children }) {
  const [user, setUser] = useState({
    id: null,
    name: 'Guest',
    email: '',
    subscriptionTier: 'free', // free, premium
    walletAddress: null,
    completedLessons: [],
    completedTutorials: []
  });

  const updateUser = (updates) => {
    setUser(prev => ({ ...prev, ...updates }));
  };

  const isPremium = () => user.subscriptionTier === 'premium';

  const markLessonCompleted = (lessonId) => {
    if (!user.completedLessons.includes(lessonId)) {
      updateUser({
        completedLessons: [...user.completedLessons, lessonId]
      });
    }
  };

  const markTutorialCompleted = (tutorialId) => {
    if (!user.completedTutorials.includes(tutorialId)) {
      updateUser({
        completedTutorials: [...user.completedTutorials, tutorialId]
      });
    }
  };

  return (
    <UserContext.Provider value={{
      user,
      updateUser,
      isPremium,
      markLessonCompleted,
      markTutorialCompleted
    }}>
      {children}
    </UserContext.Provider>
  );
}

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
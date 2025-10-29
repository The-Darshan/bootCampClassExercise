import { createContext, useState } from 'react';

const UserContext = createContext();

export default function UserProvider({ children }) {
  const [userProfile, setUserProfile] = useState({
    name: 'John Doe',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
    bio: 'Frontend Developer | React Enthusiast',
    email: 'john@example.com',
  });

  const updateProfile = (newProfile) => {
    setUserProfile({ ...userProfile, ...newProfile });
  };

  return (
    <UserContext.Provider value={{ userProfile, updateProfile }}>
      {children}
    </UserContext.Provider>
  );
}

export { UserContext };

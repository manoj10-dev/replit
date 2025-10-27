import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

const USERS = {
  'student@achievex.com': {
    email: 'student@achievex.com',
    password: 'student123',
    role: 'student',
    name: 'Alex Johnson',
    rollNumber: 'STU2024001',
    profilePicture: null
  },
  'teacher@achievex.com': {
    email: 'teacher@achievex.com',
    password: 'teacher123',
    role: 'teacher',
    name: 'Dr. Sarah Williams',
    profilePicture: null
  }
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('achievex_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    const user = USERS[email];
    if (user && user.password === password) {
      const userData = { ...user };
      delete userData.password;
      setUser(userData);
      localStorage.setItem('achievex_user', JSON.stringify(userData));
      return { success: true, role: user.role };
    }
    return { success: false, error: 'Invalid credentials' };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('achievex_user');
  };

  const updateProfile = (updates) => {
    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);
    localStorage.setItem('achievex_user', JSON.stringify(updatedUser));
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updateProfile, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

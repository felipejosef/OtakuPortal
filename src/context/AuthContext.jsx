import { createContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
export const AuthContext = createContext();


export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem('startAnimeUser');
    return storedUser ? JSON.parse(storedUser) : null;
  });
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const storedUser = localStorage.getItem('startAnimeUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);
  const login = (email) => {
    const fakeUser = { email: email, name: 'Fulano' }; 
    localStorage.setItem('startAnimeUser', JSON.stringify(fakeUser));
    setUser(fakeUser);
    navigate('/series'); 
  };
  const logout = () => {
    localStorage.removeItem('startAnimeUser');
    setUser(null);
    navigate('/');
  };
  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout, loading }}>
      
      {!loading && children}
    </AuthContext.Provider>
  );
};
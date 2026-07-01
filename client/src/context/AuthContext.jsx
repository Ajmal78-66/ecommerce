import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import API from '../utils/api';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [loading, setLoading] = useState(!!localStorage.getItem('token'));

  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }

    API.get('/auth/me')
      .then(({ data }) => setUser(data.user))
      .catch(() => {
        localStorage.removeItem('token');
        setToken(null);
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, [token]);

  const login = (newToken, userData) => {
    localStorage.setItem('token', newToken);
    setToken(newToken);
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
  };

  const authFetch = useCallback((url, options = {}) => {
    const { method = 'get', body, headers, ...rest } = options;
    const requestMethod = method.toLowerCase();

    switch (requestMethod) {
      case 'get':
        return API.get(url, { ...rest, headers });
      case 'post':
        return API.post(url, typeof body === 'string' ? JSON.parse(body) : body, {
          ...rest,
          headers,
        });
      case 'put':
        return API.put(url, typeof body === 'string' ? JSON.parse(body) : body, {
          ...rest,
          headers,
        });
      case 'delete':
        return API.delete(url, { ...rest, headers });
      default:
        return API.get(url, { ...rest, headers });
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, token, loading, login, logout, authFetch, isAuthenticated: !!user }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

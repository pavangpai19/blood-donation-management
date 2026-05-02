import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authService } from '../services/api';
import { toApiBloodGroup } from '../utils/bloodGroups';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('lifeflow_user');
      const token = localStorage.getItem('token');
      if (stored && token) {
        setUser(JSON.parse(stored));
      } else {
        localStorage.removeItem('lifeflow_user');
        localStorage.removeItem('token');
      }
    } catch {
      localStorage.removeItem('lifeflow_user');
      localStorage.removeItem('token');
    }
    setLoading(false);
  }, []);

  const login = useCallback(async ({ email, password, role }) => {
    try {
      const response = await authService.login({ email, password });
      const { user: userData, accessToken } = response.data;
      
      const loggedInUser = {
        ...userData,
        id: userData.userId || userData.id,
        role: userData.role ? userData.role.toLowerCase() : role?.toLowerCase()
      };

      if (role && loggedInUser.role !== role.toLowerCase()) {
        throw new Error('User role does not match login type');
      }

      localStorage.setItem('lifeflow_user', JSON.stringify(loggedInUser));
      localStorage.setItem('token', accessToken);
      setUser(loggedInUser);
      return loggedInUser;
    } catch (err) {
      throw new Error(err.response?.data?.message || err.message || 'Login failed');
    }
  }, []);

  const register = useCallback(async (data) => {
    try {
      const payload = {
        ...data,
        role: data.role.toUpperCase(),
        verificationKey: data.verificationKey,
        location: data.location || 'Bengaluru',
      };

      if (data.role.toLowerCase() === 'donor') {
        payload.bloodGroup = toApiBloodGroup(data.bloodType);
        payload.latitude = data.latitude || 12.9716;
        payload.longitude = data.longitude || 77.5946;
      }

      await authService.register(payload);
      
      // Auto login after success
      return await login({ email: data.email, password: data.password, role: data.role });
    } catch (err) {
      throw new Error(err.response?.data?.message || err.message || 'Registration failed');
    }
  }, [login]);

  const logout = useCallback(() => {
    localStorage.removeItem('lifeflow_user');
    localStorage.removeItem('token');
    setUser(null);
  }, []);

  const value = {
    user,
    loading,
    isAuthenticated: !!user,
    login,
    register,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

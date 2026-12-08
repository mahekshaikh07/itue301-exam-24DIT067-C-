import { createContext, useCallback, useContext, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // Load saved login (so refresh does not log out)
  const saved = JSON.parse(localStorage.getItem('auth') || 'null');

  const [customer, setCustomer] = useState(saved?.customer || null);
  const [token, setToken] = useState(saved?.token || null);
  const [role, setRole] = useState(saved?.role || null);

  function login(customerData, newToken) {
    setCustomer(customerData);
    setToken(newToken);
    setRole(customerData.role);
    localStorage.setItem(
      'auth',
      JSON.stringify({ customer: customerData, token: newToken, role: customerData.role })
    );
  }

  const logout = useCallback(() => {
    setCustomer(null);
    setToken(null);
    setRole(null);
    localStorage.removeItem('auth');
  }, []);

  return (
    <AuthContext.Provider value={{ customer, token, role, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
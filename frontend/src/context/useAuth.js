import { createContext, useContext } from 'react';

// The context and its hook live apart from AuthProvider so that file only exports a component,
// which React's fast refresh requires.
export const AuthContext = createContext(null);

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

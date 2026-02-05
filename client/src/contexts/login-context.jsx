import { createContext, useState, useCallback } from "react";

export const LoginContext = createContext(null);

export const LoginProvider = ({ children }) => {
  const [isLogin, setIsLogin] = useState(false);
  const [isLogged, setIsLogged] = useState(false);
  const [user, setUser] = useState(null);

  const handleLogin = useCallback(() => {
    setIsLogin(true);
  }, []);

  const handleLogout = useCallback(() => {
    localStorage.removeItem("sportify_jwt_access");
    setIsLogged(false);
    setIsLogin(false);
    setUser(null);
  }, []);

  const handleIsLogged = useCallback((token) => {
    localStorage.setItem("sportify_jwt_access", token);
    setIsLogged(true);
    setIsLogin(false);
  }, []);

  return (
    <LoginContext.Provider value={{ isLogin, isLogged, user, handleLogin, handleLogout, handleIsLogged, setUser, setIsLogin }}>
      {children}
    </LoginContext.Provider>
  )
};
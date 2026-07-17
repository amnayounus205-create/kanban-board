import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

const DUMMY_USER = {
  name: "Admin User",
  email: "admin@gmail.com",
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("kanbanUser");

    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = (email, password) => {
    if (email === "admin@gmail.com" && password === "123456") {
      localStorage.setItem("kanbanUser", JSON.stringify(DUMMY_USER));
      setUser(DUMMY_USER);

      return {
        success: true,
        message: "Login Successful",
      };
    }

    return {
      success: false,
      message: "Invalid Email or Password",
    };
  };

  const logout = () => {
    localStorage.removeItem("kanbanUser");
    setUser(null);
  };

  const updateProfile = (data) => {
    const updatedUser = {
      ...user,
      ...data,
    };

    setUser(updatedUser);

    localStorage.setItem(
      "kanbanUser",
      JSON.stringify(updatedUser)
    );
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
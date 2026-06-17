import { useEffect, useMemo, useState } from "react";
import { demoUsers } from "../utils/mockData";
import AuthContext from "./authContextCore";

const storageKey = "skillswap-user";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem(storageKey);
    return saved ? JSON.parse(saved) : demoUsers[0];
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem(storageKey, JSON.stringify(user));
    } else {
      localStorage.removeItem(storageKey);
    }
  }, [user]);

  const value = useMemo(
    () => ({
      user,
      login: (email) => {
        const found = demoUsers.find((item) => item.email === email) || demoUsers[0];
        setUser(found);
      },
      register: (profile) => {
        setUser({
          ...demoUsers[0],
          ...profile,
          id: crypto.randomUUID(),
          avatar: profile.name
            .split(" ")
            .map((part) => part[0])
            .join("")
            .slice(0, 2)
            .toUpperCase(),
        });
      },
      updateUser: (updates) => setUser((current) => ({ ...current, ...updates })),
      logout: () => setUser(null),
    }),
    [user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

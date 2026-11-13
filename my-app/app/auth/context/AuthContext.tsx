"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { auth, db } from "../firebase/config"; // Assurez-vous d'avoir configuré Firebase
import { User } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

interface AuthContextType {
  user: User | null;
  isPro: boolean;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  isPro: false,
  loading: true,
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [isPro, setIsPro] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (user) => {
      if (user?.email) {
        setUser(user);
        const userDoc = await getDoc(doc(db, "users", user.email));
        const isProValue = userDoc.exists() ? userDoc.data().ispro : false;
        setIsPro(isProValue === true || isProValue === "pro");
      } else {
        setUser(null);
        setIsPro(false);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <AuthContext.Provider value={{ user, isPro, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

"use client";
import React from "react";
import { useState, useEffect } from "react";
import { auth } from "../auth/firebase/config";
import { useRouter } from "next/navigation";
import { onAuthStateChanged, User } from "firebase/auth";

export default function AuthProtection() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      console.log(` urerr: ${user}`);
      if (user == null) {
        router.replace("/");
        console.log(currentUser?.email);
      }
    });
    return () => unsubscribe();
  }, [user]);
  return null;
}

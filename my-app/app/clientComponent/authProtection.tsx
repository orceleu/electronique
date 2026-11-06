"use client";
import React from "react";
import { useEffect } from "react";
import { auth } from "../auth/firebase/config";
import { useRouter } from "next/navigation";
import { onAuthStateChanged } from "firebase/auth";

export default function AuthProtection() {
  const router = useRouter();
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser == null) {
        router.replace("/");
      }
    });
    return () => unsubscribe();
  }, [router]);
  return null;
}

"use client";

import { Button } from "@/components/ui/button";
import { onAuthStateChanged, User } from "firebase/auth";
import { ArrowLeftIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { auth } from "../auth/firebase/config";
import NavBar from "../clientComponent/navBar";
interface RouteType {
  title: string;
}
export default function TopBar({ title }: RouteType) {
  const route = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [showTopBarLoggedIn, setShowTopBarLoggedIn] = useState(false);
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      console.log(` urerr: ${user}`);
      if (user != null) {
        setShowTopBarLoggedIn(false);
      } else {
        setShowTopBarLoggedIn(true);
      }
    });
    return () => unsubscribe();
  }, [user]);

  return (
    <>
      {!showTopBarLoggedIn ? (
        <div className="fixed top-0 w-full  bg-slate-100 shadow-md">
          <div className="p-2 flex items-center">
            <Button
              className="hover:bg-slate-200"
              variant="ghost"
              onClick={() => route.back()}
            >
              <ArrowLeftIcon />
            </Button>
            <p className="mx-auto font-bold text-center flex-1">{title}</p>
          </div>
        </div>
      ) : (
        <NavBar />
      )}
    </>
  );
}

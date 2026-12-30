"use client";

import { Button } from "@/components/ui/button";
import { onAuthStateChanged } from "firebase/auth";
import { ArrowLeftIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { auth } from "@/app/auth/firebase/config";
import NavBar from "@/app/clientComponent/navBar";
interface RouteType {
  title: string;
}
export default function TopBar({ title }: RouteType) {
  const route = useRouter();
  const [showTopBarLoggedIn, setShowTopBarLoggedIn] = useState(false);
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setShowTopBarLoggedIn(currentUser == null);
    });
    return () => unsubscribe();
  }, []);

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

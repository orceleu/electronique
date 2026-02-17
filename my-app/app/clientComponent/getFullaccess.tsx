"use client";
import React from "react";
import { useState, useEffect } from "react";
import { auth } from "../auth/firebase/config";
import { usePathname, useRouter } from "next/navigation";
import { useToast } from "@/components/hooks/use-toast";
import { onAuthStateChanged, User } from "firebase/auth";
import { Separator } from "@/components/ui/separator";
import LoginPoppup from "./loginPoppup";

export default function GetFullAccess() {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<User | null>(null);
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      console.log(` urerr: ${user}`);
      if (user != null) {
        router.push("/calculators");
        console.log(currentUser?.email);
      }
    });
    return () => unsubscribe();
  }, [user]);
  const res =
    pathname !== "/calculators" &&
    pathname !== "/schematics" &&
    pathname !== "/components"
      ? "fixed bottom-0"
      : "fixed top-16";
  return (
    <div className={`flex justify-end bg-yellow-600 w-full ${res}`}>
      <div className="flex items-center gap-2 p-2">
        <div className="grid gap-1">
          <p className="text-white text-[10px] md:text-sm font-bold underline">
            BUY LIFETIME ACCESS.
          </p>
          <p className=" text-[10px] md:text-sm text-gray-100">
            Get Instant access to{" "}
            <span className="text-emerald-600  font-bold bg-gray-50 rounded">
              200+
            </span>{" "}
            schematics,
            <span className="text-emerald-600 font-bold bg-gray-50 rounded">
              AI tutor
            </span>
            ,
            <span className="text-emerald-600 font-bold bg-gray-50 rounded ">
              ebooks
            </span>
            ,and more advanced{" "}
            <span className="text-emerald-600 font-bold bg-gray-50 rounded ">
              calculations
            </span>
          </p>
        </div>
        <Separator orientation="vertical" />
        <div>
          <LoginPoppup
            btn_text={`Get full access`}
            isSeo={true}
            variante={false}
            link={false}
            text_color="text-emerald-600"
            bg_color="bg-white"
            hover_color="bg-gray-50"
          />
          <p className="text-center text-[10px] md:text-sm text-gray-300 line-through">
            Get full access(22$)
          </p>
          <p className="text-center text-[10px] md:text-sm text-gray-300">
            Limited time offer.
          </p>
        </div>
      </div>
    </div>
  );
}
export function Feature({ icon, text }: any) {
  return (
    <div className="flex items-center gap-2 text-[10px] md:text-sm font-semibold p-2 rounded bg-emerald-50 hover:bg-emerald-100 transition-colors">
      {icon} <span>{text}</span>
    </div>
  );
}

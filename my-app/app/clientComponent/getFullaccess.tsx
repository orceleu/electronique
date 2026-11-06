"use client";
import React from "react";
import { useState, useEffect } from "react";
import { auth } from "../auth/firebase/config";
import { usePathname, useRouter } from "next/navigation";
import { useToast } from "@/components/hooks/use-toast";
import { onAuthStateChanged, User } from "firebase/auth";
import { Separator } from "@/components/ui/separator";
import LoginPoppup from "./loginPoppup";
import { ArrowRight, Sparkles } from "lucide-react";
import { MdWorkspacePremium } from "react-icons/md";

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
    <div
      className={`w-full bg-white border-t border-emerald-500/20 z-50 ${res}`}
    >
      <div className="container mx-auto px-4 py-3 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Texte de l'offre */}
        <div className="flex items-center gap-3 text-center md:text-left">
          <div className="hidden sm:flex h-10 w-10 items-center justify-center rounded-full bg-yellow-500/10 text-yellow-500">
            <MdWorkspacePremium className="h-5 w-5 text-yellow-500" />
          </div>

          <div>
            <p className="text-gray-800 text-xs md:text-sm font-bold flex items-center justify-center md:justify-start gap-2">
              LIFETIME ACCESS
            </p>
            <p className="text-slate-700 text-[11px] md:text-sm leading-tight">
              Get instant access to{" "}
              <span className="text-slate-800 font-semibold underline decoration-emerald-500/50">
                200+ schematics
              </span>
              <br />
              Ebooks,&
              <span className="text-slate-800 font-semibold underline decoration-emerald-500/50">
                Simulators.{" "}
              </span>
            </p>
          </div>
        </div>

        {/* Action & Prix */}
        <div className="flex items-center gap-6">
          <div className="hidden lg:block text-right">
            <p className="text-slate-700 text-xs line-through font-bold">$39</p>
            <p className="text-emerald-400 text-sm font-bold tracking-tight">
              Limited time offer
            </p>
          </div>

          <Separator
            orientation="vertical"
            className="hidden md:block h-10 bg-slate-700"
          />

          <div className="flex flex-col items-center gap-1">
            <LoginPoppup
              btn_text={`Get full access`}
              isSeo={true}
              variante={true}
              link={false}
              text_color="white"
              bg_color="bg-emerald-600"
              hover_color="bg-emerald-500"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
export function Feature({ icon, text }: any) {
  return (
    <div className="flex items-center gap-2 text-xs md:text-sm font-medium px-3 py-2 rounded-lg bg-white border border-slate-100 shadow-sm hover:shadow-md hover:border-emerald-200 transition-all">
      <div className="text-emerald-600">{icon}</div>
      <span className="text-slate-700">{text}</span>
    </div>
  );
}

"use client";
import React, { useRef } from "react";
import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "../auth/context/AuthContext";
import axios from "axios";
import { appName, priceIdInitial } from "../constKey/constKey";
import LoginPoppup from "./loginPoppup";
import { Sparkles } from "lucide-react";
import { MdWorkspacePremium } from "react-icons/md";

export default function GetFullAccessSEO() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, isPro } = useAuth();
  const [showNav, setShowNav] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;

      if (currentY > lastScrollY.current) {
        // Scroll vers le bas → cacher navbar
        setShowNav(false);
      } else {
        // Scroll vers le haut → montrer navbar
        setShowNav(true);
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  async function selectPlan(
    price_id: string,
    stripeCustomerEmail: string | null,
    userId: string | null,
    credit: number,
    isUpdate: boolean,
  ) {
    console.log(price_id);

    await axios
      .post("/api/checkout", {
        price_Id: price_id,
        user_Id: userId,
        customer_Email: stripeCustomerEmail,
        credits: credit,
        isUpdate: isUpdate,
      })
      .then((res) => {
        console.log(res.data);

        router.push(`${res.data.session}`);
      })
      .catch((error) => {
        console.log(error);
      });
  }

  const res =
    pathname !== "/calculatorsbbb" &&
    pathname !== "/schematicsbbb" &&
    pathname !== "/componentsbbb" &&
    pathname !== "/coursesbbb"
      ? "fixed bottom-0"
      : ` ${!showNav ? "fixed top-0" : "fixed top-8"}`;
  return (
    <div
      className={`flex w-full ${res} transition-transform duration-300
   ${
     showNav
       ? "translate-y-0"
       : pathname !== "/calculators" &&
           pathname !== "/schematics" &&
           pathname !== "/components" &&
           pathname !== "/courses"
         ? "translate-y-full" // banner en bas
         : "-translate-y-full" // banner en haut
   }
`}
    >
      {!user ? (
        <div
          className={`w-full bg-white border-b border-emerald-500/20 z-50 ${res}`}
        >
          <div className="container mx-auto px-4 py-3 flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Texte de l'offre */}
            <div className="flex items-center gap-3 text-center md:text-left">
              <div className="hidden sm:flex h-10 w-10 items-center justify-center rounded-full bg-yellow-500/10 text-yellow-500">
                <MdWorkspacePremium className="h-5 w-5 text-yellow-500" />
              </div>

              <div>
                <p className="text-gray-800 text-xs md:text-sm font-extrabold flex items-center justify-center md:justify-start gap-2">
                  LIFETIME ACCESS.
                </p>
                <p className="text-slate-700 text-[11px] md:text-sm leading-tight">
                  Unlock 200+{" "}
                  <span className="underline font-bold">
                    Reliable Schematics,
                  </span>{" "}
                  <span className="underline font-bold">EBooks,</span>{" "}
                  <span className="underline font-bold">Calculators,</span>{" "}
                  <span className="underline font-bold">
                    Structured Videos courses,
                  </span>{" "}
                  <span className="underline font-bold">AI tutor,</span> and{" "}
                  <span className="underline font-bold  ">Simulators</span>.
                </p>
              </div>
            </div>

            {/* Action & Prix */}
            <div className="flex items-center gap-6">
              <div className="hidden lg:block text-right">
                <p className="text-slate-700 text-xs line-through font-bold">
                  $39
                </p>
                <p className="text-emerald-600 text-sm font-bold tracking-tight">
                  Limited time offer
                </p>
              </div>

              <Separator
                orientation="vertical"
                className="hidden md:block h-10 bg-slate-700"
              />

              <div className="flex flex-col items-center gap-1">
                <LoginPoppup
                  btn_text={`Get full access `}
                  isSeo={true}
                  variante={true}
                  link={false}
                  text_color="text-white"
                  bg_color="bg-emerald-600"
                  hover_color="bg-emerald-500"
                />
              </div>
            </div>
          </div>
        </div>
      ) : (
        <>
          {/*  */}{" "}
          {!isPro && (
            <div
              className={`w-full bg-white border-b border-emerald-500/20 z-50 ${res}`}
            >
              <div className="container mx-auto px-4 py-3 flex flex-col md:flex-row items-center justify-between gap-4">
                {/* Texte de l'offre */}
                <div className="flex items-center gap-3 text-center md:text-left">
                  <div className="hidden sm:flex h-10 w-10 items-center justify-center rounded-full bg-yellow-500/10 text-yellow-500">
                    <MdWorkspacePremium className="h-5 w-5 text-yellow-500" />
                  </div>

                  <div>
                    <p className="text-gray-800 text-xs md:text-sm font-extrabold flex items-center justify-center md:justify-start gap-2">
                      LIFETIME ACCESS.
                    </p>
                    <p className="text-slate-700 text-[11px] md:text-sm leading-tight">
                      Unlock 200+{" "}
                      <span className="underline font-bold">
                        Reliable Schematics,
                      </span>{" "}
                      <span className="underline font-bold">EBooks,</span>{" "}
                      <span className="underline font-bold">Calculators,</span>{" "}
                      <span className="underline font-bold">
                        Structured Videos courses,
                      </span>{" "}
                      <span className="underline font-bold">AI tutor,</span> and{" "}
                      <span className="underline font-bold  ">Simulators</span>.
                    </p>
                  </div>
                </div>

                {/* Action & Prix */}
                <div className="flex items-center gap-6">
                  <div className="hidden lg:block text-right">
                    <p className="text-slate-500 text-xs line-through">
                      $39.00
                    </p>
                    <p className="text-emerald-600 text-sm font-bold tracking-tight">
                      Limited time offer
                    </p>
                  </div>

                  <Separator
                    orientation="vertical"
                    className="hidden md:block h-10 bg-slate-700"
                  />

                  <Button
                    variant="outline"
                    size="sm"
                    className="font-bold text-white hover:bg-emerald-500 bg-emerald-600"
                    onClick={() => {
                      if (priceIdInitial) {
                        selectPlan(
                          priceIdInitial,
                          user.email,
                          user.uid,
                          2000,
                          false,
                        );
                      } else {
                        console.log("undefined");
                      }
                    }}
                  >
                    Get full access({process.env.NEXT_PUBLIC_BUTTON_BUY_PRICE}
                    $)
                  </Button>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
function Feature({ icon, text }: any) {
  return (
    <div className="flex items-center gap-2 text-[10px] md:text-sm font-semibold p-2 rounded bg-emerald-50 hover:bg-emerald-100 transition-colors">
      {icon} <span>{text}</span>
    </div>
  );
}

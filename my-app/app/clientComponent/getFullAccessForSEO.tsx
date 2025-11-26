"use client";
import React, { useRef } from "react";
import { useState, useEffect } from "react";
import { auth } from "../auth/firebase/config";
import { usePathname, useRouter } from "next/navigation";
import { onAuthStateChanged, User } from "firebase/auth";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "../auth/context/AuthContext";
import axios from "axios";
import { appName, priceIdInitial } from "../constKey/constKey";
import LoginPoppup from "./loginPoppup";

export default function GetFullAccessSEO() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const { isPro } = useAuth();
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
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      console.log(` urerr: ${user}`);
      if (user != null) {
        router.replace(pathname);
        console.log(currentUser?.email);
      }
    });
    return () => unsubscribe();
  }, [user]);
  async function selectPlan(
    price_id: string,
    stripeCustomerEmail: string | null,
    userId: string | null,
    credit: number,
    isUpdate: boolean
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
    pathname !== "/calculators" &&
    pathname !== "/schematics" &&
    pathname !== "/components" &&
    pathname !== "/courses"
      ? "fixed bottom-0"
      : ` ${!showNav ? "fixed top-0" : "fixed top-16"}`;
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
        <div className="flex justify-end bg-yellow-600 w-full ">
          <div className="flex items-center gap-2 p-2">
            <div className="grid gap-1">
              <p className="text-white text-[10px] md:text-sm font-bold underline">
                WANT TO MASTER ELECTRONICS?
              </p>
              <p className=" text-[10px] md:text-sm text-gray-100">
                Access to{" "}
                <span className="text-emerald-600  font-bold bg-gray-50 rounded">
                  100+
                </span>{" "}
                schematics,
                <span className="text-emerald-600  font-bold bg-gray-50 rounded">
                  AI tutor
                </span>
                ,
                <span className="text-emerald-600  font-bold bg-gray-50 rounded">
                  Ebooks
                </span>
                ,and more advanced
                <span className="text-emerald-600  font-bold bg-gray-50 rounded">
                  Calculations.
                </span>
                <br />
                <a className="text-white underline  font-bold" href="/">
                  learn more...
                </a>
              </p>
            </div>
            <Separator orientation="vertical" />
            <div>
              <LoginPoppup
                btn_text={`Join ${appName} now`}
                isSeo={true}
                variante={false}
                link={true}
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
      ) : (
        <>
          {!isPro && (
            <div className="flex justify-end bg-yellow-600 w-full">
              <div className="flex items-center gap-2 p-2">
                <div className="grid gap-1">
                  <p className="text-white text-[10px] md:text-sm font-bold underline">
                    BUY LIFETIME ACCESS.
                  </p>
                  <p className=" text-[10px] md:text-sm text-gray-100">
                    Access to{" "}
                    <span className="text-emerald-600  font-bold bg-gray-50 rounded">
                      100+
                    </span>{" "}
                    schematics,
                    <span className="text-emerald-600  font-bold bg-gray-50 rounded">
                      AI tutor
                    </span>{" "}
                    ,
                    <span className="text-emerald-600  font-bold bg-gray-50 rounded">
                      Ebooks
                    </span>{" "}
                    ,and more advanced{" "}
                    <span className="text-emerald-600  font-bold bg-gray-50 rounded">
                      Calculations.
                    </span>
                  </p>
                </div>
                <Separator orientation="vertical" />
                <div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="font-bold text-emerald-600"
                    onClick={() => {
                      if (priceIdInitial) {
                        selectPlan(
                          priceIdInitial,
                          user.email,
                          user.uid,
                          2000,
                          false
                        );
                      } else {
                        console.log("undefined");
                      }
                    }}
                  >
                    Get full access ({process.env.NEXT_PUBLIC_BUTTON_BUY_PRICE}
                    $)
                  </Button>
                  <p className="text-center text-[10px] md:text-sm text-gray-300 line-through">
                    Get full access(22$)
                  </p>
                  <p className="text-center text-[10px] md:text-sm text-gray-300">
                    Limited time offer.
                  </p>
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

"use client";
import React, { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowUp,
  Calculator,
  CircuitBoardIcon,
  Component,
  HomeIcon,
  LogOutIcon,
  MenuIcon,
} from "lucide-react";

import {
  appName,
  priceId1,
  priceId2,
  priceId3,
  priceId4,
  priceId5,
  priceId6,
  welcomeEmail,
} from "../constKey/constKey";
import Image from "next/image";
import logo from "@/public/logo/circuit_skills_logo.jpg";
import Link from "next/link";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { useAuth } from "../auth/context/AuthContext";
import { MdAccountCircle } from "react-icons/md";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth, db } from "../auth/firebase/config";
import axios from "axios";
import { collection, doc, getDoc, getDocs } from "firebase/firestore";
import LoginPoppup from "./loginPoppup";
const options = [
  { price: 5, credits: 2000, stripe_priceId: priceId1 },
  {
    price: 10,
    credits: 4000,
    stripe_priceId: priceId2,
  },
  {
    price: 20,
    credits: 8000,
    stripe_priceId: priceId3,
  },
  {
    price: 30,
    credits: 15000,
    stripe_priceId: priceId4,
  },
  {
    price: 40,
    credits: 20000,
    stripe_priceId: priceId5,
  },
  {
    price: 50,
    credits: 25000,
    stripe_priceId: priceId6,
  },
];

export default function NavBar() {
  const { isPro, user } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const price = useRef<number>(0);
  const credit = useRef<number>(0);
  //   const [user, setUser] = useState<User | null>(null);

  const price_id_stripe_selected = useRef("");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const userId = useRef<string | null>("");
  const userEmail = useRef<string | null>("");
  const [isUserPro, setUserPro] = useState("pro");
  const [credits, setCredits] = useState(0);
  const [loading, setLoading] = useState(false);
  const [schematicsDataPro, setSchematicsDataPro] = useState<Document[]>([]);

  const handleClick = (index: number) => {
    const { price: p, credits: c, stripe_priceId: d } = options[index];
    price.current = p;
    credit.current = c;
    if (d) {
      price_id_stripe_selected.current = d;
    } else {
      console.log("price ID undefined");
    }

    setSelectedIndex(index);
    console.log(credit.current);
  };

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
  const listSchematicsPro = async (isPro: boolean) => {
    if (isPro) {
      const querySnapshot = await getDocs(collection(db, "schema"));
      const docs: Document[] = querySnapshot.docs.map(
        (doc) => doc.data() as Document
      );
      setSchematicsDataPro(docs);
      console.log(docs);
      console.log(schematicsDataPro);
    } else {
      //no need to list pro data
    }
  };

  const getCustomerdata = async (email: string) => {
    const docRef = doc(db, "users", email); // replace with customerID
    const docSnap = await getDoc(docRef);
    if (docSnap) {
      setLoading(false);
    }
    if (docSnap.exists()) {
      if (docSnap.data().ispro) {
        listSchematicsPro(docSnap.data().ispro);
        setUserPro("pro");
        setCredits(docSnap.data().credits);

        console.log(`user is Pro?:${docSnap.data().ispro}`);
        console.log(`user is Pro?:${isUserPro}`);
      } else {
        setUserPro("free");

        console.log(`user is Pro?:${isUserPro}`);
      }
    } else {
      setUserPro("free");

      console.log(`user is Pro?:${isUserPro}`);
    }
  };
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      //setUser(currentUser);

      if (user !== null && user !== undefined) {
        if (user.email !== null) {
          getCustomerdata(user.email);
        }

        userId.current = user.uid;
        userEmail.current = user.email;

        //checkFirstSignUp();
      } /*else {
        router.replace("/auth"); bug aller retour entre auth et user/auth
      }*/
    });
    return () => unsubscribe();
  }, [user]);

  const links = [
    {
      href: "/",
      label: "Home",
      title: "Go to homepage",
      icon: <HomeIcon />,
    },
    {
      href: "/calculators",
      label: "Calculators",
      title: "See calculators section",
      icon: <Calculator className="text-emerald-600" />,
    },
    {
      href: "/schematics",
      label: "Schematics",
      title: "Go to schematics section",
      icon: <CircuitBoardIcon className="text-emerald-600" />,
    },
    {
      href: "/components",
      label: "Components",
      title: "Go to component section",
      icon: <Component className="text-emerald-600" />,
    },
  ];
  const logOut = async () => {
    await signOut(auth);
    if (user == null) {
      router.refresh();
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-sm z-50">
      <nav
        className="flex justify-between items-center p-3 max-w-7xl mx-auto"
        aria-label="Main navigation"
      >
        {/* Logo Section */}
        <Link href="/" className="flex items-center gap-3" title="Circuitskill">
          <Image
            src={logo}
            alt="Circuitskills logo "
            title="circuitskills logo"
            className="size-[30px] md:size-[40px] rounded-full"
            priority
          />
          <p className="text-xl font-semibold">{appName}</p>
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex items-center gap-3">
          {links.map(({ href, label, title, icon }) => {
            const isActive = pathname === href;
            return (
              <li key={href}>
                <Link
                  href={href}
                  title={title}
                  className={`flex items-center gap-2 p-2 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-400 ${
                    isActive
                      ? "bg-slate-100 font-semibold"
                      : "hover:bg-slate-100"
                  }`}
                >
                  {icon} {label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          {isPro && (
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline">
                  <ArrowUp />
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogTitle className="text-center">Add credits </DialogTitle>
                <div>
                  {" "}
                  <div className="grid grid-cols-3 gap-4">
                    {options.map((option, index) => (
                      <button
                        key={index}
                        onClick={() => handleClick(index)}
                        className={`py-2 px-2 rounded-lg shadow-md transition-colors text-sm text-center
              ${
                selectedIndex === index
                  ? "bg-emerald-600 text-white"
                  : "bg-gray-500 text-white hover:bg-gray-600"
              }`}
                      >
                        {option.credits} credits
                      </button>
                    ))}
                  </div>
                  <Button
                    className="w-full mt-5"
                    variant="outline"
                    onClick={() => {
                      selectPlan(
                        price_id_stripe_selected.current,
                        userEmail.current,
                        userId.current,
                        credit.current + Number(credits),
                        true
                      );
                    }}
                  >
                    <span className="text-emerald-600 font-semibold">Add:</span>
                    {selectedIndex !== null && (
                      <p className="text-center text-lg font-semibold">
                        <span className="text-emerald-600 mx-1">
                          {credit.current}
                        </span>
                        <span className="text-emerald-600">
                          credits - {price.current}$
                        </span>
                      </p>
                    )}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          )}

          {isPro && (
            <p>
              AI credit:{" "}
              <span className="text-gray-700 font-bold">{credits}</span>
            </p>
          )}
        </div>
        {/* Desktop Buttons */}
        <div className="hidden lg:flex justify-center gap-3">
          {user ? (
            <p>
              <span>
                <MdAccountCircle />
              </span>
              {user?.email}
            </p>
          ) : (
            <div className="flex items-center gap-4">
              <LoginPoppup
                btn_text={`Login`}
                isSeo={false}
                variante={false}
                link={false}
                text_color="text-white"
                bg_color="bg-emerald-600"
                hover_color="bg-emerald-500"
              />
              <LoginPoppup
                btn_text={`Sign up`}
                isSeo={false}
                variante={false}
                link={false}
                text_color="text-gray-700"
                bg_color="bg-white"
                hover_color="bg-gray-50"
              />
            </div>
          )}
          {user ? (
            <Button onClick={logOut} variant="ghost" className="my-auto">
              <LogOutIcon />
            </Button>
          ) : null}
        </div>
        {/* Mobile Menu */}
        <div className="lg:hidden flex items-center">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" aria-label="Open navigation menu">
                <MenuIcon />
              </Button>
            </SheetTrigger>
            <DialogTitle></DialogTitle>
            <SheetContent side="right" className="p-6 bg-white">
              <nav aria-label="Mobile navigation">
                <ul className="grid gap-3 mt-10">
                  {links.map(({ href, label, icon, title }) => {
                    const isActive = pathname === href;
                    return (
                      <li key={href}>
                        <Link
                          href={href}
                          title={title}
                          className={`flex items-center gap-2 p-2 rounded-lg transition-colors ${
                            isActive
                              ? "bg-slate-100 font-semibold"
                              : "hover:bg-slate-100"
                          }`}
                        >
                          {icon} {label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
                {user ? (
                  <div className="flex justify-center gap-3 mt-8">
                    <p>
                      <span>
                        <MdAccountCircle />
                      </span>
                      {user?.email}
                    </p>
                    {user ? (
                      <Button
                        onClick={logOut}
                        variant="ghost"
                        className="my-auto"
                      >
                        <LogOutIcon />
                      </Button>
                    ) : null}
                  </div>
                ) : (
                  <div className="grid gap-3 mt-8">
                    <Button
                      variant="outline"
                      onClick={() => router.push("/auth")}
                      aria-label="Register an account"
                    >
                      Sign up
                    </Button>
                    <Button
                      onClick={() => router.push("/auth")}
                      className="bg-emerald-600 hover:bg-emerald-500"
                      aria-label="Login to your account"
                    >
                      Login
                    </Button>
                  </div>
                )}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}

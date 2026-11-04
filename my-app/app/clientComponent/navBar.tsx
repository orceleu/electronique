"use client";
import React, { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowUp,
  AudioWaveform,
  Calculator,
  CircuitBoardIcon,
  Component,
  CrownIcon,
  HomeIcon,
  LogOutIcon,
  Share2,
  ChevronDown,
  MenuIcon,
  Signal,
  Video,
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
import { sendEmail } from "../auth/function/sendEmail";
import { IoSchool } from "react-icons/io5";
import { Separator } from "@/components/ui/separator";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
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
  const price_id_stripe_selected = useRef("");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const userId = useRef<string | null>("");
  const userEmail = useRef<string | null>("");
  const [isUserPro, setUserPro] = useState("pro");
  const [credits, setCredits] = useState(0);
  const [loading, setLoading] = useState(false);
  const [schematicsDataPro, setSchematicsDataPro] = useState<Document[]>([]);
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
  const listSchematicsPro = async (isPro: boolean) => {
    if (isPro) {
      const querySnapshot = await getDocs(collection(db, "schema"));
      const docs: Document[] = querySnapshot.docs.map(
        (doc) => doc.data() as Document,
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
    {
      href: "/courses/videos",
      label: "Courses",
      title: "Learn by videos",
      icon: <Video className="text-emerald-600 " />,
    },
    {
      href: "/simulators",
      label: "Simulators",
      title: "simulate circuit & board",
      icon: <AudioWaveform className="text-emerald-600 " />,
    },
  ];

  const authenticatedLinks = [
    {
      href: "/overview",
      label: "Overview",
      title: "Go to your dashboard overview",
      icon: <HomeIcon className="text-emerald-600" />,
    },
    ...links.slice(1),
  ];

  const logOut = async () => {
    await signOut(auth);
    if (user == null) {
      router.refresh();
    }
  };

  const handleShare = async () => {
    const shareData = {
      title: "CircuitSkill",
      text: "Explore electronics resources, schematics, courses and simulators on CircuitSkill.",
      url: window.location.origin,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(shareData.url);
      }
    } catch (error) {
      if (error instanceof Error && error.name !== "AbortError") {
        console.error("Could not share CircuitSkill:", error);
      }
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full bg-white shadow-sm z-50 transition-transform duration-300
    ${showNav ? "translate-y-0" : "-translate-y-full"}`}
    >
      <nav
        className="flex justify-between items-center p-3 max-w-7xl mx-auto"
        aria-label="Main navigation"
      >
        {/* Logo Section */}
        <Link
          href={user ? "/overview" : "/"}
          className="flex items-center gap-3"
          title="Circuitskill"
        >
          <Image
            src={logo}
            alt="Circuitskills logo "
            title="circuitskills logo"
            className="size-[30px] md:size-[40px] rounded-full"
            priority
          />
          <span className="text-lg font-bold tracking-tight text-gray-900">
            CircuitSkill
          </span>
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex items-center gap-3">
          {user ? (
            <>
              {authenticatedLinks.map(({ href, label, title, icon }) => {
                const isActive =
                  pathname === href ||
                  (href !== "/" && pathname.startsWith(`${href}/`));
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
            </>
          ) : (
            <>
              {" "}
              {links.map(({ href, label, title, icon }) => {
                const isActive =
                  pathname === href ||
                  (href !== "/" && pathname.startsWith(`${href}/`));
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
            </>
          )}
        </ul>

        {/* Desktop Buttons */}
        <div className="hidden lg:flex justify-center gap-3">
          {isPro && (
            <>
              {" "}
              <CrownIcon className="my-auto text-yellow-500 h-5 w-5 " />
            </>
          )}

          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="flex items-center gap-2 text-gray-600"
                >
                  <MdAccountCircle className="h-5 w-5" />
                  <span className="max-w-[170px] truncate text-sm">
                    Account
                  </span>
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-64">
                <DropdownMenuLabel className="font-normal">
                  <span className="block text-xs text-gray-500">
                    Signed in as
                  </span>
                  <span className="block truncate text-sm font-medium text-gray-900">
                    {user.email}
                  </span>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onSelect={handleShare}
                  className="cursor-pointer"
                >
                  <Share2 className="mr-2 h-4 w-4" />
                  Share
                </DropdownMenuItem>
                <DropdownMenuItem
                  onSelect={logOut}
                  className="cursor-pointer text-red-600 focus:text-red-600"
                >
                  <LogOutIcon className="mr-2 h-4 w-4" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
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
        </div>
        {/* Mobile Menu */}
        <div className="lg:hidden flex items-center">
          {isPro && (
            <>
              {" "}
              <CrownIcon className="my-auto text-yellow-500 h-5 w-5 mx-2 " />
            </>
          )}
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
                  {user ? (
                    <>
                      {" "}
                      {authenticatedLinks.map(
                        ({ href, label, icon, title }) => {
                          const isActive =
                            pathname === href ||
                            (href !== "/" && pathname.startsWith(`${href}/`));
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
                        },
                      )}
                    </>
                  ) : (
                    <>
                      {" "}
                      {links.map(({ href, label, icon, title }) => {
                        const isActive =
                          pathname === href ||
                          (href !== "/" && pathname.startsWith(`${href}/`));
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
                    </>
                  )}
                </ul>
                {user ? (
                  <div className="mt-8">
                    <Separator className="mb-4" />
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="outline"
                          className="w-full justify-start gap-3"
                        >
                          <MdAccountCircle className="h-5 w-5 shrink-0" />
                          <span className="min-w-0 flex-1 truncate text-left">
                            {user.email}
                          </span>
                          <ChevronDown className="h-4 w-4 shrink-0" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-64">
                        <DropdownMenuLabel className="font-normal">
                          <span className="block text-xs text-gray-500">
                            Signed in as
                          </span>
                          <span className="block truncate text-sm font-medium text-gray-900">
                            {user.email}
                          </span>
                        </DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          onSelect={handleShare}
                          className="cursor-pointer"
                        >
                          <Share2 className="mr-2 h-4 w-4" />
                          Share
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onSelect={logOut}
                          className="cursor-pointer text-red-600 focus:text-red-600"
                        >
                          <LogOutIcon className="mr-2 h-4 w-4" />
                          Logout
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                ) : (
                  <>
                    <Separator className="my-5" />
                    <div className="flex w-full items-center gap-4">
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
                  </>
                )}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}

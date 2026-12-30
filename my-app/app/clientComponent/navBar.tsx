"use client";
import { useI18n } from "@/app/i18n/client";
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
  Activity,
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
import LanguagePicker from "./LanguagePicker";
import { splitPath } from "../i18n/languages";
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
  const { t, href } = useI18n();
  const { isPro, user } = useAuth();
  const router = useRouter();
  const { path: pathname } = splitPath(usePathname());
  const price = useRef<number>(0);
  const credit = useRef<number>(0);
  const price_id_stripe_selected = useRef("");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const userId = useRef<string | null>("");
  const userEmail = useRef<string | null>("");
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
    if (docSnap.exists() && isPro) {
      listSchematicsPro(isPro);
      setCredits(docSnap.data().credits);
    }
  };
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser?.email) {
        getCustomerdata(currentUser.email);
        userId.current = currentUser.uid;
        userEmail.current = currentUser.email;
      } else {
        userId.current = null;
        userEmail.current = null;
      }
    });
    return () => unsubscribe();
  }, [isPro]);

  const links = [
    {
      href: "/",
      label: t("Home"),
      title: t("Go to homepage"),
      icon: <HomeIcon />,
    },
    {
      href: "/calculators",
      label: t("Calculators"),
      title: t("See calculators section"),
      icon: <Calculator className="text-emerald-600" />,
    },
    {
      href: "/schematics",
      label: t("Schematics"),
      title: t("Go to schematics section"),
      icon: <CircuitBoardIcon className="text-emerald-600" />,
    },
    {
      href: "/components",
      label: t("Components"),
      title: t("Go to component section"),
      icon: <Component className="text-emerald-600" />,
    },
    {
      href: "/courses/videos",
      label: t("Courses"),
      title: t("Learn by videos"),
      icon: <Video className="text-emerald-600 " />,
    },
    {
      href: "/simulators",
      label: t("Simulators"),
      title: t("simulate circuit & board"),
      icon: <Activity className="text-emerald-600 " />,
    },
  ];

  const authenticatedLinks = [
    {
      href: "/overview",
      label: t("Overview"),
      title: t("Go to your dashboard overview"),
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
      title: t("CircuitSkill"),
      text: t(
        "Explore electronics resources,AI tutor, schematics, courses and simulators on CircuitSkill.",
      ),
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

  if (pathname === "/tutor") return null;

  return (
    <nav
      className={`fixed top-0 left-0 w-full bg-white shadow-sm z-50 transition-transform duration-300
    ${showNav ? "translate-y-0" : "-translate-y-full"}`}
    >
      <nav
        className="flex justify-between items-center p-3 max-w-7xl mx-auto"
        aria-label={t("Main navigation")}
      >
        {/* Logo Section */}
        <Link
          href={user ? "/overview" : href("/")}
          className="flex items-center gap-3"
          title={t("Circuitskill")}
        >
          <Image
            src={logo}
            alt={t("Circuitskills logo")}
            title={t("circuitskills logo")}
            className="size-[30px] md:size-[40px] rounded-full"
            priority
          />
          <span className="text-lg font-bold tracking-tight text-gray-900">
            {t("CircuitSkill")}
          </span>
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex items-center gap-3">
          {user ? (
            <>
              {authenticatedLinks.map(({ href: path, label, title, icon }) => {
                const isActive =
                  pathname === path ||
                  (path !== "/" && pathname.startsWith(`${path}/`));
                return (
                  <li key={path}>
                    <Link
                      href={href(path)}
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
              {links.map(({ href: path, label, title, icon }) => {
                const isActive =
                  pathname === path ||
                  (path !== "/" && pathname.startsWith(`${path}/`));
                return (
                  <li key={path}>
                    <Link
                      href={href(path)}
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
        <div className="hidden lg:flex items-center justify-center gap-3">
          <LanguagePicker />
          {isPro && (
            <>
              {" "}
              <CrownIcon className="my-auto text-yellow-500 h-5 w-5 " />
            </>
          )}
          {/* <Button
            onClick={() => {
              sendEmail(
                "orceleuler06@gmail.com",
                welcomeEmail,
                "Welcome to CircuitSkill!",
              );
            }}
          >
            send
          </Button>*/}

          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="flex items-center gap-2 text-gray-600"
                >
                  <MdAccountCircle className="h-5 w-5" />
                  <span className="max-w-[170px] truncate text-sm">
                    {t("Account")}
                  </span>
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-64">
                <DropdownMenuLabel className="font-normal">
                  <span className="block text-xs text-gray-500">
                    {t("Signed in as")}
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
                  {t("Share")}
                </DropdownMenuItem>
                <DropdownMenuItem
                  onSelect={logOut}
                  className="cursor-pointer text-red-600 focus:text-red-600"
                >
                  <LogOutIcon className="mr-2 h-4 w-4" />
                  {t("Logout")}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="flex items-center gap-4">
              <LoginPoppup
                btn_text={t("Login")}
                isSeo={false}
                variante={false}
                link={false}
                text_color="text-white"
                bg_color="bg-emerald-600"
                hover_color="bg-emerald-500"
              />
              <LoginPoppup
                btn_text={t("Sign up")}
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
          <LanguagePicker />
          {isPro && (
            <>
              {" "}
              <CrownIcon className="my-auto text-yellow-500 h-5 w-5 mx-2 " />
            </>
          )}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" aria-label={t("Open navigation menu")}>
                <MenuIcon />
              </Button>
            </SheetTrigger>
            <DialogTitle></DialogTitle>
            <SheetContent side="right" className="p-6 bg-white">
              <nav aria-label={t("Mobile navigation")}>
                <ul className="grid gap-3 mt-10">
                  {user ? (
                    <>
                      {" "}
                      {authenticatedLinks.map(
                        ({ href: path, label, title, icon }) => {
                          const isActive =
                            pathname === path ||
                            (path !== "/" && pathname.startsWith(`${path}/`));
                          return (
                            <li key={path}>
                              <Link
                                href={href(path)}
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
                      {links.map(({ href: path, label, title, icon }) => {
                        const isActive =
                          pathname === path ||
                          (path !== "/" && pathname.startsWith(`${path}/`));
                        return (
                          <li key={path}>
                            <Link
                              href={href(path)}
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
                            {t("Signed in as")}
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
                          {t("Share")}
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onSelect={logOut}
                          className="cursor-pointer text-red-600 focus:text-red-600"
                        >
                          <LogOutIcon className="mr-2 h-4 w-4" />
                          {t("Logout")}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                ) : (
                  <>
                    <Separator className="my-5" />
                    <div className="flex w-full items-center gap-4">
                      <LoginPoppup
                        btn_text={t("Login")}
                        isSeo={false}
                        variante={false}
                        link={false}
                        text_color="text-white"
                        bg_color="bg-emerald-600"
                        hover_color="bg-emerald-500"
                      />
                      <LoginPoppup
                        btn_text={t("Sign up")}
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
    </nav>
  );
}

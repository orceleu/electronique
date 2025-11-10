"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import { usePathname, useRouter } from "next/navigation";
import {
  Calculator,
  CircuitBoardIcon,
  Component,
  HomeIcon,
  MenuIcon,
  MoreHorizontal,
  TextIcon,
  UserIcon,
} from "lucide-react";

import { CreditCard } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { appName } from "../constKey/constKey";
import Image from "next/image";
import logo from "@/public/logo/circuit_skills_logo.jpg";
import { RiSoundModuleLine } from "react-icons/ri";
import Link from "next/link";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { DialogTitle } from "@/components/ui/dialog";
export default function NavBar() {
  const router = useRouter();
  const pathname = usePathname();

  const links = [
    {
      href: "/",
      label: "Home",
      title: "Go to homepage",
      icon: <HomeIcon />,
    },
    {
      href: "#calculators",
      label: "Calculators",
      title: "See calculators section",
      icon: <Calculator className="text-emerald-600" />,
    },
    {
      href: "#components",
      label: "Components",
      title: "Go to component section",
      icon: <Component className="text-emerald-600" />,
    },
    {
      href: "#schematics",
      label: "Schematics",
      title: "Go to schematics section",
      icon: <CircuitBoardIcon className="text-emerald-600" />,
    },
  ];

  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-sm z-50">
      <nav
        className="flex justify-between items-center p-3 max-w-7xl mx-auto"
        aria-label="Main navigation"
      >
        {/* Logo Section */}
        <Link
          href="/"
          className="flex items-center gap-3"
          title="Auddai - Free AI Voice Tools"
        >
          <Image
            src={logo}
            alt="Circuitskills logo "
            title="circuitskills logo"
            className="size-[30px] md:size-[40px] rounded-full"
            priority
          />
          <p className="text-xl font-semibold">Circuitskills</p>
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

        {/* Desktop Buttons */}
        <div className="hidden lg:flex items-center gap-4">
          <Button
            onClick={() => router.push("/auth")}
            className="bg-emerald-600 hover:bg-emerald-500"
            aria-label="Login to your account"
          >
            Login
          </Button>
          <Button
            variant="outline"
            onClick={() => router.push("/auth")}
            aria-label="Create a free account"
          >
            Sign up
          </Button>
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
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}

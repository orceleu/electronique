"use client";
import { usePathname, useRouter } from "next/navigation";
import React from "react";
import { Calculator, CircuitBoardIcon, Component } from "lucide-react";
import Link from "next/link";
import { IoSchool } from "react-icons/io5";

export default function BottomBar() {
  const router = useRouter();
  const pathname = usePathname();

  const links = [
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
      href: "/courses",
      label: "Courses",
      title: "Go to Courses section",
      icon: <IoSchool className="text-emerald-600" />,
    },
  ];

  return (
    <div className="lg:hidden fixed bottom-0 w-full">
      <ul className="flex justify-between  bg-white p-3 w-full rounded-t-md">
        {links.map(({ href, label, title, icon }) => {
          const isActive = pathname === href;
          return (
            <li key={href}>
              <Link
                href={href}
                title={title}
                className={`flex items-center gap-2 p-2 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-400 ${
                  isActive ? "bg-slate-100 font-semibold" : "hover:bg-slate-100"
                }`}
              >
                {icon} <p className="text-[10px]">{label}</p>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { MoreHorizontal, TextIcon, UserIcon } from "lucide-react";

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
export default function NavBar() {
  const router = useRouter();
  return (
    <div className="fixed top-0 shadow-sm  w-full flex justify-between p-3 bg-gray-200 z-50">
      <div className="flex items-center gap-2">
        <Image
          src={logo}
          alt="logo"
          className="size-[30px] md:size-[50px] rounded-full"
        />
        <p className="font-semibold">{appName}</p>
      </div>

      <div className="hidden lg:flex items-center gap-5">
        <a href="/" className="hover:underline">
          Home
        </a>

        <a href="#blog" className="hover:underline">
          Blog
        </a>
        <Button className="bg-gray-600 hover:bg-gray-500">Login</Button>
        <Button
          variant="outline"
          onClick={() => {
            router.push("/auth");
          }}
        >
          Sign up
        </Button>
      </div>
      <div className="lg:hidden flex items-center gap-5">
        <a href="/" className="hover:underline">
          Home
        </a>
        <Button
          className="bg-gray-600 hover:bg-gray-500"
          onClick={() => {
            router.push("/auth");
          }}
        >
          Login
        </Button>{" "}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="text-3xl ">
              <MoreHorizontal />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56">
            <DropdownMenuLabel>More</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem
                onClick={() => {
                  router.push("/auth");
                }}
              >
                <UserIcon className="mr-2 h-4 w-4" />
                <span>Sign up</span>
                <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <CreditCard className="mr-2 h-4 w-4" />
                <a href="#pricing" className="hover:underline">
                  Pricing
                </a>
                <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <TextIcon className="mr-2 h-4 w-4" />
                <span>Blog</span>
                <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}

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
export default function NavBar() {
  const router = useRouter();
  return (
    <div className="fixed top-0 shadow-sm  w-full flex justify-between p-5 bg-gray-50 z-50">
      <p className="font-semibold">{appName}</p>
      <div className="hidden lg:flex items-center gap-5">
        <a href="/" className="hover:underline">
          Home
        </a>
        <a href="#pricing" className="hover:underline">
          Pricing
        </a>
        <a href="#blog" className="hover:underline">
          Blog
        </a>
        <Button className="bg-gray-600 hover:bg-gray-500">Login</Button>
        <Button
          variant="outline"
          onClick={() => {
            router.push("/login");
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
            router.push("/login");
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
                  router.push("/login");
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

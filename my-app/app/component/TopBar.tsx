"use client";

import { Button } from "@/components/ui/button";
import { ArrowLeftIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import React from "react";
interface RouteType {
  title: string;
}
export default function TopBar({ title }: RouteType) {
  const route = useRouter();
  return (
    <div className="fixed top-0 w-full  bg-slate-100 shadow-md">
      <div className="p-2 flex items-center">
        <Button
          className="hover:bg-slate-200"
          variant="ghost"
          onClick={() => route.back()}
        >
          <ArrowLeftIcon />
        </Button>
        <p className="mx-auto font-bold text-center flex-1">{title}</p>
      </div>
    </div>
  );
}

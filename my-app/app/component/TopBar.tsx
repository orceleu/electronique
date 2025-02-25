"use client";

import { Button } from "@/components/ui/button";
import { ArrowBigLeftIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import React from "react";
interface RouteType {
  path: string;
  name: string;
}
export default function TopBar({ path, name }: RouteType) {
  const route = useRouter();
  return (
    <div className="fixed top-0 w-full  bg-slate-100 shadow-md">
      <div className="p-2 flex justify-between">
        <Button
          className="hover:bg-slate-200"
          variant="ghost"
          onClick={() => route.back()}
        >
          <ArrowBigLeftIcon />
        </Button>{" "}
        <Button
          className="hover:bg-slate-200"
          variant="ghost"
          onClick={() => route.push(path)}
        >
          go to {name}
        </Button>
      </div>
    </div>
  );
}

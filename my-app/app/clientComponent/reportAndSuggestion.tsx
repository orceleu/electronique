"use client";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { SendIcon } from "lucide-react";
import React from "react";

interface props {
  isPro: boolean;
  userEmail: string;
  context: string;
}

export default function ReportAndSuggestion({
  isPro,
  userEmail,
  context,
}: props) {
  return (
    <div>
      {" "}
      <Dialog>
        <DialogTrigger asChild>
          <Button
            variant="ghost"
            className="text-emerald-600 font-bold underline text-sm"
          >
            {" "}
            Bug or suggestion?
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogTitle className="text-center">
            Help us improve CircuitSkill!
          </DialogTitle>
          <div className="grid gap-5">
            {!isPro && <Input placeholder="Email" />}

            <Input placeholder="..." />

            <Button className="w-full mt-2">
              send <SendIcon />
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

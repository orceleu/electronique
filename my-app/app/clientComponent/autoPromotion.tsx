"use client";
import React, { useState } from "react";
import Image from "next/image";
import capture from "@/public/logo/capture_schematicPro.png";

import { useAuth } from "../auth/context/AuthContext";
import LoginPoppup from "./loginPoppup";
import { appName } from "../constKey/constKey";

export default function AutoPromotion() {
  const { user } = useAuth();

  return (
    <div>
      {!user && (
        <div>
          <h2 className="text-emerald-600 font-bold text-center my-5 md:my-16 text-xl">
            Boost your electronics skills with our calculators, eBooks,
            schematics, and AI tutor available now!
          </h2>
          <div className="grid gap-3 border-2 border-emerald-600 mb-5 md:mb-16 rounded-lg shadow-lg overflow-hidden">
            <Image src={capture} alt="capture circuitskills" />
            <div className="p-4 bg-gradient-to-b w-full from-white to-emerald-50">
              <LoginPoppup
                btn_text={`Join ${appName} now`}
                isSeo={true}
                variante={false}
                link={true}
                text_color="text-emerald-600"
                bg_color="bg-white"
                hover_color="bg-gray-50"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

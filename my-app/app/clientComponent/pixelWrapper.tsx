"use client";
import React from "react";
import dynamic from "next/dynamic";
const FacebookPixel = dynamic(() => import("./facebookPixel"), {
  ssr: false,
});

export default function ClientWrapper() {
  return (
    <>
      <FacebookPixel />
    </>
  );
}

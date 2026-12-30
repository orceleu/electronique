"use client";
import { useI18n } from "@/app/i18n/client";
import React from "react";

export default function SpeackerNbr3() {
  const { t } = useI18n();
  return <div>{t("3-way calculator: coming soon.")}</div>;
}

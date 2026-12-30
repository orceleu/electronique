"use client";

import { useI18n } from "@/app/i18n/client";
import { rich } from "@/app/i18n/translate";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LANGUAGES,
  TRANSLATED_PATHS,
  localizedPath,
  splitPath,
} from "../i18n/languages";
import { useAuth } from "../auth/context/AuthContext";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import {
  appName,
  facebookPageLink,
  instagramPageLink,
  pinterestPageLink,
  threadPageLink,
  tiktokPageLink,
} from "../constKey/constKey";

// Icons
import {
  IoLogoFacebook,
  IoLogoInstagram,
  IoLogoPinterest,
} from "react-icons/io5";
import { FaThreads, FaTiktok } from "react-icons/fa6";
import { Cookie, Mail, ShieldCheck, Info } from "lucide-react";

// Components
import { openConsentBanner } from "../lib/consent";
import ReportAndSuggestion from "./reportAndSuggestion";

const Footer: React.FC = () => {
  const { t, lang } = useI18n();
  const { path } = splitPath(usePathname());
  const { isPro, user } = useAuth();

  return (
    <footer className="w-full bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="container mx-auto px-4 lg:px-20">
        {/* --- SECTION PRINCIPALE --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Branding & Mission */}
          <div className="space-y-4">
            <h3 className="text-white text-xl font-bold tracking-tight">
              {appName}
              <span className="text-emerald-500">.</span>
            </h3>
            <p className="text-sm leading-relaxed text-slate-400 max-w-xs">
              {t(
                "Empowering electronics enthusiasts with AI-powered tools, expert schematics, and precision calculators. Build the future, one circuit at a time.",
              )}
            </p>
          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-3">
              <h4 className="text-white font-semibold text-sm uppercase tracking-wider">
                {t("Platform")}
              </h4>
              <ul className="space-y-2">
                <li>
                  <FooterLink
                    href="/about"
                    label={t("About Us")}
                    icon={<Info className="w-3 h-3" />}
                  />
                </li>
                <li>
                  <FooterLink
                    href="/contact"
                    label={t("Contact")}
                    icon={<Mail className="w-3 h-3" />}
                  />
                </li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="text-white font-semibold text-sm uppercase tracking-wider">
                {t("Legal")}
              </h4>
              <ul className="space-y-2">
                <li>
                  <FooterLink
                    href="/privacy"
                    label={t("Privacy Policy")}
                    icon={<ShieldCheck className="w-3 h-3" />}
                  />
                </li>
                <li>
                  <button
                    type="button"
                    onClick={openConsentBanner}
                    className="flex items-center gap-2 text-sm text-slate-400 hover:text-emerald-400 transition-colors duration-200"
                  >
                    <Cookie className="w-3 h-3" />
                    {t("Cookie choices")}
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Feedback & Support */}
          <div className="space-y-4 bg-slate-800/50 p-6 rounded-2xl border border-slate-700/50">
            <h4 className="text-white font-semibold text-sm">
              {t("Help us improve")}
            </h4>
            <p className="text-xs text-slate-400">
              {t("Found a bug or have a suggestion? Let us know!")}
            </p>
            <ReportAndSuggestion
              ispro={isPro}
              userEmail={`${user?.email}`}
              context="filled in footer"
            />
          </div>
        </div>

        {TRANSLATED_PATHS.includes(path) && (
          <nav aria-label={t("Language")} className="mb-8">
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {LANGUAGES.map((l) => (
                <li key={l.code}>
                  <a
                    href={localizedPath(path, l.code)}
                    hrefLang={l.code}
                    lang={l.code}
                    aria-current={l.code === lang ? "true" : undefined}
                    className={
                      l.code === lang
                        ? "font-semibold text-white"
                        : "text-slate-400 hover:text-emerald-400"
                    }
                  >
                    <bdi>{l.label}</bdi>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <Separator className="bg-slate-800" />

        {/* --- SECTION BAS DE PAGE --- */}
        <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Copyright & Authors */}
          <div className="text-center md:text-left space-y-1">
            <p className="text-sm">
              {rich(
                t("© {year} <0>{appName}</0>. All rights reserved.", {
                  year: new Date().getFullYear(),
                  appName,
                }),
                [(c) => <span className="text-white font-medium">{c}</span>],
              )}
            </p>
            <p className="text-[11px] text-slate-500 uppercase tracking-widest font-light">
              {rich(
                t(
                  "Created with passion by <0>Orcel Euler</0> & <1>Djovany Levasseur</1>",
                ),
                [
                  (c) => <span className="text-slate-400">{c}</span>,
                  (c) => <span className="text-slate-400">{c}</span>,
                ],
              )}
            </p>
          </div>

          {/* Social Media */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-slate-500 mr-2 hidden sm:block">
              {t("Connect:")}
            </span>
            <div className="flex gap-1">
              <SocialButton
                href={pinterestPageLink}
                icon={<IoLogoPinterest />}
              />
              <SocialButton href={facebookPageLink} icon={<IoLogoFacebook />} />
              <SocialButton
                href={instagramPageLink}
                icon={<IoLogoInstagram />}
              />
              <SocialButton href={threadPageLink} icon={<FaThreads />} />
              <SocialButton href={tiktokPageLink} icon={<FaTiktok />} />
            </div>
          </div>
        </div>
        <div className="mt-5 grid grid-cols-2 items-center gap-x-4 gap-y-3 sm:gap-x-6">
          <a
            href="https://findly.tools/circuitskill?utm_source=circuitskill"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 items-center justify-start transition-opacity hover:opacity-80"
          >
            <img
              src="https://findly.tools/badges/findly-tools-badge-light.svg"
              alt={t("Featured on Findly.tools")}
              loading="lazy"
              className="h-12 w-auto max-w-full object-contain object-left"
            />
          </a>

          <a
            href="https://turbo0.com/item/circuitskill"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 items-center justify-start transition-opacity hover:opacity-80"
          >
            <img
              src="https://img.turbo0.com/badge-listed-light.svg"
              alt={t("Listed on Turbo0")}
              loading="lazy"
              className="h-12 w-auto max-w-full object-contain object-left"
            />
          </a>

          <a
            href="https://fazier.com/launches/circuitskill.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 items-center justify-start transition-opacity hover:opacity-80"
          >
            <img
              src="https://fazier.com/api/v1//public/badges/launch_badges.svg?badge_type=launched&theme=light"
              alt={t("Fazier badge")}
              loading="lazy"
              className="h-12 w-auto max-w-full object-contain object-left"
            />
          </a>

          <a
            href="https://launchbuck.com/p/circuitskill"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 items-center justify-start transition-opacity hover:opacity-80"
          >
            <img
              src="https://launchbuck.com/badges/card-light.png"
              alt={t("CircuitSkill — Featured on LaunchBuck")}
              loading="lazy"
              className="h-12 w-auto max-w-full object-contain object-left"
            />
          </a>

          <a
            href="https://dang.ai"
            target="_blank"
            rel="dofollow noopener"
            className="flex h-12 items-center justify-start transition-opacity hover:opacity-80"
          >
            <img
              src="https://assets.dang.ai/badges/dang-verified-dark.png"
              alt={t("Verified on DANG!")}
              loading="lazy"
              className="h-12 w-auto max-w-full object-contain object-left"
            />
          </a>
        </div>
      </div>
      <br />
      <br />
      <br />
      <br />
    </footer>
  );
};

// --- SOUS-COMPOSANTS INTERNES ---

const FooterLink = ({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
}) => (
  <Link
    href={href}
    className="flex items-center gap-2 text-sm text-slate-400 hover:text-emerald-400 transition-colors duration-200"
  >
    {icon}
    {label}
  </Link>
);

const SocialButton = ({
  href,
  icon,
}: {
  href: string;
  icon: React.ReactNode;
}) => (
  <Button
    variant="ghost"
    size="icon"
    asChild
    className="h-9 w-9 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-all"
  >
    <a href={href} target="_blank" rel="noopener noreferrer">
      <span className="text-lg">{icon}</span>
    </a>
  </Button>
);

export default Footer;

"use client";

import React from "react";
import Link from "next/link";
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
              Empowering electronics enthusiasts with AI-powered tools, expert
              schematics, and precision calculators. Build the future, one
              circuit at a time.
            </p>
          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-3">
              <h4 className="text-white font-semibold text-sm uppercase tracking-wider">
                Platform
              </h4>
              <ul className="space-y-2">
                <li>
                  <FooterLink
                    href="/about"
                    label="About Us"
                    icon={<Info className="w-3 h-3" />}
                  />
                </li>
                <li>
                  <FooterLink
                    href="/contact"
                    label="Contact"
                    icon={<Mail className="w-3 h-3" />}
                  />
                </li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="text-white font-semibold text-sm uppercase tracking-wider">
                Legal
              </h4>
              <ul className="space-y-2">
                <li>
                  <FooterLink
                    href="/privacy"
                    label="Privacy Policy"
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
                    Cookie choices
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Feedback & Support */}
          <div className="space-y-4 bg-slate-800/50 p-6 rounded-2xl border border-slate-700/50">
            <h4 className="text-white font-semibold text-sm">
              Help us improve
            </h4>
            <p className="text-xs text-slate-400">
              Found a bug or have a suggestion? Let us know!
            </p>
            <ReportAndSuggestion
              ispro={isPro}
              userEmail={`${user?.email}`}
              context="filled in footer"
            />
          </div>
        </div>

        <Separator className="bg-slate-800" />

        {/* --- SECTION BAS DE PAGE --- */}
        <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Copyright & Authors */}
          <div className="text-center md:text-left space-y-1">
            <p className="text-sm">
              &copy; {new Date().getFullYear()}{" "}
              <span className="text-white font-medium">{appName}</span>. All
              rights reserved.
            </p>
            <p className="text-[11px] text-slate-500 uppercase tracking-widest font-light">
              Created with passion by{" "}
              <span className="text-slate-400">Orcel Euler</span> &{" "}
              <span className="text-slate-400">Djovany Levasseur</span>
            </p>
          </div>

          {/* Social Media */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-slate-500 mr-2 hidden sm:block">
              Connect:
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
              alt="Featured on Findly.tools"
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
              alt="Listed on Turbo0"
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
              alt="Fazier badge"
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
              alt="CircuitSkill — Featured on LaunchBuck"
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
              alt="Verified on DANG!"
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

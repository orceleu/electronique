"use client";
import React from "react";
import Link from "next/link";
import {
  appName,
  facebookPageLink,
  instagramPageLink,
  pinterestPageLink,
  threadPageLink,
  tiktokPageLink,
} from "../constKey/constKey";
import {
  IoLogoFacebook,
  IoLogoInstagram,
  IoLogoPinterest,
} from "react-icons/io5";
import { FaThreads, FaTiktok } from "react-icons/fa6";
import ReportAndSuggestion from "./reportAndSuggestion";
import { useAuth } from "../auth/context/AuthContext";

const Footer: React.FC = () => {
  const { isPro, user } = useAuth();
  return (
    <footer className="bg-gray-800 text-gray-400 py-6 mt-auto">
      <div className="container mx-auto px-4 md:px-10">
        {/* Première ligne : Liens utiles + Copyright */}
        <div className="flex flex-col md:flex-row items-center justify-between border-b border-gray-700 pb-4 mb-4">
          {/* Liens utiles */}
          <div className="flex space-x-4 mb-4 md:mb-0">
            <Link href="/about" className="text-sm hover:text-white">
              about
            </Link>
            <Link href="/contact" className="text-sm hover:text-white">
              Contact
            </Link>
            <Link href="/privacy" className="text-sm hover:text-white">
              Privacy policy.
            </Link>
          </div>

          {/* Texte de copyright */}
          <div className="text-sm text-center md:text-right">
            &copy; {new Date().getFullYear()} {appName}. All right reserved.
          </div>
        </div>

        {/* Deuxième ligne : Auteur + Suggestions + Réseaux sociaux */}
        <div className="flex flex-col md:flex-row text-white items-center justify-between gap-4">
          <div className="grid gap-4">
            <p className="font-thin text-sm text-gray-400">
              Created by Orcel Euler & Djovany Levasseur.
            </p>
            <div className="flex justify-center">
              <ReportAndSuggestion
                ispro={isPro}
                userEmail={`${user?.email}`}
                context="filled in footer"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <p className="text-sm text-gray-400">Connect With Us:</p>
            <a href={pinterestPageLink}>
              <IoLogoPinterest className="md:size-5 hover:bg-gray-100/50 rounded-md text-gray-500" />
            </a>
            <a href={facebookPageLink}>
              <IoLogoFacebook className="md:size-5 text-gray-500 hover:bg-gray-100/50 rounded-md" />
            </a>
            <a href={instagramPageLink}>
              <IoLogoInstagram className="md:size-5 hover:bg-gray-100/50 rounded-md text-gray-500" />
            </a>
            <a href={threadPageLink}>
              <FaThreads className="md:size-5 hover:bg-gray-100/50 rounded-md text-gray-500" />
            </a>
            <a href={tiktokPageLink}>
              <FaTiktok className="md:size-5 hover:bg-gray-100/50 rounded-md text-gray-500" />
            </a>
          </div>
        </div>
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
      </div>
    </footer>
  );
};

export default Footer;

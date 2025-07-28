"use client";
import React from "react";
import Link from "next/link";
import {
  appName,
  facebookPageLink,
  instagramPageLink,
  threadPageLink,
} from "../constKey/constKey";
import { IoLogoFacebook, IoLogoInstagram } from "react-icons/io5";
import { FaThreads } from "react-icons/fa6";
import ReportAndSuggestion from "./reportAndSuggestion";
import { useAuth } from "../auth/context/AuthContext";

const Footer: React.FC = () => {
  const { isPro, user } = useAuth();
  return (
    <footer className="bg-gray-800 text-white py-6 mt-auto">
      <div className="container mx-auto px-4 md:px-10">
        <div className="flex flex-col items-center justify-between md:flex-row">
          {/* Liens utiles */}
          <div className="flex space-x-4 mb-4 md:mb-0">
            <Link href="/about" className="hover:text-gray-400">
              about
            </Link>
            <Link href="/contact" className="hover:text-gray-400">
              Contact
            </Link>
            <Link href="/privacy" className="hover:text-gray-400">
              Privacy policy.
            </Link>
          </div>

          {/* Texte de copyright */}
          <div className="text-center md:text-right">
            <p className="text-sm">
              &copy; {new Date().getFullYear()} {appName}. All right reserved.
            </p>
          </div>
        </div>
        <div className="flex justify-between p-5">
          <p className=" font-thin">Created by Ing Euler.</p>
          <ReportAndSuggestion
            ispro={isPro}
            userEmail={`${user?.email}`}
            context="filled in footer"
          />
          <div className="flex items-center gap-3">
            <p>Follow us on:</p>
            <a href={facebookPageLink}>
              <IoLogoFacebook className="md:size-11 text-blue-500 hover:bg-gray-50 rounded-md" />
            </a>
            <a href={instagramPageLink}>
              <IoLogoInstagram className="md:size-11 hover:bg-gray-50 rounded-md" />
            </a>
            <a href={threadPageLink}>
              <FaThreads className="md:size-11 hover:bg-gray-50 rounded-md" />
            </a>
          </div>
        </div>
      </div>
      <br />
      <br />
      <br />
      <br />
      <br />
    </footer>
  );
};

export default Footer;

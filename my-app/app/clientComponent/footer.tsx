"use client";
import React from "react";
import Link from "next/link";
import { appName } from "../constKey/constKey";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white py-6 mt-auto">
      <div className="container mx-auto px-4">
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

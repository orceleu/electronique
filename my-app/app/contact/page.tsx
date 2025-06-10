import React from "react";
import NavBar from "../clientComponent/navBar";
import {
  facebookPageLink,
  instagramPageLink,
  threadPageLink,
} from "../constKey/constKey";
import { IoLogoFacebook, IoLogoInstagram } from "react-icons/io5";
import { FaThreads } from "react-icons/fa6";
import Footer from "../clientComponent/footer";
import { Metadata } from "next";
export const metadata: Metadata = {
  title: "Contact",
};
export default function Contact() {
  return (
    <main>
      <NavBar />
      <br />
      <br />
      <br />

      <div className="flex items-center gap-3 mx-10 md:mx-[100px]">
        <p>contact us on:</p>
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
      <br />
      <br />
      <br />
      <Footer />
    </main>
  );
}

import React from "react";
import NavBar from "../clientComponent/navBar";
import Footer from "../clientComponent/footer";

export default function Privacy() {
  return (
    <div>
      <NavBar />
      <br />
      <br />
      <br />
      <div className="mx-10 md:mx-[100px]">
        <p className="font-bold text-gray-700 mb-10">Privacy</p>

        <p className="text-center">
          For us, the privacy of our visitors is very important. This policy
          page describes what type of personal data we receive and collect and
          how we use that data. This privacy policy is reviewed and revised from
          time to time by us. you agree to our Privacy Policy. keep checking we
          can change our privacy policies any time. 1. Log Files like many other
          websites, We use log files. The information in the log files include:
          Internet Protocol addresses (IP address) of devices. Types of browsers
          used to access. Internet Service Provider (ISP). Date and time stamp.
          Referring and exit pages. Number of clicks by the user. average time
          spent on the site. The above information is not directly linked to any
          person. 2. Cookies We use cookies to store information about
          visitor&apos;s choices and to record user-specific information on
          visits and pages the user visits in order to provide a better
          experience. In regard to third-party advertisers, All Blogging Tips
          has no access or control over these cookies. You should review the
          privacy policies on any and all third-party ad servers for more
          information regarding their practices and how they do so. If you wish
          to disable cookies you can do so via your browser settings.
        </p>
      </div>
      <br />
      <br />
      <br />
      <Footer />
    </div>
  );
}

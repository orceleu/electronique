import React from "react";
import NavBar from "../clientComponent/navBar";
import Footer from "../clientComponent/footer";
import { Metadata } from "next";
import { appName } from "../constKey/constKey";
export const metadata: Metadata = {
  title: `Privacy Policy | ${appName}`,
  description: `Learn how ${appName} collects, uses, and protects your personal data while using our electronics education platform.`,
  robots: "index, follow",
  alternates: {
    canonical: `https://${appName}.com/privacy`,
  },
  openGraph: {
    title: `Privacy Policy | ${appName}`,
    description:
      "Discover how CircuitSkill ensures the security and privacy of your data on our electronics learning platform.",
    url: `https:/${appName}.com/privacy-policy`,
    type: "website",
  },
};
const PrivacyPolicyPage = () => {
  return (
    <>
      <NavBar />
      <br />
      <br />
      <br />

      <main className="max-w-3xl mx-auto py-10 px-4">
        <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>
        <p className="text-sm mb-2">Last updated: June 10, 2025</p>

        <p className="mb-4">
          At <strong>CircuitSkill</strong> (https://circuitskills.app), your
          privacy is a top priority. This Privacy Policy explains what data we
          collect, how we use it, and your rights regarding your information.
        </p>

        <h2 className="text-xl font-semibold mt-6 mb-2">1. Data We Collect</h2>
        <ul className="list-disc list-inside mb-4">
          <li>Account data: name, email address, encrypted password</li>
          <li>
            Payment data: securely processed via Stripe (we never store card
            info)
          </li>
          <li>
            Usage data: pages visited, session duration (anonymous analytics)
          </li>
        </ul>

        <h2 className="text-xl font-semibold mt-6 mb-2">
          2. How We Use Your Data
        </h2>
        <ul className="list-disc list-inside mb-4">
          <li>To manage your account and provide access to the platform</li>
          <li>To ensure security and improve user experience</li>
          <li>To analyze usage and improve the service</li>
        </ul>

        <h2 className="text-xl font-semibold mt-6 mb-2">3. Data Sharing</h2>
        <p className="mb-4">
          We do not sell or rent your personal data. We only share it with:
        </p>
        <ul className="list-disc list-inside mb-4">
          <li>Stripe (payment processing)</li>
          <li>Firebase (authentication and data storage)</li>
          <li>Authorities if legally required</li>
        </ul>

        <h2 className="text-xl font-semibold mt-6 mb-2">4. Data Security</h2>
        <ul className="list-disc list-inside mb-4">
          <li>Secure HTTPS connections</li>
          <li>Password hashing and encryption</li>
          <li>Restricted access to personal data</li>
        </ul>

        <h2 className="text-xl font-semibold mt-6 mb-2">5. Cookies</h2>
        <p className="mb-4">
          We use cookies to maintain your session and enhance your experience.
          You may disable cookies via your browser settings.
        </p>

        <h2 className="text-xl font-semibold mt-6 mb-2">6. Your Rights</h2>
        <p className="mb-4">You have the right to:</p>
        <ul className="list-disc list-inside mb-4">
          <li>Access your data</li>
          <li>Update or delete your personal information</li>
          <li>Request full account deletion</li>
        </ul>
        <p className="mb-4">
          Contact:{" "}
          <a
            href="mailto:orceleu@gmail.com"
            className="text-blue-600 underline"
          >
            contact@circuitskills.com
          </a>
        </p>

        <h2 className="text-xl font-semibold mt-6 mb-2">7. Changes</h2>
        <p className="mb-4">
          We may update this policy. You'll be notified through the site or by
          email if necessary.
        </p>

        <h2 className="text-xl font-semibold mt-6 mb-2">8. Contact</h2>
        <p>
          For questions about this Privacy Policy:{" "}
          <a
            href="mailto:orceleu@gmail.com"
            className="text-blue-600 underline"
          >
            contact@circuitskills.com
          </a>
        </p>
      </main>
      <br />
      <Footer />
    </>
  );
};

export default PrivacyPolicyPage;

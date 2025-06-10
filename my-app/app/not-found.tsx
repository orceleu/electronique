import Link from "next/link";
import { NextPage } from "next";

const Custom404: NextPage = () => {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center text-center p-4">
      <h1 className="text-4xl font-bold mb-4">404 - Page Not Found</h1>
      <p className="mb-6">The page you are looking for does not exist.</p>
      <Link href="/" className="text-emerald-600 underline">
        Back to Home
      </Link>
    </main>
  );
};

export default Custom404;

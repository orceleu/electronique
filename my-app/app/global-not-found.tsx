import type { Metadata } from "next";
import RootShell from "./RootShell";
import NotFound from "./(en)/not-found";

export const metadata: Metadata = {
  title: "404 - Page Not Found | CircuitSkill",
  robots: { index: false },
};

/** Address that matches no page. There is no layout above it: it needs its own. */
export default function GlobalNotFound() {
  return (
    <RootShell lang="en">
      <NotFound />
    </RootShell>
  );
}

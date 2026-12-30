import HomeView, { homeMetadata } from "@/app/views/HomeView";

export const generateMetadata = () => homeMetadata("en");

export default function Home() {
  return <HomeView lang="en" />;
}

import HomeView, { homeMetadata } from "@/app/views/HomeView";

type Props = { params: Promise<{ lang: string }> };

export const generateMetadata = async ({ params }: Props) =>
  homeMetadata((await params).lang);

export default async function Home({ params }: Props) {
  return <HomeView lang={(await params).lang} />;
}

import { COMPONENT_SLUGS, componentMetadata } from "@/app/lib/component-pages";
import ComponentPage from "@/app/views/ComponentPage";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () =>
  COMPONENT_SLUGS.map((slug) => ({ slug }));

export const generateMetadata = async ({ params }: Props) => {
  const { slug } = await params;
  return componentMetadata("en", slug);
};

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <ComponentPage lang={"en"} slug={slug} />;
}

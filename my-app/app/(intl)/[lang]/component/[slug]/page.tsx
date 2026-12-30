import { COMPONENT_LANGS } from "@/app/i18n/languages";
import { COMPONENT_SLUGS, componentMetadata } from "@/app/lib/component-pages";
import ComponentPage from "@/app/views/ComponentPage";

type Props = { params: Promise<{ lang: string; slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () =>
  COMPONENT_LANGS.filter((lang) => lang !== "en").flatMap((lang) =>
    COMPONENT_SLUGS.map((slug) => ({ lang, slug })),
  );

export const generateMetadata = async ({ params }: Props) => {
  const { lang, slug } = await params;
  return componentMetadata(lang, slug);
};

export default async function Page({ params }: Props) {
  const { lang, slug } = await params;
  return <ComponentPage lang={lang} slug={slug} />;
}

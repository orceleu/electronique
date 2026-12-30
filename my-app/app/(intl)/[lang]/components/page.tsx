import ComponentsView, { componentsMetadata } from "@/app/views/ComponentsView";

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ lang: string }>;
}) => componentsMetadata((await params).lang);

export default ComponentsView;

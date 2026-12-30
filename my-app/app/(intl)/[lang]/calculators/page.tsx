import CalculatorsView, {
  calculatorsMetadata,
} from "@/app/views/CalculatorsView";

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ lang: string }>;
}) => calculatorsMetadata((await params).lang);

export default CalculatorsView;

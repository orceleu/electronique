import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  createSlug,
  getAllSchematics,
  getSchematicBySlug,
} from "@/app/lib/schematics";
import Footer from "@/app/clientComponent/footer";
import SchematicChatbotWrapper from "@/app/clientComponent/SchematicChatbotWrapper";

const BASE_URL = "https://circuitskill.com";

type Props = {
  params: Promise<{ slug: string }>;
};

// Revalidation toutes les heures
export const revalidate = 3600;

// Génération des pages statiques
export async function generateStaticParams() {
  const schematics = await getAllSchematics();

  return schematics.map((schematic: any) => ({
    slug: createSlug(schematic.name),
  }));
}

// SEO dynamique
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  const schematic = await getSchematicBySlug(slug);

  if (!schematic) {
    return {
      title: "Schematic Not Found | CircuitSkill",
      robots: {
        index: false,
        follow: true,
      },
    };
  }

  const title = `${schematic.name} Circuit Diagram`;
  const description =
    schematic.desc ||
    `Explore the ${schematic.name} electronic circuit schematic on CircuitSkill.`;

  const pageUrl = `${BASE_URL}/schematics/${slug}`;

  return {
    title: `${title} | CircuitSkill`,
    description,

    alternates: {
      canonical: pageUrl,
    },

    openGraph: {
      type: "article",
      url: pageUrl,
      siteName: "CircuitSkill",
      title: `${title} | CircuitSkill`,
      description,
      images: [
        {
          url: schematic.imageUrl,
          width: 1200,
          height: 800,
          alt: `${schematic.name} electronic circuit schematic`,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: `${title} | CircuitSkill`,
      description,
      images: [schematic.imageUrl],
    },
  };
}

export default async function SchematicPage({ params }: Props) {
  const { slug } = await params;

  const schematic = await getSchematicBySlug(slug);

  if (!schematic) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white">
      <br />
      <br />
      <br />
      <article className="mx-auto max-w-5xl px-5 py-12 sm:px-6">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-500">
          <a href="/" className="hover:text-emerald-600">
            Home
          </a>

          <span className="mx-2">/</span>

          <a href="/schematics" className="hover:text-emerald-600">
            Schematics
          </a>

          <span className="mx-2">/</span>

          <span className="text-slate-800">{schematic.name}</span>
        </nav>

        {/* Header */}
        <header className="mb-8">
          <span className="mb-3 inline-block rounded-md bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700">
            {schematic.category}
          </span>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {schematic.name} Circuit Diagram
          </h1>

          <p className="mt-4 max-w-3xl leading-7 text-slate-600">
            {schematic.desc}
          </p>
        </header>

        {/* Schematic Image */}
        <figure className="overflow-hidden rounded-xl border border-slate-200 bg-white p-3">
          <div className="relative aspect-[3/2] w-full">
            <Image
              src={schematic.imageUrl}
              alt={`${schematic.name} electronic circuit schematic diagram`}
              fill
              priority
              unoptimized
              sizes="(max-width: 768px) 100vw, 900px"
              className="object-contain"
            />
          </div>

          <figcaption className="mt-3 text-center text-sm text-slate-500">
            {schematic.name} electronic schematic - CircuitSkill
          </figcaption>
        </figure>

        {/* Category */}
        <section className="mt-8">
          <h2 className="mb-3 text-xl font-semibold text-slate-900">
            Circuit Category
          </h2>

          <p className="text-slate-600">
            This schematic belongs to the {schematic.category} category.
          </p>
        </section>

        {/* CTA */}
        <section className="mt-12 rounded-xl border border-emerald-100 bg-emerald-50 p-6">
          <h2 className="text-xl font-bold text-slate-900">
            Learn Electronics with CircuitSkill
          </h2>

          <p className="mt-2 text-slate-600">
            Explore electronic schematics, online simulators, calculators and
            AI-powered circuit explanations.
          </p>

          <a
            href="/"
            className="mt-5 inline-flex rounded-lg bg-emerald-600 px-5 py-3 font-semibold text-white transition hover:bg-emerald-700"
          >
            Explore CircuitSkill
          </a>
        </section>
      </article>

      <section className="mt-12">
        <SchematicChatbotWrapper
          imageUrl={schematic.imageUrl}
          name={schematic.name}
          description={schematic.desc}
        />
      </section>
      <Footer />
    </main>
  );
}

"use client";

import Head from "next/head";

type JsonLdProps = {
  data: Record<string, any>;
};

export const JsonLd = ({ data }: JsonLdProps) => (
  <Head>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  </Head>
);

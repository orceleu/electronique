"use client";

import GetFullAccessSEO from "./getFullAccessForSEO";
import { useI18n } from "../i18n/client";
import SchematicChatbot from "./SchematicChatbot";

type Props = {
  imageUrl: string;
  name: string;
  description: string;
};

export default function SchematicChatbotWrapper({
  imageUrl,
  name,
  description,
}: Props) {
  const { lang } = useI18n();
  return (
    <>
      {" "}
      <SchematicChatbot
        schematicUrl={imageUrl}
        schematicName={name || undefined}
        schematicDesc={description}
        level="pro"
        lang={lang}
        initialMessages={[]}
        onMessagesChange={() => {
          // No conversation persistence for now
        }}
      />
      <GetFullAccessSEO />
    </>
  );
}

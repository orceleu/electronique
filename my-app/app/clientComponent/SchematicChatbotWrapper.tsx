"use client";

import GetFullAccessSEO from "./getFullAccessForSEO";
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
  return (
    <>
      {" "}
      <SchematicChatbot
        schematicUrl={imageUrl}
        schematicName={name || undefined}
        schematicDesc={description}
        level="pro"
        lang="en"
        initialMessages={[]}
        onMessagesChange={() => {
          // No conversation persistence for now
        }}
      />
      <GetFullAccessSEO />
    </>
  );
}

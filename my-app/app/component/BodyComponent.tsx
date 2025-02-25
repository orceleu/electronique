import React from "react";
import FormatedText from "./FormatedText";

interface BodyComponentType {
  title: string;
  description: string;
}
function BodyComponent({ title, description }: BodyComponentType) {
  return (
    <div className="grid gap-3">
      <p className=" font-bold text-md">{title}</p>
      <FormatedText text={description} />
    </div>
  );
}

export default BodyComponent;

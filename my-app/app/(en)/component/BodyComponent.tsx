import React from "react";
import FormatedText from "./FormatedText";

interface BodyComponentType {
  title: string;
  description: string;
}
function BodyComponent({ title, description }: BodyComponentType) {
  return (
    <>
      {title !== "" || description !== "" ? (
        <div className="grid gap-3">
          <p className=" font-bold text-md mt-5">{title}</p>
          <FormatedText text={description} />
        </div>
      ) : null}
    </>
  );
}

export default BodyComponent;

import Image from "next/image";
import React from "react";

function HeadImg({ img }: any) {
  return (
    <div>
      <Image src={img} alt="img" className="shadow-md rounded-md" />
    </div>
  );
}

export default HeadImg;

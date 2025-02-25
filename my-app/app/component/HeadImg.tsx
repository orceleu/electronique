import Image from "next/image";
import React from "react";

function HeadImg({ img }: any) {
  return (
    <div>
      <Image src={img} alt="img" className=" size-32" />
    </div>
  );
}

export default HeadImg;

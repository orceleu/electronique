import Image from "next/image";
import React from "react";

function SymbolImg({
  img1,
  img2,
  img3,
}: {
  img1?: any | null | "";
  img2?: any | null | "";
  img3?: any | null | "";
}) {
  return (
    <div>
      <div className="grid gap-2">
        <p>Symbol</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
          {img1 ? (
            <Image src={img1 || null} alt="img" className=" size-16" />
          ) : null}
          {img1 ? (
            <Image src={img2 || null} alt="img" className=" size-16" />
          ) : null}
          {img1 ? (
            <Image src={img3 || null} alt="img" className=" size-16" />
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default SymbolImg;

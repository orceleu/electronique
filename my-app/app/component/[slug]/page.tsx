import BodyComponent from "../BodyComponent";
import HeadImg from "../HeadImg";
import TopBar from "../TopBar";
import SymbolImg from "../SymbolImg";
import { bdcomp } from "../text/data";
import Image from "next/image";
export default async function ElectronicsComponent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  let selectedDoc = 0;

  const selectDoc = (selected: string) => {
    switch (selected) {
      case "resistance":
        selectedDoc = 0;
        break;
      case "capacitor":
        selectedDoc = 1;
        break;

      default:
        break;
    }
  };

  selectDoc((await params).slug);

  return (
    <div>
      <br />
      <br />

      <TopBar
        path={bdcomp[selectedDoc]?.pathCalc}
        name={bdcomp[selectedDoc]?.nameCalc}
        title={bdcomp[selectedDoc]?.title}
      />
      <div className="grid gap-2 p-5 md:mx-[100px] lg:mx-[150px]">
        <HeadImg img={bdcomp[selectedDoc]?.image} />
        <SymbolImg
          img1={bdcomp[selectedDoc]?.symbol1}
          img2={bdcomp[selectedDoc]?.symbol2}
        />
        <BodyComponent
          title={bdcomp[selectedDoc]?.title}
          description={bdcomp[selectedDoc]?.description}
        />{" "}
        <BodyComponent
          title={bdcomp[selectedDoc]?.title1}
          description={bdcomp[selectedDoc]?.description1}
        />
        <BodyComponent
          title={bdcomp[selectedDoc]?.title2}
          description={bdcomp[selectedDoc]?.description2}
        />
        <BodyComponent
          title={bdcomp[selectedDoc]?.title3}
          description={bdcomp[selectedDoc]?.description3}
        />
        <BodyComponent
          title={bdcomp[selectedDoc]?.title4}
          description={bdcomp[selectedDoc]?.description4}
        />
        <BodyComponent
          title={bdcomp[selectedDoc]?.title5}
          description={bdcomp[selectedDoc]?.description5}
        />
        <BodyComponent
          title={bdcomp[selectedDoc]?.title6}
          description={bdcomp[selectedDoc]?.description6}
        />
        <BodyComponent
          title={bdcomp[selectedDoc]?.title7}
          description={bdcomp[selectedDoc]?.description7}
        />
        <BodyComponent
          title={bdcomp[selectedDoc]?.title8}
          description={bdcomp[selectedDoc]?.description8}
        />
        <BodyComponent
          title={bdcomp[selectedDoc]?.title9}
          description={bdcomp[selectedDoc]?.description9}
        />
        <BodyComponent
          title={bdcomp[selectedDoc]?.title10}
          description={bdcomp[selectedDoc]?.description10}
        />
        {bdcomp[selectedDoc].learningImg1 !== "" ? (
          <div className="flex justify-center">
            {" "}
            <Image
              src={bdcomp[selectedDoc]?.learningImg1}
              alt=""
              className="md:max-w-[600px]"
            />
          </div>
        ) : null}
        <br />
        {bdcomp[selectedDoc].learningImg2 !== "" ? (
          <div className="flex justify-center">
            <Image
              src={bdcomp[selectedDoc]?.learningImg2}
              alt=""
              className="md:max-w-[600px]"
            />
          </div>
        ) : null}
      </div>
      <br />
      <br />
    </div>
  );
}

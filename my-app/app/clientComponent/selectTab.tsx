"use client";
import React, { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import colortov from "../../public/calculator_color_to_r.png";
import rtocolor from "../../public/calculator_logo_r_to_color.png";
import resistancemontage from "../../public/calculator_resistanceserieparr.png";
import resistivity from "../../public/calculator_resistivite.png";
import diviseurtension from "../../public/calculator_diviseur_de_tension.png";
import ohmslaw from "../../public/calculator_urip.png";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { CircuitBoardIcon, Download, File, Share2Icon } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export default function SelectTab() {
  const router = useRouter();

  const [searchQuery, setSearchQuery] = useState("");

  const calculationList = [
    {
      icon: colortov,
      name: "resistor code color",
      description: "calculation of value from code color",
    },
    {
      icon: rtocolor,
      name: "resistor code color",
      description: "calculation of code color from value",
    },
    {
      icon: resistancemontage,
      name: "resistance serie/parallel",
      description: "calculation of resistance serie/perallel.",
    },
    {
      icon: resistivity,
      name: "resistivity",
      description: "calculation of resistance conductor.",
    },
    {
      icon: diviseurtension,
      name: "diviseur de tension",
      description: "calculation of vout resitanse divider.",
    },
    {
      icon: ohmslaw,
      name: "Ohms law",
      description: "calculation of ohms law.",
    },
    {
      icon: resistancemontage,
      name: "resistance serie/parallel",
      description: "calculation of resistance serie/perallel.",
    },
    {
      icon: resistancemontage,
      name: "resistance serie/parallel",
      description: "calculation of resistance serie/perallel.",
    },
    {
      icon: resistancemontage,
      name: "resistance serie/parallel",
      description: "calculation of resistance serie/perallel.",
    },
    {
      icon: resistancemontage,
      name: "resistance serie/parallel",
      description: "calculation of resistance serie/perallel.",
    },
  ];

  const schematicsFree = [
    {
      name: "voltage divider",
      section: "main",
      category: "voltage regulator",
      imageUrl:
        "https://superb-caterpillar-664.convex.cloud/api/storage/a728e816-34ee-4600-86cd-b63564567989",
    },
    {
      name: "voltage divider",
      section: "main",
      category: "voltage regulator",
      imageUrl:
        "https://superb-caterpillar-664.convex.cloud/api/storage/03d1ac58-9ef6-4573-9f68-5220d91c3557",
    },
    {
      name: "voltage divider",
      section: "main",
      category: "voltage regulator",
      imageUrl:
        "https://superb-caterpillar-664.convex.cloud/api/storage/3fbf7ae6-deaf-4b87-b9d5-e90a9f52c5c7",
    },
    {
      name: "regulator",
      section: "main",
      category: "voltage regulator",
      imageUrl:
        "https://superb-caterpillar-664.convex.cloud/api/storage/73d654cb-0d51-4ede-9c7a-9b3de436730d",
    },
    {
      name: "converter",
      section: "main",
      category: "voltage regulator",
      imageUrl:
        "https://superb-caterpillar-664.convex.cloud/api/storage/532c1a2b-c989-407c-9f74-dabb963a46e9",
    },
    {
      name: "divider",
      section: "main",
      category: "voltage regulator",
      imageUrl:
        "https://superb-caterpillar-664.convex.cloud/api/storage/b9c66ba4-5325-430a-970e-fd4e4cf68fb6",
    },
  ];

  const component = [
    {
      name: "resistance",
      image: colortov,
      isIc: false,
      forPro: false,
    },
    {
      name: "transistor",
      image: colortov,
      isIc: false,
      forPro: false,
    },
    {
      name: "capacitor",
      image: colortov,
      isIc: false,
      forPro: false,
    },
    {
      name: "diode",
      image: colortov,
      isIc: false,
      forPro: false,
    },
    {
      name: "inductor",
      image: colortov,
      isIc: false,
      forPro: false,
    },
    {
      name: "led",
      image: colortov,
      isIc: false,
      forPro: false,
    },
    {
      name: "optocoupler",
      image: colortov,
      isIc: false,
      forPro: false,
    },
    {
      name: "photoTransistor",
      image: colortov,
      isIc: false,
      forPro: false,
    },
    {
      name: "regulator",
      image: colortov,
      isIc: false,
      forPro: false,
    },
    {
      name: "effect hall sensor",
      image: colortov,
      isIc: false,
      forPro: false,
    },
    {
      name: "diac",
      image: colortov,
      isIc: false,
      forPro: false,
    },
    {
      name: "transformer",
      image: colortov,
      isIc: false,
      forPro: false,
    },
    {
      name: "ceramic resonator",
      image: colortov,
      isIc: false,
      forPro: false,
    },
    {
      name: "relay",
      image: colortov,
      isIc: false,
      forPro: false,
    },
    {
      name: "fuse",
      image: colortov,
      isIc: false,
      forPro: false,
    },
    {
      name: "micro electret",
      image: colortov,
      isIc: false,
      forPro: false,
    },
    {
      name: "quartz",
      image: colortov,
      isIc: false,
      forPro: false,
    },
    {
      name: "NE555",
      image: colortov,
      isIc: true,
      forPro: false,
    },
    {
      name: "TL494",
      image: colortov,
      isIc: false,
      forPro: false,
    },
    {
      name: "TDA2822",
      image: colortov,
      isIc: true,
      forPro: false,
    },
    {
      name: "LM386",
      image: colortov,
      isIc: true,
      forPro: false,
    },
    {
      name: "TDA3886",
      image: colortov,
      isIc: true,
      forPro: false,
    },
    {
      name: "74HC08",
      image: colortov,
      isIc: true,
      forPro: false,
    },
  ];

  const openCalculation = (calc: number) => {
    switch (calc) {
      case 0:
        router.push("/calc/resistor-code");

        break;
      case 1:
        router.push("/calc/resistance-to-color");
        break;
      case 2:
        router.push("/calc/resistance-serie-parr");
        break;
      case 3:
        router.push("/calc/resistivity");
        break;
      case 4:
        router.push("/calc/ohms-law");
        break;
      case 5:
        router.push("/calc/ohms-law");
        break;

      default:
        break;
    }
  };
  const openComponent = (calc: number) => {
    switch (calc) {
      case 0:
        router.push("/component/resistance");

        break;
      case 1:
        router.push("/component/transistor");
        break;
      case 3:
        router.push("/component/capacitor");
        break;

      default:
        break;
    }
  };
  const downloadImage = async (imageUrl: string) => {
    if (!imageUrl) return;
    const response = await fetch(imageUrl);
    const blob = await response.blob();
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "electroLab.jpg"; // Nom du fichier à télécharger
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  // Fonction pour filtrer les données
  const filteredDataCalculation = calculationList.filter((data) =>
    data.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const filteredDataSchematics = schematicsFree.filter((data) =>
    data.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const filteredDataComponent = component.filter((data) =>
    data.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
  return (
    <div className="flex justify-center">
      <Tabs
        defaultValue="Schematics"
        className="w-full mx-5 md:mx-[100px] my-5 md:my-[50px]"
      >
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="Calculator">Calculator</TabsTrigger>
          <TabsTrigger value="Schematics">Schematics</TabsTrigger>
          <TabsTrigger value="Component">Component</TabsTrigger>
        </TabsList>
        <TabsContent value="Calculator">
          <div className="flex justify-center">
            <Input
              className="max-w-[500px] my-[50px]"
              placeholder="search by name "
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Separator className="mt-5" />
          {filteredDataCalculation.map((data, index) => (
            <div key={index} className="grid   w-full">
              <div
                className="flex bg-slate-500 my-2 justify-between rounded-md w-full"
                onClick={() => {
                  openCalculation(index);
                  console.log(index);
                }}
                key={index + 1}
              >
                {" "}
                <Image
                  src={data.icon}
                  width={100}
                  height={100}
                  alt=""
                  className="rounded-md"
                  key={index + 2}
                />
                <div className="flex  mx-auto my-auto p-2" key={index + 3}>
                  <div>
                    {" "}
                    <p
                      className="text-white font-semibold md:text-xl"
                      key={index + 4}
                    >
                      {data.name}
                    </p>
                    <p className="text-white sm:text-sm" key={index + 5}>
                      {data.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}{" "}
          <br />
          <br />
          <br />
          <br />
          <br />
        </TabsContent>
        <TabsContent value="Schematics">
          <div className="flex justify-center">
            <Input
              className="max-w-[500px] my-[50px]"
              placeholder="search by name "
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex justify-center">
            <div className="grid gap-2">
              <div className="flex items-center gap-5 my-3">
                <p className="text-gray-600 font-semibold">Type:</p>
                <ToggleGroup
                  type="single"
                  onChange={(e) => {
                    console.log(` selection: ${e}`);
                  }}
                >
                  <ToggleGroupItem
                    value="a"
                    onChange={(e) => {
                      console.log(` selection: ${e}`);
                    }}
                    onClick={() => console.log("click")}
                  >
                    Main circuit
                  </ToggleGroupItem>
                  <ToggleGroupItem value="b">application</ToggleGroupItem>
                  <ToggleGroupItem value="c">focus</ToggleGroupItem>
                </ToggleGroup>
              </div>
              <div className="flex items-center gap-1 md:gap-3 my-3">
                <p className="text-gray-600 font-semibold">Category:</p>
                <ToggleGroup type="single" className="grid grid-cols-4 gap-3">
                  <ToggleGroupItem value="a">Charger</ToggleGroupItem>
                  <ToggleGroupItem value="b">amplifier</ToggleGroupItem>
                  <ToggleGroupItem value="c">detector</ToggleGroupItem>
                  <ToggleGroupItem value="d">alimentation</ToggleGroupItem>
                  <ToggleGroupItem value="e">oscillator</ToggleGroupItem>
                  <ToggleGroupItem value="f">Led</ToggleGroupItem>
                  <ToggleGroupItem value="g">converter</ToggleGroupItem>
                  <ToggleGroupItem value="h">radio</ToggleGroupItem>
                </ToggleGroup>
              </div>
            </div>
          </div>
          <Separator className="mt-5" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 w-full">
            {filteredDataSchematics.map((data, index) => (
              <div key={index} className="shadow-sm rounded-md">
                <div className="flex justify-center p-1 " key={index + 1}>
                  <Image
                    src={data.imageUrl}
                    alt=""
                    className="w-full max-h-[500px]"
                    width={500}
                    height={500}
                    key={index + 2}
                  />
                </div>
                <div className="flex justify-end ">
                  <div className="flex items-center gap-3 p-2">
                    <Button variant="ghost">
                      <Share2Icon className="text-gray-500" />
                    </Button>

                    <Button variant="ghost">
                      <File className="text-gray-500" />
                    </Button>
                    <Button
                      variant="ghost"
                      onClick={() => {
                        downloadImage(data.imageUrl);
                      }}
                    >
                      <Download className="text-gray-500" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <br />
          <br />
          <br />
          <br />
          <br />
        </TabsContent>
        <TabsContent value="Component">
          <div className="flex justify-center">
            <Input
              className="max-w-[500px] my-[50px]"
              placeholder="search by name "
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Separator className="mt-5" />

          <div className="grid grid-cols-2 gap-3">
            {filteredDataComponent.map((data, index) => (
              <div
                key={index}
                className="grid gap-2 shadow-md rounded-md w-full"
                onClick={() => {
                  openComponent(index);
                }}
              >
                <div
                  key={index + 4}
                  className="flex justify-end my-2 w-full mx-2"
                >
                  {data.isIc && (
                    <>
                      <CircuitBoardIcon className="text-green-600 mr-5" />
                    </>
                  )}
                </div>

                <p
                  className="text-center text-gray-600 font-bold my-2"
                  key={index + 1}
                >
                  {data.name}.
                </p>
                <div key={index + 2} className="flex justify-center">
                  <Image src={data.image} alt="" key={index + 3} />
                </div>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
/*
import { GetServerSideProps } from 'next';
import { initializeApp } from "firebase/app";
import { getFirestore, collection, getDocs, query, where } from "firebase/firestore";
// ... your Firebase config (same as above) ...

interface DocumentData {
  // Define the structure of your documents here
  name: string;
  description: string;
  // ... other fields
}

export const getServerSideProps: GetServerSideProps = async () => {
  const app = initializeApp(firebaseConfig);
  const db = getFirestore(app);
  const documentsRef = collection(db, 'yourCollectionName'); // Replace 'yourCollectionName'

  //Optionally add a query to filter your documents
  const q = query(documentsRef, where("status", "==", "active"));

  const querySnapshot = await getDocs(q);
  const documents: DocumentData[] = querySnapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data() as DocumentData, //Type assertion to ensure data matches your DocumentData interface
  }));

  return {
    props: {
      documents,
    },
  };
};

export default function MyComponent({ documents }: { documents: DocumentData[] }) {
  return (
    <ul>
      {documents.map((doc) => (
        <li key={doc.id}>
          <h3>{doc.name}</h3>
          <p>{doc.description}</p>
        </li>
      ))}
    </ul>
  );
}

*/

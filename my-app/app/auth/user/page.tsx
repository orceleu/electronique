"use client";
import { Button } from "@/components/ui/button";
import React, { useEffect, useState } from "react";
import { auth, db } from "../../auth/firebase/config";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import colortov from "../../../public/calculator_color_to_r.png";
import rtocolor from "../../../public/calculator_logo_r_to_color.png";
import resistancemontage from "../../../public/calculator_resistanceserieparr.png";
import resistivity from "../../../public/calculator_resistivite.png";
import diviseurtension from "../../../public/calculator_diviseur_de_tension.png";
import ohmslaw from "../../../public/calculator_urip.png";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

import { signOut, onAuthStateChanged, User } from "firebase/auth";
import { useRouter } from "next/navigation";
import { collection, doc, getDoc, getDocs } from "firebase/firestore";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import SelectTab from "@/app/clientComponent/selectTab";

interface Document {
  name: string;
  section: string;
  category: string;
  imageUrl: string;
}
export default function Users() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [isUserPro, setUserPro] = useState("free");
  const [searchQuery, setSearchQuery] = useState("");
  const [schematicsDataPro, setSchematicsDataPro] = useState<Document[]>([]);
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
  ];

  const listSchematicsPro = async (isPro: boolean) => {
    if (isPro) {
      const querySnapshot = await getDocs(collection(db, "schema"));
      const docs = querySnapshot.docs.map((doc) => doc.data() as Document);
      setSchematicsDataPro(docs);
      console.log(docs);
    } else {
      //no need to list pro data
    }
  };
  const getCustomerdata = async (userId: string) => {
    const docRef = doc(db, "users", userId); // replace with customerID
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      if (docSnap.data().ispro) {
        listSchematicsPro(docSnap.data().ispro);
        setUserPro("pro");

        console.log(`user is Pro?:${docSnap.data().ispro}`);
        console.log(`user is Pro?:${isUserPro}`);
      } else {
        setUserPro("free");

        console.log(`user is Pro?:${isUserPro}`);
      }
    } else {
      setUserPro("free");

      console.log(`user is Pro?:${isUserPro}`);
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);

      if (user !== null && user !== undefined) {
        console.log(user.uid);
        getCustomerdata(user.uid);
      }
    });
    return () => unsubscribe();
  }, [user]);
  const logOut = async () => {
    await signOut(auth);
    if (user == null) {
      router.replace("/auth");
    }
  };

  const openCalculation = (calc: number) => {
    switch (calc) {
      case 0:
        router.push("/resistor-code");

        break;
      case 1:
        router.push("/resistance-to-color");
        break;
      case 2:
        router.push("/resistance-serie-parr");
        break;
      case 3:
        router.push("/resistivity");
        break;
      case 4:
        router.push("/ohms-law");
        break;
      case 5:
        router.push("/ohms-law");
        break;

      default:
        break;
    }
  };

  // Fonction pour filtrer les données
  const filteredData = schematicsDataPro.filter((data) =>
    data.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const downloadImage = async (imageUrl: string) => {
    if (!imageUrl) return;
    const response = await fetch(imageUrl);
    const blob = await response.blob();
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "image.jpg"; // Nom du fichier à télécharger
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  return (
    <div>
      <Button onClick={logOut}>Log out</Button>
      <Button
        onClick={() => {
          downloadImage(
            "https://superb-caterpillar-664.convex.cloud/api/storage/a728e816-34ee-4600-86cd-b63564567989"
          );
        }}
      >
        downloadImage
      </Button>
      <p className="text-center text-xl my-5">
        {" "}
        is user pro: <span>{isUserPro}</span>
      </p>
      {isUserPro === "pro" ? (
        <>
          <div className="flex justify-center">
            <Tabs
              defaultValue="Schematics"
              className="w-full mx-5 md:mx-[100px] my-[50px]"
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
                  />
                </div>

                <p>calculator</p>

                {calculationList.map((data, index) => (
                  <div key={index} className="grid   w-full">
                    <div
                      className="flex bg-slate-500 my-2 justify-between rounded-md w-full"
                      onClick={() => {
                        openCalculation(index);
                        console.log(index);
                      }}
                    >
                      {" "}
                      <Image
                        src={data.icon}
                        width={100}
                        height={100}
                        alt=""
                        className="rounded-md"
                      />
                      <div className="flex  mx-auto my-auto p-2">
                        <div>
                          {" "}
                          <p className="text-white font-semibold md:text-xl">
                            {data.name}
                          </p>
                          <p className="text-white sm:text-sm">
                            {data.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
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
                      <ToggleGroup type="single">
                        <ToggleGroupItem
                          value="a"
                          onSelect={(e) => {
                            console.log(` selection: ${e}`);
                          }}
                        >
                          Main circuit
                        </ToggleGroupItem>
                        <ToggleGroupItem value="b">application</ToggleGroupItem>
                        <ToggleGroupItem value="c">focus</ToggleGroupItem>
                      </ToggleGroup>
                    </div>
                    <div className="flex items-center gap-1 md:gap-3 my-3">
                      <p className="text-gray-600 font-semibold">Category:</p>
                      <ToggleGroup
                        type="single"
                        className="grid grid-cols-4 gap-3"
                      >
                        <ToggleGroupItem value="a">Charger</ToggleGroupItem>
                        <ToggleGroupItem value="b">amplifier</ToggleGroupItem>
                        <ToggleGroupItem value="c">detector</ToggleGroupItem>
                        <ToggleGroupItem value="d">
                          alimentation
                        </ToggleGroupItem>
                        <ToggleGroupItem value="e">oscillator</ToggleGroupItem>
                        <ToggleGroupItem value="f">Led</ToggleGroupItem>
                        <ToggleGroupItem value="g">converter</ToggleGroupItem>
                        <ToggleGroupItem value="h">radio</ToggleGroupItem>
                      </ToggleGroup>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 w-full">
                  {filteredData.map((data, index) => (
                    <div key={index}>
                      <div className="flex justify-center shadow-sm rounded-md ">
                        <Image
                          src={data.imageUrl}
                          alt=""
                          className="w-full max-h-[500px] p-3"
                          width={500}
                          height={500}
                        />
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
                  />
                </div>
                <p>component</p>
              </TabsContent>
            </Tabs>
          </div>
        </>
      ) : (
        <>
          <SelectTab />
        </>
      )}
    </div>
  );
}

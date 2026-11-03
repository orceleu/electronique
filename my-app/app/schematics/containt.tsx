"use client";
import { useToast } from "@/components/hooks/use-toast";
import { onAuthStateChanged, User } from "firebase/auth";
import { useRouter } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";
import { useAuth } from "../auth/context/AuthContext";
import { collection, doc, getDoc, getDocs } from "firebase/firestore";
import { auth, db } from "../auth/firebase/config";
import {
  appName,
  h_1,
  h_2,
  paragraph,
  paragraph_bar,
  schematicsFree,
  text_container,
  textUpgrade,
  textUpgradeSimple,
} from "../constKey/constKey";
import { Input } from "@/components/ui/input";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { MdWorkspacePremium } from "react-icons/md";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import capture_pro_screen from "@/public/logo/capture_schematicPro.png";

import { Download, StarIcon } from "lucide-react";
import { Separator } from "@/components/ui/separator";
interface Document {
  name: string;
  section: string;
  category: string;
  imageUrl: string;
  desc: string;
}

export default function Containt() {
  const router = useRouter();
  const { toast } = useToast();
  const [user, setUser] = useState<User | null>(null);
  const userId = useRef<string | null>("");
  const userEmail = useRef<string | null>("");
  const [isUserPro, setUserPro] = useState("pro");
  const [credits, setCredits] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [schematicsDataPro, setSchematicsDataPro] = useState<Document[]>([]);
  const [categorySelected, setCategorySelected] = useState("");
  const [selectionType, setSelectionType] = useState("");
  const { isPro } = useAuth();
  const schematics = isPro ? schematicsDataPro : schematicsFree;
  const listSchematicsPro = async (isPro: boolean) => {
    if (isPro) {
      const querySnapshot = await getDocs(collection(db, "schema"));
      const docs: Document[] = querySnapshot.docs.map(
        (doc) => doc.data() as Document,
      );
      setSchematicsDataPro(docs);
      console.log(docs);
      console.log(schematicsDataPro);
    } else {
      //no need to list pro data
    }
  };
  const getCustomerdata = async (email: string) => {
    const docRef = doc(db, "users", email); // replace with customerID
    const docSnap = await getDoc(docRef);
    if (docSnap) {
      setLoading(false);
    }
    if (docSnap.exists()) {
      if (docSnap.data().ispro) {
        listSchematicsPro(docSnap.data().ispro);
        setUserPro("pro");
        setCredits(docSnap.data().credits);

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
        if (user.email !== null) {
          getCustomerdata(user.email);
        }

        userId.current = user.uid;
        userEmail.current = user.email;

        //  checkFirstSignUp();
      } /*else {
        router.replace("/auth"); bug aller retour entre auth et user/auth
      }*/
    });
    return () => unsubscribe();
  }, [user]);
  const openSchematics = (
    name: string,
    imgUrl: string,
    desc: string,
    category: string,
  ) => {
    sessionStorage.setItem("transferredText", `${desc}`);
    sessionStorage.setItem("transferredTextName", `${name}`);
    sessionStorage.setItem("transferredCategory", `${category}`);
    router.push(`/schematic/${name}?data=${encodeURIComponent(imgUrl)}`);
  };
  const downloadImage = async (imageUrl: string) => {
    if (!imageUrl) return;

    if (isUserPro == "pro") {
      console.log("user pro!!!");

      const response = await fetch(imageUrl);
      const blob = await response.blob();
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = `${appName.toLocaleLowerCase()}.jpg`; // Nom du fichier à télécharger
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      toast({
        variant: "default",
        title: `${textUpgrade}`,
      });
    }
  };

  const categoryFunc = (value: string) => {
    if (!categorySelected) {
      setCategorySelected(value);
    } else {
      setCategorySelected("");
    }
  };
  const selectionTypeFunc = (value: string) => {
    if (!selectionType) {
      setSelectionType(value);
    } else {
      setSelectionType("");
    }
  };
  //schematicsDataPro

  const filteredSelectionType = schematics.filter((data) =>
    data.section?.toLowerCase().includes(selectionType.toLowerCase()),
  );

  const filteredSelection = filteredSelectionType.filter((data) =>
    data.category?.toLowerCase().includes(categorySelected.toLowerCase()),
  );
  const filteredDataSchematics = filteredSelection.filter((data) =>
    data.name?.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handleDownload = (pdfName: string) => {
    const link = document.createElement("a");
    link.href = `/pdf/${pdfName}`; // Le fichier doit être dans /public
    link.download = `${pdfName}`; // Nom du fichier à télécharger
    link.click();
  };

  return (
    <div>
      <div className={text_container}>
        <h1 className={h_1}>
          Electronic Schematics Collection – Explore, Build, and Learn.
        </h1>
        <p className={paragraph}>
          Welcome to the CircuitSkill Electronic Schematics Collection, your
          all-in-one library to explore, understand, and design practical
          electronic circuits. Each schematic is organized by category, so you
          can easily find what you need — whether it&apos;s a charger, an
          amplifier, a detector, a power supply, a LED circuit, a converter, or
          even radio frequency (RF) designs.
        </p>

        <p className={paragraph_bar}>
          Here, you&apos;ll discover a wide range of circuit schematics for
          every level, from simple educational projects to advanced electronic
          designs. Each schematic comes with a{" "}
          <strong>clear explanation</strong> to help you understand the main
          principles behind its operation. And if you want to go deeper, our{" "}
          <strong>AI assistant</strong> is here to provide detailed insights,
          answer your questions, and help you fully master how each circuit
          works.
        </p>
        <h2 className={h_2}>Example Schematics Included</h2>
        <p className={paragraph}>
          Op-amp circuit (Operational Amplifier), for inverter, non-inverter, or
          integrator configurations. <strong> Astable NE555 circuit:</strong>{" "}
          the timeless signal generator and LED blinker.{" "}
          <strong>Battery charger schematic:</strong> safely recharge Li-Ion or
          NiMH batteries. <strong>Boost converter:</strong> efficiently step up
          your voltage source. <strong>Buck converter:</strong> step down
          voltage while keeping efficiency high.{" "}
          <strong>Flyback converter:</strong> the heart of modern switch-mode
          power supplies. <strong>Audio amplifier Class AB :</strong> clear,
          balanced, and powerful sound amplification.{" "}
          <strong>Inverting amplifier:</strong> a great starting point to master
          op-amp behavior. <strong>Integrator circuit:</strong> fundamental in
          analog signal processing. <strong>H-Bridge with transistors:</strong>{" "}
          ideal for controlling motors and bidirectional loads.
        </p>
        <p className={paragraph_bar}>
          Each schematic category has been carefully crafted to be easy to
          understand and ready to use — whether you&apos;re experimenting with
          amplifiers, LED drivers, signal detectors, or power conversion
          circuits.
        </p>

        <p className={paragraph}>
          So dive in, tweak the circuits, and let your creativity flow.
          <strong>Ouff, look for yourself! ⚡</strong>
        </p>
      </div>
      <Separator className="my-5" />
      <div className="flex justify-center">
        <Input
          className="w-full max-w-[500px] my-5 md:my-[50px] "
          placeholder="search by type and Category  "
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>
      <div className="flex justify-center p-4">
        <div className="grid w-full max-w-[500px] gap-6">
          {/* Section Type */}
          <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-5">
            <p className="text-sm md:text-lg text-gray-600 font-semibold min-w-[80px]">
              Type:
            </p>

            <ToggleGroup
              type="single"
              className="flex flex-wrap md:flex-nowrap justify-start gap-2 w-full"
            >
              <ToggleGroupItem
                value="a"
                onClick={() => selectionTypeFunc("Main")}
                className="flex-1 font-bold bg-slate-200 hover:bg-slate-400 text-xs md:text-sm"
              >
                Main circuit
              </ToggleGroupItem>

              <ToggleGroupItem
                value="b"
                onClick={() => selectionTypeFunc("Application")}
                className="flex-1 font-bold bg-slate-200 hover:bg-slate-400 text-xs md:text-sm"
              >
                Application
              </ToggleGroupItem>

              <ToggleGroupItem
                value="c"
                onClick={() => selectionTypeFunc("Focus")}
                className="flex-1 font-bold bg-slate-200 hover:bg-slate-400 text-xs md:text-sm"
              >
                Focus
              </ToggleGroupItem>
            </ToggleGroup>
          </div>

          {/* Section Category */}
          <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-3">
            <p className="text-sm md:text-lg text-gray-600 font-semibold min-w-[80px] md:mt-2">
              Category:
            </p>

            <ToggleGroup
              type="single"
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 w-full"
            >
              <ToggleGroupItem
                value="a"
                onClick={() => categoryFunc("charger")}
                className="font-bold bg-slate-200 text-xs md:text-sm hover:bg-slate-400 h-10"
              >
                Charger
              </ToggleGroupItem>

              <ToggleGroupItem
                value="b"
                onClick={() => categoryFunc("amplifier")}
                className="font-bold bg-slate-200 text-xs md:text-sm hover:bg-slate-400 h-10"
              >
                Amplifier
              </ToggleGroupItem>

              <ToggleGroupItem
                value="c"
                onClick={() => categoryFunc("detector")}
                className="font-bold bg-slate-200 text-xs md:text-sm hover:bg-slate-400 h-10"
              >
                Detector
              </ToggleGroupItem>

              <ToggleGroupItem
                value="d"
                onClick={() => categoryFunc("alimentation")}
                className="font-bold bg-slate-200 text-xs md:text-sm hover:bg-slate-400 h-10"
              >
                Alim
              </ToggleGroupItem>

              <ToggleGroupItem
                value="e"
                onClick={() => categoryFunc("oscillator")}
                className="font-bold bg-slate-200 text-xs md:text-sm hover:bg-slate-400 h-10"
              >
                Oscillator
              </ToggleGroupItem>

              <ToggleGroupItem
                value="f"
                onClick={() => categoryFunc("led")}
                className="font-bold bg-slate-200 text-xs md:text-sm hover:bg-slate-400 h-10"
              >
                Led
              </ToggleGroupItem>

              <ToggleGroupItem
                value="g"
                onClick={() => categoryFunc("converter")}
                className="font-bold bg-slate-200 text-xs md:text-sm hover:bg-slate-400 h-10"
              >
                Converter
              </ToggleGroupItem>

              <ToggleGroupItem
                value="h"
                onClick={() => categoryFunc("radio")}
                className="font-bold bg-slate-200 text-xs md:text-sm hover:bg-slate-400 h-10"
              >
                Radio
              </ToggleGroupItem>
            </ToggleGroup>
          </div>
        </div>
      </div>
      <Separator className="mt-5" />
      <div className="mt-[25px] md:mt-[50px]">
        {!isPro && (
          <div>
            <div className="flex justify-center m-4">
              <div className="flex items-center">
                <p className="md:text-xl font-bold text-center text-gray-500">
                  Unlock all features and gain access to all resources by
                  upgrading to the full version.
                </p>

                <MdWorkspacePremium className="size-9 text-yellow-500" />
              </div>
            </div>

            <div className="flex justify-center">
              <Image
                src={capture_pro_screen}
                alt="pro user capture"
                className="w-full max-w-[700px] md:mb-[100px] shadow-md "
              />
            </div>
          </div>
        )}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 md:gap-3 mt-10 mb-24 w-full">
        {filteredDataSchematics.map((data, index) => (
          <div
            key={index}
            className=" hover:border-[2px]  bg-white cursor-pointer"
            onClick={() => {
              openSchematics(
                data.name,
                data.imageUrl,
                data.desc,
                data.category,
              );
            }}
          >
            {" "}
            <p className="text-gray-400 font-bold m-2" key={index + 4}>
              {data.section}
            </p>
            <p
              className="text-center font-semibold text-gray-700  underline"
              key={index + 3}
            >
              {data.name}
            </p>
            <div className="flex justify-center p-1" key={index + 5}>
              <Image
                src={data.imageUrl}
                alt="Electronics Schematics"
                className="w-full max-h-[500px]"
                width={2024}
                height={1512}
                key={index + 6}
              />
            </div>
            <div className="flex justify-end mb-2" key={index + 7}>
              <div className="flex items-center gap-2" key={index + 8}>
                <Button variant="ghost" key={index + 9}>
                  <StarIcon className="text-gray-500" key={index + 10} />
                </Button>
                <Button
                  className="mr-4"
                  variant="ghost"
                  onClick={() => {
                    downloadImage(data.imageUrl);
                  }}
                  key={index + 11}
                >
                  <Download className="text-gray-500" key={index + 12} />
                </Button>
              </div>
            </div>
            <Separator />
          </div>
        ))}
      </div>

      {!isPro && (
        <p
          className="text-center underline text-emerald-600 cursor-pointer select-none mb-24"
          onClick={() => {
            toast({
              variant: "default",
              title: `${textUpgradeSimple}`,
            });
          }}
        >
          SEE more.
        </p>
      )}
    </div>
  );
}

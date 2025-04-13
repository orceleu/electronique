"use client";
import { appName } from "@/app/constKey/constKey";
import { Button } from "@/components/ui/button";
import {
  ArrowLeftIcon,
  LoaderIcon,
  ReplyAllIcon,
  SendIcon,
  UserIcon,
} from "lucide-react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  updateDoc,
  where,
} from "firebase/firestore";
import { auth, db } from "@/app/auth/firebase/config";
import { fal } from "@fal-ai/client";

import { useChat } from "@ai-sdk/react";

import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import FormattedText from "@/app/clientComponent/formattedText";
import Footer from "@/app/clientComponent/footer";
import { FaRobot } from "react-icons/fa6";
import { IoClose } from "react-icons/io5";
import { useAuth } from "@/app/auth/context/AuthContext";
import { onAuthStateChanged, User } from "firebase/auth";
export default function Schematics({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const {
    messages,
    input,
    handleInputChange,
    handleSubmit,
    isLoading,
    error,
    reload,
    stop,
  } = useChat({
    api: "/api/aichat",
    streamProtocol: "text",
    onResponse(response) {
      console.log("generating response");
    },
    onFinish(message, options) {
      updateChatAiUsedQuery();
      console.log(message);
    },
  });
  const [text, setText] = useState("");
  const searchParams = useSearchParams();
  const schematicUrl = searchParams.get("data");
  const aiDescription = useRef("");

  const [responsePro, setResponsePro] = useState(false);
  const [credits, setCredits] = useState(0);
  const route = useRouter();
  const userEmail = useRef<string | null>("");
  const [user, setUser] = useState<User | null>(null);
  const { isPro } = useAuth();
  fal.config({
    credentials:
      "b19ed43f-36d5-4fd1-8e42-4a1afc4f7e5f:f174631ca8e3dacef92fd49efa709e0e",
  });
  const desc = [
    `A DC-DC converter allows elevation of an input dc voltage making it twice on its output. This is a useful innovation for devices that use DC power supply that is made twice as its input dc voltage.


This circuit is a DC-DC Converter that converts 6 volt source into 12 volt DC source. Basically it is an electronic circuit that increases the DC voltage from lower to a higher value. The simplicity of its innovation is a leap towards multiplying DC power by a source half its output. It is applied to simple but useful everyday used electronics like radios, lights, relays, and other automotive accessories that needs 12 volt direct current.

 

dc-dc.jpg

DC-DC Converter
This class of switched-mode power supply found its way to the real world in 1950’s, however it was it innovated during the late 1960’s when it was used in the Aerospace industry where switches had become available. Now it has found its way deeper into the electronic era as more semiconductors are developed everyday. The main operating procedure of a DC-DC converter or Boost converter is to step up the voltage to provide elevation for a DC input voltage (6 volt DC is used in this circuit).

6-12conv.jpg

DC-DC Converter circuit diagram
The transistor in this circuit acts as a switch that makes the smaller current switch to a larger one as current is being charged in the inductor. A Zener diode allows the current to flow in one direction as well as in reverse when a voltage is above a certain breakdown voltage. The rectifier diode is used to handle higher current flow and has high capacitance under reverse bias conditions, current also flow in only one direction during the switching of the transistor. In this process the inductor charges up and release current as the transistor switches on and off, thus making the input DC voltage from 6 volts to 12 volts DC. This DC-DC Converter circuit is useful as an invention and as it is in a real world. We can use this circuit connecting a solar panel to a 6 volt battery allowing it to supply voltage to the circuit thus having a 12 volt output which you can connect devices that require 12 volts to run. There are many types of developed converters and this is one of many unique converters that is used every time and everywhere.

 `,
    "fgtrdfghijkjhg",
  ];
  const showSlugText = async () => {
    setText((await params).slug);
    aiDescriptionToUse((await params).slug);
  };
  const updateChatAiUsedQuery = async () => {
    let crd = credits - 10;
    if (user?.email) {
      try {
        await updateDoc(doc(db, "users", user.email), {
          credits: crd,
        });
        console.log("inserted to userPlan!.");
        setCredits(crd);
      } catch (e) {
        console.error("Error:", e);
      }
    }
  };
  const getCustomerdata = async (email: string) => {
    const docRef = doc(db, "users", email); // replace with customerID
    const docSnap = await getDoc(docRef);
    if (docSnap) {
      //setLoading(false);
    }
    if (docSnap.exists()) {
      if (docSnap.data().ispro) {
        setCredits(docSnap.data().credits);
      } else {
        console.log(`user is Pro?`);
      }
    } else {
      console.log(`user is Pro?`);
    }
  };
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);

      if (user !== null && user !== undefined) {
        if (user.email !== null) {
          userEmail.current = user.email;
          getCustomerdata(user.email);
        }
      }
    });
    return () => unsubscribe();
  }, [user]);

  const searchDocInDataBase = async (key: string): Promise<string> => {
    try {
      const q = query(
        collection(db, "component_texts"),
        where("title", "==", key)
      );
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map((doc) => doc.data().content)[0] || "";
    } catch (error) {
      console.error("Erreur lors de la récupération des données :", error);
      return "Erreur lors du chargement du contenu.";
    }
  };
  const aiDescriptionToUse = (txt: string) => {
    switch (txt) {
      case "6-to-12v-boost-converter":
        aiDescription.current = desc[0];
        console.log(aiDescription.current);
        break;

      default: //vas chercher dans la base de donnee
        break;
    }
  };
  useEffect(() => {
    showSlugText();
  }, []);
  return (
    <div>
      <div className=" flex w-full justify-start fixed top-0 z-10 shadow-md bg-white">
        <Button variant="ghost" className="m-2" onClick={() => route.back()}>
          <ArrowLeftIcon />
        </Button>
        <pre className="my-auto mx-auto text-gray-700 font-bold text-center">
          {appName}: {text}.
        </pre>
      </div>
      <br />
      <br />
      <br />
      <div className="flex justify-center w-full p-3 md:p-[100px]">
        <div className="grid gap-10">
          <Image
            src={schematicUrl || ""}
            alt="circuit"
            className="w-full rounded-md"
            width={1024}
            height={512}
          />
          <p className="font-bold mb-2">Description:</p>
          <p className="text-center text-gray-700">
            Un convertisseur boost est un convertisseur DC-DC qui augmente la
            tension d&apos;entrée continue en une tension de sortie continue
            plus élevée. Il utilise un composant de stockage d&apos;énergie
            (généralement une inductance) pour stocker l&apos;énergie pendant
            une partie du cycle de commutation, et la libérer ensuite dans la
            sortie à une tension plus élevée. Il nécessite un interrupteur
            électronique (typiquement un transistor MOSFET ou IGBT) pour
            contrôler le flux d&apos;énergie. En résumé, il transforme une
            tension plus faible en une tension plus élevée, tout en conservant
            une certaine valeur de puissance.
          </p>
          <p className="text-end text-gray-300 font-bold">
            AIcredits:<span className="text-slate-400">{credits}</span>
          </p>
          <div className="grid h-[500px] w-full border rounded-sm p-5">
            <ScrollArea className="h-[400px] w-full rounded-sm ">
              <div>
                <p className="text-gray-500 font-thin text-center">
                  Start a converssation with AI tutor.
                </p>
                <div className="flex space-x-4">
                  <button
                    className={`px-4 py-2 border rounded ${
                      responsePro ? "bg-blue-500 text-white" : "bg-gray-200"
                    }`}
                    onClick={() => setResponsePro(true)}
                  >
                    professionnel
                  </button>
                  <button
                    className={`px-4 py-2 border rounded ${
                      !responsePro ? "bg-blue-500 text-white" : "bg-gray-200"
                    }`}
                    onClick={() => setResponsePro(false)}
                  >
                    debutant
                  </button>
                </div>
                <div className="grid gap-2 my-5">
                  <FaRobot className="size-[30px] text-violet-500" />
                  <p>Hi! How can i assist you?</p>
                </div>
                {messages.map((m) => (
                  <div key={m.id} className="whitespace-pre-wrap">
                    {m.role == "user" ? (
                      <div className="flex justify-end">
                        <div className="grid gap-1 mr-5">
                          <div className="flex justify-end">
                            <UserIcon className="size-[30px] text-blue-500" />
                          </div>
                          <div className="flex items-center p-3  bg-gray-200 rounded-[30px] ">
                            {m.content}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="grid gap-1">
                        <FaRobot className="size-[30px] text-violet-500" />
                        <div className="flex items-center p-3  ">
                          <FormattedText text={m.content} />
                        </div>
                      </div>
                    )}
                  </div>
                ))}
                {isLoading && (
                  <div className="grid gap-1 mt-5">
                    <div className="flex justify-center">
                      <LoaderIcon className="animate-spin" />
                    </div>
                    <Button
                      variant="ghost"
                      type="button"
                      onClick={() => stop()}
                    >
                      <IoClose className="text-red-500" />
                    </Button>
                  </div>
                )}
                {error && (
                  <>
                    <p className="text-red-500 text-center">
                      An error occurred.
                    </p>
                    <Button
                      variant="ghost"
                      type="button"
                      onClick={() => reload()}
                    >
                      <ReplyAllIcon />
                    </Button>
                  </>
                )}
              </div>
            </ScrollArea>

            <form
              onSubmit={(event) => {
                if (isPro) {
                  if (credits >= 0) {
                    handleSubmit(event, {
                      body: {
                        customKey: schematicUrl,
                        responsePro: responsePro,
                      },
                    });
                  } else {
                    alert("you are out of credits");
                  }
                } else {
                  alert("user not pro!!");
                }
              }}
            >
              <div className="sticky bottom-0 bg-gray-200  w-full rounded-lg p-2">
                <div className=" flex items-center gap-2 ">
                  <Input
                    value={input}
                    placeholder="ask AI something..."
                    onChange={handleInputChange}
                    disabled={isLoading}
                  />
                  <Button disabled={isLoading} variant="ghost" type="submit">
                    <SendIcon className="text-violet-500" />
                  </Button>
                </div>
              </div>
            </form>
          </div>

          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
        </div>
      </div>
      <Footer />
    </div>
  );
}

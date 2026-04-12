"use client";
import React, { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  BrainCircuit,
  BrainCircuitIcon,
  SendIcon,
  UserIcon,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { FaQuestion, FaSpinner } from "react-icons/fa6";
import { RiRobot3Fill } from "react-icons/ri";
import { ScrollArea } from "@/components/ui/scroll-area";
import { fal } from "@fal-ai/client";
import { Message, useChat } from "@ai-sdk/react";
import { Input } from "@/components/ui/input";
import FormattedText from "@/app/clientComponent/formattedText";
import {
  IoCloseCircleOutline,
  IoReloadCircleOutline,
  IoSchool,
} from "react-icons/io5";
import { useAuth } from "@/app/auth/context/AuthContext";
import { onAuthStateChanged, User } from "firebase/auth";
import { collection, doc, getDoc, setDoc, updateDoc } from "firebase/firestore";
import { auth, db } from "../auth/firebase/config";
import { useToast } from "@/components/hooks/use-toast";
import { BiBrain } from "react-icons/bi";
import Image from "next/image";
import logo from "@/public/logo/circuit_skills_logo.jpg";
import { textUpgrade } from "../constKey/constKey";
function parseMessages(input: string): Message[] {
  const messages: Message[] = [];

  // Nettoyage des ; orphelins
  const fixed = input
    .split("\n")
    .map((line, index, arr) => {
      if (line.trim() === ";" && index > 0) {
        arr[index - 1] += ";";
        return null;
      }
      return line;
    })
    .filter(Boolean)
    .join("\n");

  // Séparation par messages terminés par un `;`
  const rawMessages = fixed
    .split(/;\s*\n/)
    .map((msg) => msg.trim())
    .filter((msg) => msg.length > 0);

  for (const raw of rawMessages) {
    const parts = raw
      .split(";")
      .map((p) => p.trim())
      .filter(Boolean);
    const obj: Record<string, string> = {};

    for (const part of parts) {
      const [key, value] = part.split("&");
      if (key && value !== undefined) {
        obj[key] = value;
      }
    }

    if (!obj.id || !obj.role || !obj.content) {
      throw new Error("Message incomplet");
    }

    messages.push({
      id: obj.id,
      role: obj.role as "user" | "assistant",
      content: obj.content,
    });
  }

  return messages;
}
const formatMessages = (messages: Message[]): string => {
  return messages
    .map((msg) => `id&${msg.id};role&${msg.role};content&${msg.content};`)
    .join("\n\n"); // Deux sauts de ligne entre chaque message
};

export default function AiSidechat() {
  const docKey = useRef("globalKey");
  const userEmail = useRef<string | null>("");
  const [user, setUser] = useState<User | null>(null);
  const [credits, setCredits] = useState(0);
  const [responsePro, setResponsePro] = useState(true);
  const { toast } = useToast();

  const { isPro } = useAuth();
  const {
    messages,
    setMessages,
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
      createOrUpdateChatDocument(
        userEmail.current,
        formatMessages(messages),
        docKey.current,
      );
    },
  });

  fal.config({
    credentials:
      "b19ed43f-36d5-4fd1-8e42-4a1afc4f7e5f:f174631ca8e3dacef92fd49efa709e0e",
  });
  async function createOrUpdateChatDocument(
    userEmail: string | null,
    data: any,
    docName: string,
  ) {
    console.log(data);
    try {
      // Référence à la collection `schematics`
      const schematicsCollection = collection(
        db,
        `AiChat/${userEmail}/AiGlobal`,
      );

      // Création d'un document avec ID auto
      const newSchematicDocRef = doc(schematicsCollection, docName);

      // Chemin complet vers le sous-document `doc`
      //const nestedDocRef = doc(newSchematicDocRef, "doc", crypto.randomUUID());

      //const snapshot = await getDoc(newSchematicDocRef);
      await setDoc(newSchematicDocRef, { data: data });
      /* if (snapshot.exists()) {
        console.log("Document exists. Updating...");
        await updateChatDocument(newSchematicDocRef, { data: data });
      } else {
        console.log("Document does not exist. Creating...");
        await setDoc(newSchematicDocRef, { data: data });
      }*/
    } catch (error) {
      console.error(
        "Erreur lors de la création/mise à jour du document :",
        error,
      );
    }
  }
  async function updateChatDocument(docRef: ReturnType<typeof doc>, data: any) {
    try {
      await setDoc(
        docRef,

        data,
        { merge: true },
      );
      console.log("Document mis à jour avec succès !");
    } catch (error) {
      console.error("Erreur lors de la mise à jour :", error);
    }
  }
  const updateChatAiUsedQuery = async () => {
    let crd = credits - 1;
    if (user?.email) {
      try {
        await updateDoc(doc(db, "users", user.email), {
          credits: crd,
        });
        console.log("used query updated!.");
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
  const getMessages = async (docName: string) => {
    if (userEmail.current !== null && userEmail.current !== "") {
      // Référence à la collection `schematics`
      const schematicsCollection = collection(
        db,
        `AiChat/${userEmail.current}/AiGlobal`,
      );

      // Création d'un document avec ID auto
      const newSchematicDocRef = doc(schematicsCollection, docName);

      // Chemin complet vers le sous-document `doc`
      //const nestedDocRef = doc(newSchematicDocRef, "doc", crypto.randomUUID());

      const snapshot = await getDoc(newSchematicDocRef);

      const messages = snapshot.get("data");

      console.log(messages);
      // setUserChat(messages);
      setMessages(parseMessages(messages));
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);

      if (user !== null && user !== undefined) {
        if (user.email !== null) {
          userEmail.current = user.email;
          getCustomerdata(user.email);
          getMessages(docKey.current);
        }
      }
    });
    return () => unsubscribe();
  }, [user]);
  return (
    <>
      <div className="flex flex-col w-full z-10 fixed bottom-[130px] end-7 ">
        <div className="flex justify-end">
          <Sheet>
            <SheetTrigger asChild>
              <BrainCircuitIcon className="text-green-600 size-16 bg-slate-50 p-2 hover:bg-slate-300 rounded-lg" />
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle className="text-center">
                  <IoSchool className="text-gray-500" /> AI Tutor.
                  <span className="text-sm text-gray-500 mx-2">(-1/req)</span>
                </SheetTitle>
                <SheetDescription className="text-center">
                  Remaining:<span>{credits}</span>
                </SheetDescription>
                <div className="flex space-x-4">
                  <button
                    className={`px-4 py-2 border rounded ${
                      responsePro ? "bg-emerald-600 text-white" : "bg-gray-200"
                    }`}
                    onClick={() => setResponsePro(true)}
                  >
                    professionnal
                  </button>
                  <button
                    className={`px-4 py-2 border rounded ${
                      !responsePro ? "bg-emerald-600 text-white" : "bg-gray-200"
                    }`}
                    onClick={() => setResponsePro(false)}
                  >
                    beginner
                  </button>
                </div>
              </SheetHeader>
              <ScrollArea className="h-screen">
                <div className="flex flex-col w-full max-w-md py-24 mx-auto stretch">
                  {messages.map((m) => (
                    <div key={m.id} className="whitespace-pre-wrap">
                      {m.role == "user" ? (
                        <div className="flex justify-end">
                          <div className="grid gap-1 mr-5">
                            <div className="flex justify-end">
                              <UserIcon className="size-[30px] text-gray-500" />
                            </div>
                            <div className="flex items-center p-3  bg-gray-200 rounded-[30px] ">
                              <p className="text-sm">{m.content}</p>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="grid gap-1 mt-2">
                          <Image
                            src={logo}
                            alt="ai logo"
                            className="size-[30px] rounded-full"
                          />

                          <div className="flex items-center  p-3  ">
                            <FormattedText text={m.content} />
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                  {isLoading && (
                    <div className="grid gap-1 mt-5">
                      <div className="flex justify-center">
                        <FaSpinner className="animate-spin" />
                      </div>
                      <Button
                        variant="ghost"
                        type="button"
                        onClick={() => stop()}
                      >
                        <IoCloseCircleOutline />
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
                        <IoReloadCircleOutline />
                      </Button>
                    </>
                  )}
                  <form
                    onSubmit={(event) => {
                      event.preventDefault();
                      if (isPro) {
                        if (credits >= 1) {
                          handleSubmit(event, {
                            body: {
                              customKey: "text that not begin by https//",
                              responsePro: responsePro,
                            },
                          });
                        } else {
                          toast({
                            variant: "default",
                            title: `increase your credit to continue using this feature.`,
                          });
                        }
                      } else {
                        toast({
                          variant: "default",
                          title: `${textUpgrade}`,
                        });
                      }
                    }}
                  >
                    <div className="bg-gray-200 fixed bottom-5 mr-5 rounded-lg p-2">
                      <div className="end-10 flex items-center gap-2 ">
                        <Input
                          value={input}
                          placeholder="Your AI Study Buddy"
                          onChange={handleInputChange}
                          disabled={isLoading}
                          className="h-[40px]"
                        />
                        <Button
                          disabled={isLoading}
                          variant="ghost"
                          type="submit"
                        >
                          <SendIcon className="text-emerald-600" />
                        </Button>
                      </div>
                    </div>
                  </form>
                  <br />
                  <br />
                  <br />
                  <br />
                  <br />
                  <br />
                  <br />
                  <br />
                  <br />
                  <br />
                </div>
              </ScrollArea>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </>
  );
}

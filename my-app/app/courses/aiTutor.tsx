"use client";
import { useAuth } from "@/app/auth/context/AuthContext";
import {
  formula,
  grid_container,
  h_1,
  h_2,
  h_3,
  paragraph,
  paragraph_bar,
  text_container,
  textUpgrade,
  WEBSITE_URL,
} from "@/app/constKey/constKey";
import { useToast } from "@/components/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Download, LoaderIcon, SendIcon, UserIcon } from "lucide-react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";
import { Message, useChat } from "@ai-sdk/react";
import FormattedText from "@/app/clientComponent/formattedText";
import { IoClose, IoReload } from "react-icons/io5";
import logo from "@/public/logo/circuit_skills_logo.jpg";
import { getJsonByPath } from "./returnfunction";
import { Separator } from "@/components/ui/separator";
import { collection, doc, getDoc, setDoc, updateDoc } from "firebase/firestore";
import { auth, db } from "../auth/firebase/config";
import { onAuthStateChanged, User } from "firebase/auth";
function replaceSlashes(input: string): string {
  return input.replace(/\//g, "-");
}
export default function AiTutor() {
  const docKey = useRef("");
  const schematicUrl = useRef("nop");
  const { toast } = useToast();
  const [responsePro, setResponsePro] = useState(true);
  const [isVison, setVision] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  const [credits, setCredits] = useState(0);
  const userEmail = useRef<string | null>("");
  const { isPro } = useAuth();
  const pathname = usePathname();

  const parseMessages = (input: string): Message[] => {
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
  };
  const formatMessages = (messages: Message[]): string => {
    return messages
      .map((msg) => `id&${msg.id};role&${msg.role};content&${msg.content};`)
      .join("\n\n"); // Deux sauts de ligne entre chaque message
  };

  /*
    Tu pourrais passer des heures sur des forums ou des vidéos…
    Ou tu peux demander directement à l’IA experte de CircuitSkill, entraînée sur les circuits et explications du site.
    
    
    */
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
        replaceSlashes(pathname)
      );
    },
  });
  const res = getJsonByPath(pathname);
  function selectModel(isVision: boolean) {
    if (isVision) {
      schematicUrl.current = `https://circuitskills.app/${res.img}`;
    } else {
      schematicUrl.current = "nop";
    }
  }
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
        console.log(`user is not pro`);
      }
    } else {
      console.log(`user is not Pro?`);
    }
  };

  const getMessages = async (docName: string) => {
    if (userEmail.current !== null && userEmail.current !== "") {
      // Référence à la collection `schematics`
      const schematicsCollection = collection(
        db,
        `AiChat/${userEmail.current}/schematics`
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
  async function createOrUpdateChatDocument(
    userEmail: string | null,
    data: any,
    docName: string
  ) {
    console.log(data);
    try {
      // Référence à la collection `schematics`
      const schematicsCollection = collection(
        db,
        `AiChat/${userEmail}/schematics`
      );

      // Création d'un document avec ID auto
      const newSchematicDocRef = doc(schematicsCollection, docName);

      // Chemin complet vers le sous-document `doc`
      //const nestedDocRef = doc(newSchematicDocRef, "doc", crypto.randomUUID());

      // const snapshot = await getDoc(newSchematicDocRef);
      await setDoc(newSchematicDocRef, { data: data });
      /*if (snapshot.exists()) {
        console.log("Document exists. Updating...");
        await updateChatDocument(newSchematicDocRef, { data: data });
      } else {
        console.log("Document does not exist. Creating...");
        await setDoc(newSchematicDocRef, { data: data });
      }*/
    } catch (error) {
      console.error(
        "Erreur lors de la création/mise à jour du document :",
        error
      );
    }
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);

      if (user !== null && user !== undefined) {
        if (user.email !== null) {
          userEmail.current = user.email;
          getCustomerdata(user.email);
          getMessages(replaceSlashes(pathname));
          console.log(replaceSlashes(pathname));
        }
      }
    });
    return () => unsubscribe();
  }, [user]);

  return (
    <div className="flex justify-center w-full  p-3 max-h-[800px]  md:p-[50px]">
      <div className="grid ">
        <div className="flex justify-between">
          <p className="font-bold text-gray-700 text-xl">
            Any Questions?
            <span className="text-sm text-gray-500">(-10/req)</span>
          </p>

          <p className=" text-gray-300 font-bold">
            AIcredits:<span className="text-slate-400">{credits}</span>
          </p>
        </div>
        <div className="flex space-x-4 mt-4">
          <button
            className={`px-2 py-1 border rounded ${
              responsePro ? "bg-emerald-600 text-white" : "bg-gray-200"
            }`}
            onClick={() => setResponsePro(true)}
          >
            professionnal
          </button>
          <button
            className={`px-2 py-1 border rounded ${
              !responsePro ? "bg-emerald-600 text-white" : "bg-gray-200"
            }`}
            onClick={() => setResponsePro(false)}
          >
            beginner
          </button>
        </div>
        <Separator className="my-4 " />
        <div className="flex space-x-4 mb-4">
          <button
            className={`px-2 py-1 border rounded ${
              isVison ? "bg-emerald-600 text-white" : "bg-gray-200"
            }`}
            onClick={() => {
              setVision(true);

              selectModel(true);
            }}
          >
            vison
          </button>
          <button
            className={`px-2 py-1 border rounded ${
              !isVison ? "bg-emerald-600 text-white" : "bg-gray-200"
            }`}
            onClick={() => {
              setVision(false);
              selectModel(false);
            }}
          >
            llm
          </button>
        </div>
        <div className="grid h-[500px] w-full border rounded-sm p-5 bg-white">
          <ScrollArea className="h-[400px] w-full rounded-sm ">
            <div>
              <p className="text-gray-600 font-thin text-center underline">
                Start a conversation with AI tutor.
              </p>
              <p className="text-gray-500 font-thin text-center">
                Be as direct and precise as possible.
              </p>
              <p className="text-sm text-gray-500 font-thin text-center">
                (Ex: What is the role of component X in the circuit?, How does
                it work?)
              </p>
              <div className="grid gap-2 my-5">
                <Image
                  src={logo}
                  alt="ai logo"
                  className="size-[30px]  rounded-full"
                />
                <p className="text-sm">Hi! How can i assist you?</p>
              </div>
              {messages.map((m) => (
                <div key={m.id} className="whitespace-pre-wrap">
                  {m.role == "user" ? (
                    <div className="flex justify-end">
                      <div className="grid gap-1 mr-5">
                        <div className="flex justify-end">
                          <UserIcon className="size-[30px] text-gray-500" />
                        </div>
                        <div className="flex items-center p-3  bg-gray-200 rounded-[30px] ">
                          {m.content}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="grid gap-1">
                      <Image
                        src={logo}
                        alt="ai logo"
                        className="size-[30px] text-emerald-500 rounded-full"
                      />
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
                  <Button variant="ghost" type="button" onClick={() => stop()}>
                    <IoClose className="text-red-500" />
                  </Button>
                </div>
              )}
              {error && (
                <>
                  <p className="text-red-500 text-center">An error occurred.</p>
                  <Button
                    variant="ghost"
                    type="button"
                    onClick={() => reload()}
                  >
                    <IoReload />
                  </Button>
                </>
              )}
            </div>
          </ScrollArea>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (isPro) {
                if (credits >= 10) {
                  handleSubmit(event, {
                    body: {
                      customKey: schematicUrl.current,
                      responsePro: responsePro,
                      helpData: res.text,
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
            <div className="sticky bottom-0 bg-gray-200  w-full rounded-lg p-2">
              <div className=" flex items-center gap-2 ">
                <Input
                  value={input}
                  placeholder="ask AI something..."
                  onChange={handleInputChange}
                  disabled={isLoading}
                />
                <Button disabled={isLoading} variant="ghost" type="submit">
                  <SendIcon className="text-emerald-600" />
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
  );
}

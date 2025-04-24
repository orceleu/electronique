"use client";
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
  deleteField,
  doc,
  getDoc,
  getDocs,
  query,
  setDoc,
  updateDoc,
  where,
} from "firebase/firestore";
import { auth, db } from "@/app/auth/firebase/config";
import { fal } from "@fal-ai/client";

import { Message, useChat } from "@ai-sdk/react";

import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import FormattedText from "@/app/clientComponent/formattedText";
import Footer from "@/app/clientComponent/footer";
import { FaRobot } from "react-icons/fa6";
import { IoClose, IoReload } from "react-icons/io5";
import { useAuth } from "@/app/auth/context/AuthContext";
import { onAuthStateChanged, User } from "firebase/auth";
import { useToast } from "@/components/hooks/use-toast";

type MessageEntry = {
  role: string;
  message: string;
  conversation_id: string;
  created_at: string;
};
// ChatMessage attendu par useChat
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

/*const parseMessages = (str: string): Message[] => {
  return str
    .split(/\n{2,}/)
    .filter((block) => block.trim() !== "")
    .map((block) => {
      const fields = block
        .split(";")
        .filter((field) => field.includes("&"))
        .reduce((acc, field) => {
          const [key, ...rest] = field.split("&");
          const value = rest.join("&").trim();
          if (
            key === "role" &&
            !["user", "assistant", "system"].includes(value)
          ) {
            throw new Error(`Rôle invalide : ${value}`);
          }
          acc[key.trim() as keyof Message] = value as any;
          return acc;
        }, {} as Partial<Message>);

      if (!fields.id || !fields.role || !fields.content) {
        throw new Error("Message incomplet");
      }

      return fields as Message;
    });
};
*/
export default function Schematics({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const [text, setText] = useState("");
  const docKey = useRef("");
  const searchParams = useSearchParams();
  const schematicUrl = searchParams.get("data");
  const { toast } = useToast();
  const [responsePro, setResponsePro] = useState(true);
  const [credits, setCredits] = useState(0);
  const route = useRouter();
  const userEmail = useRef<string | null>("");
  const [user, setUser] = useState<User | null>(null);
  const { isPro } = useAuth();
  const [desc, setDesc] = useState("");
  fal.config({
    credentials:
      "b19ed43f-36d5-4fd1-8e42-4a1afc4f7e5f:f174631ca8e3dacef92fd49efa709e0e",
  });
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
        docKey.current
      );
    },
  });
  /*
 1 - convertir les donne en string format: "id:dhdjd;role:user;content:salut;"



content
: 
"hi"
createdAt
: 
Tue Apr 22 2025 15:04:10 GMT-0400 (Eastern Daylight Time) {}
experimental_attachments
: 
undefined
id
: 
"XhWqlpe8w2XICJoZ"
parts
: 
[{…}]
role
: 
"user"
  */
  async function deleteConv() {
    const schematicsCollection = collection(
      db,
      `AiChat/${userEmail}/schematics`
    );
    const newSchematicDocRef = doc(schematicsCollection, "inverter");
    await updateDoc(newSchematicDocRef, {
      data: deleteField(), // 👈 supprime la map entière
    });
  }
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

      const snapshot = await getDoc(newSchematicDocRef);

      if (snapshot.exists()) {
        console.log("Document exists. Updating...");
        await updateChatDocument(newSchematicDocRef, { data: data });
      } else {
        console.log("Document does not exist. Creating...");
        await setDoc(newSchematicDocRef, { data: data });
      }
    } catch (error) {
      console.error(
        "Erreur lors de la création/mise à jour du document :",
        error
      );
    }
  }

  async function updateChatDocument(docRef: ReturnType<typeof doc>, data: any) {
    try {
      await setDoc(
        docRef,

        data,
        { merge: true }
      );
      console.log("Document mis à jour avec succès !");
    } catch (error) {
      console.error("Erreur lors de la mise à jour :", error);
    }
  }
  const showSlugText = async () => {
    docKey.current = (await params).slug;
    const stored = sessionStorage.getItem("transferredText");
    const storedName = sessionStorage.getItem("transferredTextName");
    if (stored) {
      setDesc(stored);
      sessionStorage.removeItem("transferredText"); // Optionnel si one-time
    }
    if (storedName) {
      setText(storedName);
      sessionStorage.removeItem("transferredTextName"); // Optionnel si one-time
    }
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
        console.log(`user is not pro`);
      }
    } else {
      console.log(`user is not Pro?`);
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

  useEffect(() => {
    showSlugText();
  }, []);
  return (
    <>
      <div className=" flex w-full fixed top-0 z-10 shadow-md bg-white">
        <Button variant="ghost" className="m-2" onClick={() => route.back()}>
          <ArrowLeftIcon />
        </Button>
        <pre className="my-auto mx-auto text-gray-700 font-bold text-center">
          {text}.
        </pre>
      </div>
      <br />
      <br />

      <div className="flex justify-center  p-3 lg:mx-[250px] md:p-[50px]">
        <div className="grid gap-10">
          <p className="text-center text-gray-700 bg-slate-50 p-10 rounded-s-md">
            {desc}
          </p>
          <Image
            src={schematicUrl || ""}
            alt="circuit"
            className="w-full rounded-md "
            width={2024}
            height={1512}
          />
          <div className="flex justify-between">
            <p className="font-bold text-gray-700 text-xl">
              Any Questions?{" "}
              <span className="text-sm text-gray-500">(-10/req)</span>
            </p>

            <p className=" text-gray-300 font-bold">
              AIcredits:<span className="text-slate-400">{credits}</span>
            </p>
          </div>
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
          <div className="grid h-[500px] w-full border rounded-sm p-5">
            <ScrollArea className="h-[400px] w-full rounded-sm ">
              <div>
                <p className="text-gray-600 font-thin text-center underline">
                  Start a conversation with AI tutor.
                </p>
                <p className="text-gray-500 font-thin text-center">
                  Be as direct and precise as possible.
                </p>
                <p className="text-sm text-gray-500 font-thin text-center">
                  (Ex: What is the role of the x component in the circuit? )
                </p>
                <div className="grid gap-2 my-5">
                  <FaRobot className="size-[30px] text-emerald-500" />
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
                        <FaRobot className="size-[30px] text-emerald-500" />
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
                        customKey: schematicUrl,
                        responsePro: responsePro,
                        helpData: desc,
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
                    title: `Get full access to use this feature...`,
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

      <Footer />
    </>
  );
}

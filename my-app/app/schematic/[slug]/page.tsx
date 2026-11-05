"use client";
import { Button } from "@/components/ui/button";
import {
  ArrowLeftIcon,
  Download,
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
import { appName, schematicsFree, textUpgrade } from "@/app/constKey/constKey";
import ContextualAiAssistant from "@/app/clientComponent/contextualAiAssistant";
import { recordSchematicVisit } from "@/app/clientComponent/schematicHistory";
import logo from "@/public/logo/circuit_skills_logo.jpg";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
type MessageEntry = {
  role: string;
  message: string;
  conversation_id: string;
  created_at: string;
};
// ChatMessage attendu par useChat

interface Document {
  name: string;
  section: string;
  category: string;
  imageUrl: string;
  desc: string;
}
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
  const [schematicsDataPro, setSchematicsDataPro] = useState<Document[]>([]);
  const storedDesc = useRef("");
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

  const data = [
    {
      type: "Basic circuits (amplifiers, RC filters, etc.)",
      accuracy: "100%",
    },
    {
      type: "Transistor-based circuits (logic, audio, power supply)",
      accuracy: "~98%",
    },
    {
      type: "Op-amp circuits (comparators, amplifiers, active filters)",
      accuracy: "~98%",
    },
    {
      type: "Mixed-signal circuits (simple analog + digital)",
      accuracy: "~95%",
    },
    {
      type: "RF circuits, high-frequency designs, or complex microcontroller systems",
      accuracy: "~80% depending on clarity",
    },
  ];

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
      `AiChat/${userEmail}/schematics`,
    );
    const newSchematicDocRef = doc(schematicsCollection, docKey.current);
    await updateDoc(newSchematicDocRef, {
      data: deleteField(), // 👈 supprime la map entière
    });
  }
  const getMessages = async (docName: string) => {
    if (userEmail.current !== null && userEmail.current !== "") {
      // Référence à la collection `schematics`
      const schematicsCollection = collection(
        db,
        `AiChat/${userEmail.current}/schematics`,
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
    docName: string,
  ) {
    console.log(data);
    try {
      // Référence à la collection `schematics`
      const schematicsCollection = collection(
        db,
        `AiChat/${userEmail}/schematics`,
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
        error,
      );
    }
  }

  const openSchematics = (name: string, imgUrl: string, desc: string) => {
    sessionStorage.setItem("transferredText", `${desc}`);
    sessionStorage.setItem("transferredTextName", `${name}`);
    route.push(`/schematic/${name}?data=${encodeURIComponent(imgUrl)}`);
  };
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
  const showSlugText = async () => {
    const slug = (await params).slug;
    docKey.current = slug;
    const stored = sessionStorage.getItem("transferredText");
    const storedName = sessionStorage.getItem("transferredTextName");
    const storedDescs = sessionStorage.getItem("transferredCategory");
    recordSchematicVisit({
      name: storedName || slug,
      imageUrl: schematicUrl || "",
    });
    if (stored) {
      setDesc(stored);
      // sessionStorage.removeItem("transferredText"); // Optionnel si one-time
    }
    if (storedName) {
      setText(storedName);

      //sessionStorage.removeItem("transferredTextName"); // Optionnel si one-time
    }
    if (storedDescs) {
      storedDesc.current = storedDescs;
      //sessionStorage.removeItem("transferredTextName"); // Optionnel si one-time
    }
  };
  const filteredDataSchematics = schematicsDataPro.filter((data) =>
    data.category?.toLowerCase().includes(storedDesc.current),
  );
  const downloadImage = async (imageUrl: string) => {
    if (!imageUrl) return;
    // console.log(imageUrl);
    const response = await fetch(imageUrl);
    const blob = await response.blob();
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `${appName.toLocaleLowerCase()}_${text.toLocaleLowerCase()}.jpg`; // Nom du fichier à télécharger
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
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
  const listSchematicsPro = async (isPro: boolean) => {
    console.log("related content runining...");
    if (isPro) {
      const querySnapshot = await getDocs(collection(db, "schema"));
      const docs = querySnapshot.docs.map((doc) => doc.data() as Document);
      setSchematicsDataPro(docs);
      console.log(docs);
    } else {
      //no need to list pro data
    }
  };
  useEffect(() => {
    showSlugText();
    listSchematicsPro(true);
  }, []);
  return (
    <div className="bg-gray-100">
      <br />
      <br />
      <br />

      <div className="flex justify-center  p-3 lg:mx-[250px] md:p-[50px]">
        <div className="grid ">
          <p className="text-center text-gray-700 bg-slate-50 p-2 md:p-10 rounded-s-md my-2">
            {desc}
          </p>
          <div className="flex justify-end"></div>
          <Image
            src={schematicUrl || ""}
            alt="circuit"
            className="w-full  "
            width={2024}
            height={1512}
            priority
          />{" "}
          <Button
            variant="ghost"
            onClick={() => {
              if (schematicUrl) {
                downloadImage(schematicUrl);
              } else {
                console.log("url Image not found!");
              }
            }}
          >
            {" "}
            <Download className="text-gray-500" />
          </Button>
          {isPro ? (
            <div>
              <p className="text-center gap-4 text-xl font-semibold my-10">
                Related.
              </p>
              <div className="grid grid-cols-2  lg:grid-cols-3 gap-3 mt-10 w-full">
                {filteredDataSchematics.map((data, index) => (
                  <div
                    key={index}
                    className="shadow-sm hover:border-[2px]  bg-white"
                    onClick={() => {
                      openSchematics(data.name, data.imageUrl, data.desc);
                    }}
                  >
                    <p className="text-center font-semibold text-gray-700 my-2 underline">
                      {data.name}
                    </p>
                    <div className="flex justify-center p-1">
                      <Image
                        src={data.imageUrl}
                        alt=""
                        className="w-full max-h-[500px]"
                        width={2024}
                        height={1512}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <>
              <div>
                <p className="text-center gap-4 text-xl font-semibold my-10">
                  Related.
                </p>
                <div className="grid grid-cols-2  lg:grid-cols-3 gap-3 mt-10 w-full">
                  {schematicsFree.map((data, index) => (
                    <div
                      key={index}
                      className="shadow-sm hover:border-[2px]  bg-white"
                      onClick={() => {
                        openSchematics(data.name, data.imageUrl, data.desc);
                      }}
                    >
                      <p className="text-center font-semibold text-gray-700 my-2 underline">
                        {data.name}
                      </p>
                      <div className="flex justify-center p-1">
                        <Image
                          src={data.imageUrl}
                          alt=""
                          className="w-full max-h-[500px]"
                          width={2024}
                          height={1512}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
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
      <ContextualAiAssistant
        initialQuestion="Explain this electronic circuit."
        attachmentUrl={schematicUrl || undefined}
        attachmentType="image"
        pageTitle={text || "Electronic schematic"}
      />
    </div>
  );
}

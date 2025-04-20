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
  const [desc, setDesc] = useState("");
  fal.config({
    credentials:
      "b19ed43f-36d5-4fd1-8e42-4a1afc4f7e5f:f174631ca8e3dacef92fd49efa709e0e",
  });

  const showSlugText = async () => {
    //setText((await params).slug);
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
            <p className="font-bold text-gray-700 text-xl">Any Questions?</p>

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
          </div>{" "}
          <div className="grid h-[500px] w-full border rounded-sm p-5">
            <ScrollArea className="h-[400px] w-full rounded-sm ">
              <div>
                <p className="text-gray-500 font-thin text-center">
                  Start a conversation with AI tutor.
                </p>

                <div className="grid gap-2 my-5">
                  <FaRobot className="size-[30px] text-emerald-500" />
                  <p>Hi! How can i assist you?</p>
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
                      <ReplyAllIcon />
                    </Button>
                  </>
                )}
              </div>
            </ScrollArea>

            <form
              onSubmit={(event) => {
                if (isPro) {
                  if (credits >= 10) {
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
                  alert("Get full access to use this feature...");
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

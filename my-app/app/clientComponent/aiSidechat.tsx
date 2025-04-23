"use client";
import React, { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { SendIcon, UserIcon } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { FaSpinner } from "react-icons/fa6";
import { RiRobot3Fill } from "react-icons/ri";
import { ScrollArea } from "@/components/ui/scroll-area";
import { fal } from "@fal-ai/client";
import { useChat } from "@ai-sdk/react";
import { Input } from "@/components/ui/input";
import FormattedText from "@/app/clientComponent/formattedText";
import { IoCloseCircleOutline, IoReloadCircleOutline } from "react-icons/io5";
import { useAuth } from "@/app/auth/context/AuthContext";
import { onAuthStateChanged, User } from "firebase/auth";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { auth, db } from "../auth/firebase/config";
import { useToast } from "@/components/hooks/use-toast";
import { BiBrain } from "react-icons/bi";
export default function AiSidechat() {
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
    },
  });
  const userEmail = useRef<string | null>("");
  const [user, setUser] = useState<User | null>(null);
  const [credits, setCredits] = useState(0);
  const [responsePro, setResponsePro] = useState(false);
  const { toast } = useToast();

  const { isPro } = useAuth();
  fal.config({
    credentials:
      "b19ed43f-36d5-4fd1-8e42-4a1afc4f7e5f:f174631ca8e3dacef92fd49efa709e0e",
  });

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
  return (
    <>
      <div className="flex flex-col w-full fixed bottom-10 end-7 ">
        <div className="flex justify-end">
          <Sheet>
            <SheetTrigger asChild>
              <BiBrain className="text-green-600 size-16 hover:bg-slate-100 rounded-md" />
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle className="text-center">
                  Ai query.
                  <span className="text-sm text-gray-500">-1/req</span>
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
                          <RiRobot3Fill className="size-[30px] text-emerald-500" />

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
                          title: `Get full access to use this feature...`,
                        });
                      }
                    }}
                  >
                    <div className="bg-gray-200 fixed bottom-5 mr-5 rounded-lg p-2">
                      <div className="end-10 flex items-center gap-2 ">
                        <Input
                          value={input}
                          placeholder="ask AI something..."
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

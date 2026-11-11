"use client";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";
import {
  collection,
  deleteField,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import { auth, db } from "@/app/auth/firebase/config";
import Footer from "@/app/clientComponent/footer";
import { useAuth } from "@/app/auth/context/AuthContext";
import { onAuthStateChanged } from "firebase/auth";
import { appName, schematicsFree } from "@/app/constKey/constKey";
import SchematicChatbot, {
  ChatMessage,
} from "@/app/clientComponent/SchematicChatbot";
import { recordSchematicVisit } from "@/app/clientComponent/schematicHistory";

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
  const [responsePro] = useState(true);
  const creditsRef = useRef(0);
  const route = useRouter();
  const userEmail = useRef<string | null>("");
  const { isPro } = useAuth();
  const [desc, setDesc] = useState("");
  const [schematicsDataPro, setSchematicsDataPro] = useState<Document[]>([]);
  const storedDesc = useRef("");

  // Historique de conversation chargé depuis Firestore
  const [initialMessages, setInitialMessages] = useState<ChatMessage[]>([]);

  /* ---------------------------- Firestore ---------------------------- */

  async function deleteConv() {
    if (!userEmail.current) return;
    const schematicsCollection = collection(
      db,
      `AiChat/${userEmail.current}/schematics`,
    );
    const ref = doc(schematicsCollection, docKey.current);
    await updateDoc(ref, { data: deleteField() });
    setInitialMessages([]);
  }

  const getMessages = async (docName: string) => {
    if (!userEmail.current || !docName) return;
    try {
      const ref = doc(
        collection(db, `AiChat/${userEmail.current}/schematics`),
        docName,
      );
      const snapshot = await getDoc(ref);
      const raw = snapshot.get("data");
      if (typeof raw === "string") {
        try {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed))
            setInitialMessages(parsed as ChatMessage[]);
        } catch {
          // ancien format (id&...;role&...) : ignoré
        }
      }
    } catch (e) {
      console.error("Erreur chargement conversation :", e);
    }
  };

  async function createOrUpdateChatDocument(
    email: string | null,
    data: string,
    docName: string,
  ) {
    if (!email || !docName) return; // utilisateur non connecté : pas de sauvegarde
    try {
      const ref = doc(collection(db, `AiChat/${email}/schematics`), docName);
      await setDoc(ref, { data });
    } catch (error) {
      console.error(
        "Erreur lors de la création/mise à jour du document :",
        error,
      );
    }
  }

  const updateChatAiUsedQuery = async () => {
    if (!userEmail.current) return;
    const crd = creditsRef.current - 10;
    try {
      await updateDoc(doc(db, "users", userEmail.current), { credits: crd });
      creditsRef.current = crd;
    } catch (e) {
      console.error("Error:", e);
    }
  };

  // Appelé par le chatbot à la fin de chaque réponse
  const handleMessagesChange = (msgs: ChatMessage[]) => {
    createOrUpdateChatDocument(
      userEmail.current,
      JSON.stringify(msgs),
      docKey.current,
    );
    updateChatAiUsedQuery();
  };

  const getCustomerdata = async (email: string) => {
    const docSnap = await getDoc(doc(db, "users", email));
    if (docSnap.exists()) {
      if (docSnap.data().ispro) {
        creditsRef.current = docSnap.data().credits ?? 0;
      } else {
        console.log(`user is not pro`);
      }
    } else {
      console.log(`user is not Pro?`);
    }
  };

  /* ------------------------------ Page ------------------------------ */

  const openSchematics = (name: string, imgUrl: string, desc: string) => {
    sessionStorage.setItem("transferredText", `${desc}`);
    sessionStorage.setItem("transferredTextName", `${name}`);
    route.push(`/schematic/${name}?data=${encodeURIComponent(imgUrl)}`);
  };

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
    if (stored) setDesc(stored);
    if (storedName) setText(storedName);
    if (storedDescs) storedDesc.current = storedDescs;
  };

  const filteredDataSchematics = schematicsDataPro.filter((data) =>
    data.category?.toLowerCase().includes(storedDesc.current),
  );

  const downloadImage = async (imageUrl: string) => {
    if (!imageUrl) return;
    const response = await fetch(imageUrl);
    const blob = await response.blob();
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `${appName.toLocaleLowerCase()}_${text.toLocaleLowerCase()}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Auth : on utilise currentUser (et non l'ancien état `user`) et on attend le slug
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser?.email) {
        userEmail.current = currentUser.email;
        getCustomerdata(currentUser.email);
        const slug = docKey.current || (await params).slug;
        docKey.current = slug;
        getMessages(slug);
      } else {
        userEmail.current = "";
      }
    });
    return () => unsubscribe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const listSchematicsPro = async (isPro: boolean) => {
    if (isPro) {
      const querySnapshot = await getDocs(collection(db, "schema"));
      const docs = querySnapshot.docs.map((d) => d.data() as Document);
      setSchematicsDataPro(docs);
    }
  };

  useEffect(() => {
    showSlugText();
    listSchematicsPro(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
      {schematicUrl && (
        <SchematicChatbot
          schematicUrl={schematicUrl}
          schematicName={text || undefined}
          schematicDesc={desc}
          level={responsePro ? "pro" : "beginner"}
          lang="en"
          initialMessages={initialMessages}
          onMessagesChange={handleMessagesChange}
        />
      )}
    </div>
  );
}

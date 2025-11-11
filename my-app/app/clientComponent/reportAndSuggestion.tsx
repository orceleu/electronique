"use client";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { collection, doc, setDoc } from "firebase/firestore";
import { SendIcon } from "lucide-react";
import React, { useState } from "react";
import { db } from "../auth/firebase/config";
import { useAuth } from "../auth/context/AuthContext";
import { appName } from "../constKey/constKey";

interface props {
  ispro: boolean;
  userEmail: string;
  context: string;
}

export default function ReportAndSuggestion({
  ispro,
  userEmail,
  context,
}: props) {
  const [msj, setmsj] = useState("");
  const [filledEmail, setFilledEmail] = useState(userEmail);
  const { isPro } = useAuth();
  const sendFeedBack = async () => {
    try {
      const feedbackEntry = {
        ispro,
        filledEmail,
        context,
        msj,
        createdAt: new Date().toISOString(),
      };

      // Référence à la collection `schematics`
      const schematicsCollection = collection(db, `feedback`);

      // Création d'un document avec ID auto
      const newSchematicDocRef = doc(
        schematicsCollection,
        ` ${new Date().toISOString()}`
      );
      await setDoc(newSchematicDocRef, feedbackEntry);
      setmsj("");
      alert("Thanks for your feedback!");
    } catch (error) {
      console.error("Error saving feedback:", error);
    }
  };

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
  return (
    <div>
      {" "}
      <Dialog>
        <DialogTrigger asChild>
          <Button
            variant="ghost"
            className="text-emerald-600 font-bold hover:bg-gray-100/50 underline text-sm"
          >
            {" "}
            Bug or suggestion?
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogTitle className="text-center">
            Help us improve {appName}!
          </DialogTitle>
          <div className="grid gap-5">
            {!isPro && (
              <>
                <p className="font-bold ">Your Email.</p>
                <Input
                  type="email"
                  placeholder="Email"
                  value={filledEmail}
                  onChange={(e) => {
                    setFilledEmail(e.target.value);
                  }}
                />
              </>
            )}
            <div>
              <p className="font-bold">Message.</p>
              <Input
                value={msj}
                onChange={(e) => {
                  setmsj(e.target.value);
                }}
                placeholder="..."
              />
            </div>

            <Button
              className="w-full mt-2 bg-gray-500"
              onClick={() => {
                if (msj) {
                  sendFeedBack();
                } else {
                  alert("empty");
                }
              }}
            >
              send <SendIcon />
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

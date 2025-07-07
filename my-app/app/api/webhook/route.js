import { db } from "@/app/auth/firebase/config";
import { doc, setDoc, updateDoc } from "firebase/firestore";
import { NextResponse } from "next/server";
import Stripe from "stripe";

// Clé secrète Stripe (à garder privée)
const stripe = new Stripe(process.env.PRIVATE_STRIPE_SECRET_KEY);

// Webhook signing secret (très important pour sécuriser le webhook)
const endpointSecret = process.env.WEBHOOK_SECRET;

// Obligatoire pour lire le raw body (car Stripe le signe)
export const config = {
  api: {
    bodyParser: false,
  },
};

// Permet de lire le body brut
async function buffer(readable) {
  const chunks = [];
  for await (const chunk of readable) {
    chunks.push(typeof chunk === "string" ? Buffer.from(chunk) : chunk);
  }
  return Buffer.concat(chunks);
}

export async function POST(req) {
  const rawBody = await buffer(req.body);
  const sig = req.headers.get("stripe-signature");

  let event;

  try {
    event = stripe.webhooks.constructEvent(rawBody, sig, endpointSecret);
  } catch (err) {
    console.error("❌ Erreur de vérification webhook:", err.message);
    return new NextResponse(`Webhook Error: ${err.message}`, { status: 400 });
  }

  // 🔁 Gérer les événements Stripe
  switch (event.type) {
    case "checkout.session.completed":
      const session = event.data.object;

      const userId = session.metadata.userId;
      const userEmail = session.metadata.email;
      const userCredits = session.metadata.credits;
      const isUpdate = session.metadata.update;
      console.log(userId);
      console.log(userCredits);
      // Then define and call a function to handle the event checkout.session.completed
      if (isUpdate == true) {
        console.log("updated credit!");
        updateDocument(userEmail, userCredits);
      } else {
        addCustomerSub_Id(userEmail, userCredits);
        console.log("create credit!");
      }

      break;

    default:
      console.log(`📦 Événement non géré: ${event.type}`);
  }

  return new NextResponse("Webhook reçu", { status: 200 });
}
const addCustomerSub_Id = async (userId, userCredits) => {
  try {
    await setDoc(doc(db, "users", userId), {
      ispro: "pro",
      credits: userCredits,
    });
    console.log("inserted to userPlan!.");
  } catch (e) {
    console.error("Error:", e);
  }
};
const updateDocument = async (userId, userCredits) => {
  try {
    await updateDoc(doc(db, "users", userId), {
      credits: userCredits,
    });
    console.log("inserted to userPlan!.");
  } catch (e) {
    console.error("Error:", e);
  }
};

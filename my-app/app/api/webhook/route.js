import { db } from "@/app/auth/firebase/config";
import { doc, setDoc, updateDoc } from "firebase/firestore";
import { headers } from "next/headers";
import { NextResponse } from "next/server";
import Stripe from "stripe";
import { resend } from "@/app/lib/resend";
import { emailPremiumConfirmation } from "@/app/constKey/constKey";

// Clé secrète Stripe (à garder privée)
const stripe = new Stripe(process.env.PRIVATE_STRIPE_SECRET_KEY);
export const config = {
  api: {
    bodyParser: false,
  },
};
// Webhook signing secret (très important pour sécuriser le webhook)
const endpointSecret = process.env.WEBHOOK_SECRET;
export async function POST(req) {
  const rawBody = await req.text();
  const headerlist = await headers();
  const sig = headerlist.get("stripe-signature");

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

      if (isUpdate == "true") {
        console.log("updated credit!");
        await updateDocument(userEmail, userCredits);
      } else {
        sendEmail(
          userEmail,
          emailPremiumConfirmation,
          "circuitskill premium access confirmation.",
        );
        await addCustomerSub_Id(userEmail, userCredits);
        console.log("create credit!");
      }
      //sendconfirmationEmail(userEmail);
      break;

    default:
      console.log(`📦 Événement non géré: ${event.type}`);
  }

  return new NextResponse("Webhook reçu", { status: 200 });
}
const addCustomerSub_Id = async (userId, userCredits) => {
  try {
    await setDoc(doc(db, "users", userId), {
      ispro: true,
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
      ispro: true,
      credits: userCredits,
    });
    console.log("inserted to userPlan!.");
  } catch (e) {
    console.error("Error:", e);
  }
};
const sendEmail = async (to, html, subject) => {
  const { data, error } = await resend.emails.send({
    from: "CircuitSkill <noreply@hello.circuitskill.com>",
    to: [to],
    replyTo: "hello@circuitskill.com",
    subject: subject,
    html: html,
  });

  if (error) {
    console.error("Resend error:", error);
  }
};

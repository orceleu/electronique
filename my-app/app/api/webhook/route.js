import { db } from "@/app/auth/firebase/config";
import { doc, setDoc, updateDoc } from "firebase/firestore";
import { headers } from "next/headers";
import { NextResponse } from "next/server";
import Stripe from "stripe";
import nodemailer from "nodemailer";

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

async function sendconfirmationEmail(to) {
  const html = `<body>
  <div class="email-container">
    <div class="header">
      <h1>Congratulations! Your Premium Access is Activated 🎉</h1>
    </div>
    <div class="body-content">
      <h2>Hello 👋</h2>
      <p>Thank you for upgrading to CircuitSkill Premium! You now have full access to all the features that will accelerate your learning journey in electronics:</p>
      <ul>
        <li>📚 Access to all electronic schematics, detailed and explained.</li>
        <li>🧮 Advanced calculators for complex electronics projects.</li>
        <li>🤖 AI Tutor to answer your questions and guide you step by step.</li>
        <li>💡 Premium eBooks and tutorials to help you learn faster.</li>
      </ul>
      <p>Start exploring your premium features now by clicking the button below:</p>
      <a href="https://www.circuitskills.app/auth/user" class="cta-button">Access Premium Features</a>
    </div>
    <div class="footer">
      &copy; 2025 CircuitSkills. All rights reserved.<br>
      If you have any questions, contact us at <a href="mailto:orceleu@gmail.com">support@circuitskill.com</a>
    </div>
  </div>
</body>
`;
  const subject = "Circuitskills";

  var transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "orceleu@gmail.com",
      pass: "aiji vfec lpwx chvo",
    },
    tls: {
      rejectUnauthorized: false,
    },
  });

  await transporter.sendMail({
    from: `Circuitskills Team <orceleu@gmail.com>`, // L'adresse 'from' doit être une adresse vérifiée de votre domaine
    to,
    subject,
    html,
    headers: {
      "X-Entity-Ref-ID": "newmail",
    },
  });
}
/*

<body>
  <div class="email-container">
    <div class="header">
      <h1>Congratulations! Your Premium Access is Activated 🎉</h1>
    </div>
    <div class="body-content">
      <h2>Hello [Name] 👋</h2>
      <p>Thank you for upgrading to CircuitSkill Premium! You now have full access to all the features that will accelerate your learning journey in electronics:</p>
      <ul>
        <li>📚 Access to all electronic schematics, detailed and explained.</li>
        <li>🧮 Advanced calculators for complex electronics projects.</li>
        <li>🤖 AI Tutor to answer your questions and guide you step by step.</li>
        <li>💡 Premium eBooks and tutorials to help you learn faster.</li>
      </ul>
      <p>Start exploring your premium features now by clicking the button below:</p>
      <a href="[PremiumDashboardLink]" class="cta-button">Access Premium Features</a>
    </div>
    <div class="footer">
      &copy; 2025 CircuitSkill. All rights reserved.<br>
      If you have any questions, contact us at <a href="mailto:support@circuitskill.com">support@circuitskill.com</a>
    </div>
  </div>
</body>

*/

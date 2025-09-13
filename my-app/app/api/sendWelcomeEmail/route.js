//import { stripe } from "@/app/lib/stripe";
import { NextResponse } from "next/server";
import { MailerSend, EmailParams, Sender, Recipient } from "mailersend";
import nodemailer from "nodemailer";
const mailerSend = new MailerSend({
  apiKey:
    "mlsn.01f56eeacc77107060188a649c4c55edd1508c9d47291d786f9d415bcca9130d",
});
//mlsn.5e5e985e584449fcaf6e3f355d31d40ffbf83d40151a7a68fff6853e2a18dc26

export async function POST(req) {
  // Create or update subscription
  const { to, subject, html } = await req.json();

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

  /*console.log(subject);
  const sentFrom = new Sender("noreply@circuitskills.app", "Circuitskills");
  const recipients = [new Recipient("orceleu@gmail.com", "Your Client")];

  const emailParams = new EmailParams()
    .setFrom(sentFrom)
    .setTo(recipients)
    .setSubject("This is a Subject")
    .setHtml("<strong>This is the HTML content</strong>")
    .setText("This is the text content");
  mailerSend.email.send(emailParams);*/
  return NextResponse.json({ data: `email sent!` });
}

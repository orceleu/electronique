//import { stripe } from "@/app/lib/stripe";
import { NextResponse } from "next/server";
import { MailerSend, EmailParams, Sender, Recipient } from "mailersend";
const mailerSend = new MailerSend({
  apiKey:
    "mlsn.4e6ecbf07d612e50bc1b77a357669c1045f00b7cb9639d086e56ab079abbaa31",
});
//mlsn.5e5e985e584449fcaf6e3f355d31d40ffbf83d40151a7a68fff6853e2a18dc26
export async function POST(req) {
  // Create or update subscription
  const { subject } = await req.json();

  console.log(subject);
  const sentFrom = new Sender(
    "you@test-q3enl6kn7e042vwr.mlsender.net",
    "Your name"
  );
  const recipients = [new Recipient("orceleu@gmail.com", "Your Client")];

  const emailParams = new EmailParams()
    .setFrom(sentFrom)
    .setTo(recipients)
    .setSubject("This is a Subject")
    .setHtml("<strong>This is the HTML content</strong>")
    .setText("This is the text content");
  mailerSend.email.send(emailParams);
  return NextResponse.json({ data: `email sent!` });
}

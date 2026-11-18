import axios from "axios";

const sendEmail = async (to: string, html: string, subject: string) => {
  try {
    const response = await axios.post("/api/send-email", {
      to: to,
      subject: subject,
      html: html,
    });

    console.log("Succès:", response.data.message);
  } catch (err) {
    console.error("Erreur:", err);
  }
};

export { sendEmail };

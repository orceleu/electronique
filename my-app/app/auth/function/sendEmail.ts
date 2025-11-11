import axios from "axios";

const sendEmail = async (to: string, html: string) => {
  try {
    const response = await axios.post("/api/sendWelcomeEmail", {
      to: to,
      subject: "CircuitSkill",
      html: html,
    });

    console.log("Succès:", response.data);
  } catch (err) {
    console.error("Erreur:", err);
  }
};

export { sendEmail };

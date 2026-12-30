"use client";
import { useAuth } from "@/app/auth/context/AuthContext";
import { useToast } from "@/components/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Download, LoaderIcon, SendIcon, UserIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { Message, useChat } from "@ai-sdk/react";
import FormattedText from "@/app/clientComponent/formattedText";
import { IoClose, IoReload } from "react-icons/io5";
import logo from "@/public/logo/circuit_skills_logo.jpg";

import {
  formula,
  grid_container,
  h_1,
  h_2,
  h_3,
  paragraph,
  text_container,
  textUpgrade,
} from "@/app/constKey/constKey";
import rc_low_pass_filter from "@/public/schematics/rc_low_pass_filter.png";
import rl_low_pass_filter from "@/public/schematics/rl-low-pass-filter.png";

import React from "react";
import Image from "next/image";
import { returnSubFormula, WhatYouWillLearn } from "../returnfunction";
import AiTutor from "../aiTutor";

export default function Containt() {
  const schematicUrl = "url";
  const { toast } = useToast();
  const [responsePro, setResponsePro] = useState(true);
  const [credits, setCredits] = useState(0);
  const { isPro } = useAuth();
  const [desc, setDesc] = useState("");
  /*
Tu pourrais passer des heures sur des forums ou des vidéos…
Ou tu peux demander directement à l’IA experte de CircuitSkill, entraînée sur les circuits et explications du site.


*/
  const {
    messages,
    setMessages,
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
      /*  updateChatAiUsedQuery();
      createOrUpdateChatDocument(
        userEmail.current,
        formatMessages(messages),
        docKey.current
      );*/
    },
  });
  const learningList = [
    { id: "1", text: "What is a Passive Low Pass Filter?" },
    { id: "2", text: "RC Low Pass Filter" },
    { id: "3", text: "RL Low Pass Filter" },
    { id: "4", text: "Frequency Response & Bode Plot" },
    { id: "5", text: "Applications of Low Pass Filters" },
    { id: "6", text: "How to Design a Low Pass Filter" },
    { id: "7", text: "Advantages of Passive Low Pass Filters" },
    { id: "8", text: "Limitations" },
  ];
  return (
    <div className={grid_container}>
      <div className={text_container}>
        <h1 className={h_1}>
          Passive Low Pass Filter (RC & RL) — Cutoff Frequency, Formulas, and
          Complete Guide
        </h1>
        <p className={paragraph}>
          A passive low pass filter is one of the simplest and most important
          circuits in analog electronics. It allows low-frequency signals to
          pass while attenuating higher frequencies, making it essential for
          audio processing, signal conditioning, noise filtering, sensors, and
          smooth DC outputs. In this guide, you’ll learn exactly how RC and RL
          low pass filters work, how to calculate the cutoff frequency, their
          frequency response, phase shift, and how to design them correctly for
          electronics projects.
        </p>

        <WhatYouWillLearn items={learningList} />
        <h2 className={h_2} id="1">
          1. What is a Passive Low Pass Filter?
        </h2>
        <p className={paragraph}>
          A passive low pass filter is built only with passive components
          (resistor, capacitor, or inductor). Its role is to reduce the
          amplitude of frequencies above a specific threshold known as the
          cutoff frequency. These filters exist in two common forms:
        </p>

        <h3 className={h_3}>RC Low Pass Filter (Resistor–Capacitor)</h3>
        <Image src={rc_low_pass_filter} alt="RC low pass filter schematics" />
        <h3 className={h_3}>RL Low Pass Filter (Resistor–Inductor)</h3>
        <Image src={rl_low_pass_filter} alt="RL low pass filter schematics" />
        <h2 className={h_2} id="2">
          2. RC Low Pass Filter
        </h2>
        <p>
          {" "}
          This is the most common type. The input signal passes through a
          resistor, and a capacitor is connected to ground. At low frequencies,
          the capacitor behaves like an open circuit, allowing the signal to
          pass. At high frequencies, it becomes a short circuit, diverting the
          signal to ground and attenuating it.
        </p>
        <h3 className={h_3}>Cutoff Frequency Formula (RC):</h3>
        <h3 className={h_3}>
          {" "}
          The cutoff frequency is where the output drops to 70.7% of the input
          (–3 dB point).
        </h3>
        <p className={formula}>{returnSubFormula("F", "c")} = 1 / (2πRC)</p>
        <h3 className={h_3}>Voltage Gain Formula (RC):</h3>
        <p className={formula}>|H(f)| = 1 / √(1 + (2πfRC)²)</p>
        <h3 className={h_3}>Phase Shift Formula (RC):</h3>
        <p className={formula}>φ(f) = -arctan(2πfRC)</p>
        <h2 className={h_2} id="3">
          3. RL Low Pass Filter
        </h2>
        <p className={paragraph}>
          In an RL low pass filter, the input passes through an inductor, and
          the resistor is connected to ground. Inductors resist high-frequency
          changes, which naturally produces attenuation at higher frequencies.
        </p>
        <h3 className={h_3}>Cutoff Frequency Formula (RL):</h3>
        <p className={formula}>{returnSubFormula("F", "c")} = R / (2πL)</p>
        <h3 className={h_3}>Voltage Gain Formula (RL):</h3>
        <p className={formula}>|H(f)| = R / √(R² + (2πfL)²)</p>
        <h3 className={h_3}>Phase Shift Formula (RL):</h3>

        <p className={formula}>φ(f) = -arctan(2πfL / R)</p>

        <h2 className={h_2} id="4">
          4. Frequency Response & Bode Plot
        </h2>

        <h3>Both RC and RL low pass filters share the same behavior:</h3>
        <ul>
          <li>0 dB gain in the passband (low frequencies)</li>
          <li>–20 dB/decade attenuation after the cutoff frequency</li>
          <li>Phase shifts from 0° to –90° depending on frequency</li>
        </ul>

        <h2 className={h_2} id="5">
          5. Applications of Low Pass Filters
        </h2>
        <ul>
          <li>Audio smoothing and tone control</li>
          <li>Noise reduction in sensor signals</li>
          <li>Anti-aliasing filters for ADCs</li>
          <li>Power supply ripple reduction</li>
          <li>Signal conditioning in embedded systems</li>
        </ul>

        <h2 className={h_2} id="6">
          6. How to Design a Low Pass Filter
        </h2>
        <h3>
          {" "}
          The key is choosing the right cutoff frequency for your application.
        </h3>
        <h3 className={h_3}>Step-by-step design:</h3>
        <ol>
          <li>Choose your desired cutoff frequency (f_c).</li>
          <li>Select two component values that satisfy the formula.</li>
          <li>Verify the output amplitude at your operating frequencies.</li>
          <li>Simulate or test the circuit with a function generator.</li>
        </ol>

        <h3 className={h_3}>Example for RC Filter:</h3>
        <p className={paragraph}>
          {" "}
          If you want <code>fc = 1 kHz</code> and choose <code>R = 1 kΩ</code>:
        </p>

        <p className={formula}>C = 1 / (2π × 1,000 × 1,000) ≈ 159 nF</p>

        <h2 className={h_2} id="7">
          7. Advantages of Passive Low Pass Filters
        </h2>
        <ul>
          <li>Simple and low cost</li>
          <li>No power supply required</li>
          <li>Reliable and easy to build</li>
        </ul>
        <br />
        <h2 className={h_2} id="8">
          8. Limitations
        </h2>
        <ul>
          <li>Cannot provide gain</li>
          <li>Sensitive to load impedance</li>
          <li>Limited performance at very low or very high frequencies</li>
        </ul>
        <p className={paragraph}>
          Understanding low pass filters is fundamental to electronics design.
          Whether you're smoothing signals, cleaning noise, or preparing signals
          for conversion, mastering RC and RL low pass filters gives you
          essential control over frequency behavior in your circuits.
        </p>
      </div>
      <AiTutor />
    </div>
  );
}

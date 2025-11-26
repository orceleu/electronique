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
import { returnSubFormula } from "../returnfunction";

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
        <h2 className={h_2}>1. What is a Passive Low Pass Filter?</h2>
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
        <h2 className={h_2}>2. RC Low Pass Filter</h2>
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
        <h2 className={h_2}>3. RL Low Pass Filter</h2>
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

        <h2 className={h_2}>4. Frequency Response & Bode Plot</h2>

        <h3>Both RC and RL low pass filters share the same behavior:</h3>
        <ul>
          <li>0 dB gain in the passband (low frequencies)</li>
          <li>–20 dB/decade attenuation after the cutoff frequency</li>
          <li>Phase shifts from 0° to –90° depending on frequency</li>
        </ul>

        <h2 className={h_2}>5. Applications of Low Pass Filters</h2>
        <ul>
          <li>Audio smoothing and tone control</li>
          <li>Noise reduction in sensor signals</li>
          <li>Anti-aliasing filters for ADCs</li>
          <li>Power supply ripple reduction</li>
          <li>Signal conditioning in embedded systems</li>
        </ul>

        <h2 className={h_2}>6. How to Design a Low Pass Filter</h2>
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

        <h3 className={h_3}>7. Advantages of Passive Low Pass Filters</h3>
        <ul>
          <li>Simple and low cost</li>
          <li>No power supply required</li>
          <li>Reliable and easy to build</li>
        </ul>
        <br />
        <h2 className={h_2}>8. Limitations</h2>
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
      <div className="flex justify-center  p-3 max-h-[800px]  md:p-[50px]">
        <div className="grid ">
          <div className="flex justify-between">
            <p className="font-bold text-gray-700 text-xl">
              Any Questions?{" "}
              <span className="text-sm text-gray-500">(-10/req)</span>
            </p>

            <p className=" text-gray-300 font-bold">
              AIcredits:<span className="text-slate-400">{credits}</span>
            </p>
          </div>
          <div className="flex space-x-4 my-5 md:my-10">
            <button
              className={`px-4 py-2 border rounded ${
                responsePro ? "bg-emerald-600 text-white" : "bg-gray-200"
              }`}
              onClick={() => setResponsePro(true)}
            >
              professionnal
            </button>
            <button
              className={`px-4 py-2 border rounded ${
                !responsePro ? "bg-emerald-600 text-white" : "bg-gray-200"
              }`}
              onClick={() => setResponsePro(false)}
            >
              beginner
            </button>
          </div>
          <div className="grid h-[500px] w-full border rounded-sm p-5 bg-white">
            <ScrollArea className="h-[400px] w-full rounded-sm ">
              <div>
                <p className="text-gray-600 font-thin text-center underline">
                  Start a conversation with AI tutor.
                </p>
                <p className="text-gray-500 font-thin text-center">
                  Be as direct and precise as possible.
                </p>
                <p className="text-sm text-gray-500 font-thin text-center">
                  (Ex: What is the role of component X in the circuit?, How does
                  it work?)
                </p>
                <div className="grid gap-2 my-5">
                  <Image
                    src={logo}
                    alt="ai logo"
                    className="size-[30px]  rounded-full"
                  />
                  <p className="text-sm">Hi! How can i assist you?</p>
                </div>
                {messages.map((m) => (
                  <div key={m.id} className="whitespace-pre-wrap">
                    {m.role == "user" ? (
                      <div className="flex justify-end">
                        <div className="grid gap-1 mr-5">
                          <div className="flex justify-end">
                            <UserIcon className="size-[30px] text-gray-500" />
                          </div>
                          <div className="flex items-center p-3  bg-gray-200 rounded-[30px] ">
                            {m.content}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="grid gap-1">
                        <Image
                          src={logo}
                          alt="ai logo"
                          className="size-[30px] text-emerald-500 rounded-full"
                        />
                        <div className="flex items-center p-3  ">
                          <FormattedText text={m.content} />
                        </div>
                      </div>
                    )}
                  </div>
                ))}
                {isLoading && (
                  <div className="grid gap-1 mt-5">
                    <div className="flex justify-center">
                      <LoaderIcon className="animate-spin" />
                    </div>
                    <Button
                      variant="ghost"
                      type="button"
                      onClick={() => stop()}
                    >
                      <IoClose className="text-red-500" />
                    </Button>
                  </div>
                )}
                {error && (
                  <>
                    <p className="text-red-500 text-center">
                      An error occurred.
                    </p>
                    <Button
                      variant="ghost"
                      type="button"
                      onClick={() => reload()}
                    >
                      <IoReload />
                    </Button>
                  </>
                )}
              </div>
            </ScrollArea>

            <form
              onSubmit={(event) => {
                event.preventDefault();
                if (isPro) {
                  if (credits >= 10) {
                    handleSubmit(event, {
                      body: {
                        customKey: schematicUrl,
                        responsePro: responsePro,
                        helpData: desc,
                      },
                    });
                  } else {
                    toast({
                      variant: "default",
                      title: `increase your credit to continue using this feature.`,
                    });
                  }
                } else {
                  toast({
                    variant: "default",
                    title: `${textUpgrade}`,
                  });
                }
              }}
            >
              <div className="sticky bottom-0 bg-gray-200  w-full rounded-lg p-2">
                <div className=" flex items-center gap-2 ">
                  <Input
                    value={input}
                    placeholder="ask AI something..."
                    onChange={handleInputChange}
                    disabled={isLoading}
                  />
                  <Button disabled={isLoading} variant="ghost" type="submit">
                    <SendIcon className="text-emerald-600" />
                  </Button>
                </div>
              </div>
            </form>
          </div>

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
    </div>
  );
}

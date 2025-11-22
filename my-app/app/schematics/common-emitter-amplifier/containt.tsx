"use client";
import { useAuth } from "@/app/auth/context/AuthContext";
import {
  grid_container,
  h_1,
  h_2,
  h_3,
  paragraph,
  paragraph_bar,
  text_container,
  textUpgrade,
} from "@/app/constKey/constKey";
import { useToast } from "@/components/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Download, LoaderIcon, SendIcon, UserIcon } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useRef, useState } from "react";
import { Message, useChat } from "@ai-sdk/react";
import FormattedText from "@/app/clientComponent/formattedText";
import { IoClose, IoReload } from "react-icons/io5";
import logo from "@/public/logo/circuit_skills_logo.jpg";
import { returnSubFormula } from "../formulas";
import common_emitter_amp from "@/public/schematics/common-emitter-amp.jpg";

export default function Containt() {
  const [text, setText] = useState("");
  const docKey = useRef("");
  const schematicUrl = "url";
  const { toast } = useToast();
  const [responsePro, setResponsePro] = useState(true);
  const [credits, setCredits] = useState(0);
  const route = useRouter();
  const userEmail = useRef<string | null>("");
  const { isPro } = useAuth();
  const [desc, setDesc] = useState("");
  const [schematicsDataPro, setSchematicsDataPro] = useState<Document[]>([]);
  const storedDesc = useRef("");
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
          Understanding the Common Emitter Amplifier: The Complete Guide
        </h1>
        <p className={paragraph}>
          Analog electronics relies on fundamental configurations, and the{" "}
          <strong>Common Emitter Amplifier</strong> is undoubtedly the most
          essential one to master. Whether you are a student or a hobbyist,
          understanding this circuit is the key to designing high-performance
          audio systems and signal processing circuits.
        </p>
        <h2 className={h_2}>What is a Common Emitter Amplifier?</h2>
        <Image
          src={common_emitter_amp}
          className="my-5"
          alt="common emitter amplifier"
        />
        <p className={paragraph}>
          The most common amplifier configuration for an{" "}
          <strong>NPN transistor</strong> is the Common Emitter amplifier
          circuit. Why this name? Simply because the emitter of the transistor
          is the common point (usually connected to ground or a reference) for
          both the input signal and the output signal.
        </p>
        <p className={paragraph}>
          This configuration is famous for offering high{" "}
          <strong>voltage gain</strong> and <strong>current gain</strong>,
          making it a preferred choice for{" "}
          <strong>small signal amplification.</strong>{" "}
        </p>
        <h2 className={h_2}>The Transistor Amplifier and Biasing</h2>
        <p className={paragraph}>
          Transistor amplifiers amplify an alternating (AC) input signal that
          oscillates between a maximum positive value and an opposite negative
          value. It is therefore necessary to "pre-set" the configuration of a
          common emitter amplifier circuit so that a{" "}
          <strong>Bipolar Junction Transistor (BJT) </strong>can operate between
          these two maximum values. This pre-setting is achieved through a
          process called <strong>biasing</strong>.
        </p>
        <p className={paragraph}>
          Biasing is very important in amplifier design because it establishes
          the correct operating conditions for the transistor amplifier, making
          it ready to receive signals and thereby reducing any distortion of the
          output signal.
        </p>
        <h3 className={h_3}>The Role of the Load Line</h3>
        <p className={paragraph}>
          Furthermore, the use of a <strong>static load line </strong>(or DC
          load line) plotted on the output characteristics curves of an
          amplifier allows us to visualize all possible operating points of the
          transistor, from the fully "ON" state (saturation) to the fully "OFF"
          state (cutoff).
        </p>
        <p className={paragraph}>
          This allows us to determine the{" "}
          <strong>quiescent operating point</strong>, called the{" "}
          <strong>Q-point.</strong>. Ideally, this point should be located in
          the middle of the load line to allow for maximum signal excursion
          without clipping.
        </p>
        <p className={paragraph}>
          The goal of any small signal amplifier is to amplify the entire input
          signal with the minimum possible distortion on the output signal; in
          other words, the output signal must be an exact reproduction of the
          input signal, but larger (amplified).
        </p>
        <h2 className={h_2}>Circuit Analysis: Components and Formulas</h2>
        <p className={paragraph}>
          To stabilize the circuit and ensure proper operation, we typically use{" "}
          <strong>voltage divider biasing</strong> . Here are the key elements:
        </p>
        <h3 className={h_3}>
          1. The Voltage Divider ({returnSubFormula("R", "1")} and{" "}
          {returnSubFormula("R", "2")} )
        </h3>
        <p className={paragraph}>
          These two resistors set the voltage at the base of the transistor (
          {returnSubFormula("V", "B")} ). They ensure that the transistor
          remains conductive (turned on).
        </p>
        <p className="text-xl p-3 bg-white rounded-md">
          {returnSubFormula("V", "B")} =<span className="italic ml-1">V</span>
          <sub className="text-sm">CC</sub>
          <span className="mx-1">×</span>(<span className="italic">R</span>
          <sub className="text-sm">2</sub> / (<span className="italic">R</span>
          <sub className="text-sm">1</sub> + <span className="italic">R</span>
          <sub className="text-sm">2</sub>))
        </p>
        <h3 className={h_3}>
          2. The Emitter ({returnSubFormula("R", "E")} ) (R4) and Collector (
          {returnSubFormula("R", "C")} ) (R3) Resistors
        </h3>
        <p className={paragraph}>
          The resistance <span className="italic">R</span>
          <sub className="text-xs align-baseline">C</sub> controls the gain and
          the output voltage. The resistance <span className="italic">R</span>
          <sub className="text-xs align-baseline">E</sub> is crucial for the
          thermal stability of the circuit, preventing the Q-point from drifting
          if the transistor heats up.
        </p>
        <p className={paragraph}>
          To calculate the emitter current (<span className="italic">I</span>
          <sub className="text-xs align-baseline">E</sub>), we use the voltage
          at the emitter (<span className="italic">V</span>
          <sub className="text-xs align-baseline">E</sub> ={" "}
          <span className="italic">V</span>
          <sub className="text-xs align-baseline">B</sub> -{" "}
          <span className="italic">0.7</span>
          <sub className="text-xs align-baseline">V</sub> for a silicon
          transistor):
        </p>
        <p className="text-xl p-3 bg-white rounded-md">
          <span className="italic">I</span>
          <sub className="text-xs align-baseline">E</sub> ={" "}
          <span className="italic">V</span>
          <sub className="text-xs align-baseline">E</sub>/
          <span className="italic">R</span>
          <sub className="text-xs align-baseline">E</sub>
        </p>
        <h3 className={h_3}>3. Coupling and Bypass Capacitors</h3>
        <p className={paragraph_bar}>
          {returnSubFormula("C", "in")} (C2) and {returnSubFormula("C", "out")}{" "}
          (connected to Vout) (Coupling Capacitors): These capacitors block
          direct current (DC) but allow the alternating signal (AC) to pass.
          They isolate the amplifier from previous and subsequent stages.
        </p>
        <p className={paragraph_bar}>
          {returnSubFormula("C", "E")} (Bypass Capacitor): Placed in parallel
          with {returnSubFormula("R", "E")}, it allows the AC signal to bypass
          the emitter resistor. This significantly increases the{" "}
          <strong>voltage gain</strong>
          for AC signals while maintaining the DC stability provided by{" "}
          {returnSubFormula("R", "E")}.
        </p>
        <h2 className={h_2}>Gain and Phase Inversion</h2>
        <p className={paragraph}>
          A unique characteristic of the Common Emitter amplifier is{" "}
          <strong> phase inversion</strong>. When the input voltage increases,
          the output voltage decreases, and vice versa. There is a{" "}
          <strong>180-degree</strong> (180
          <span className="align-super text-sm">°</span> or{" "}
          <span className="italic">π</span> radians) phase shift between the
          input and the output.
        </p>
        <h2 className={h_2}>
          Voltage Gain Formula ({returnSubFormula("A", "V")})
        </h2>
        <h3 className={h_3}>
          Voltage gain is the ratio between the output voltage (
          {returnSubFormula("V", "out")}) and the input voltage (
          {returnSubFormula("V", "in")}).
        </h3>
        <p>
          If the bypass capacitor {returnSubFormula("C", "E")} is present, the
          gain is approximately the ratio between the collector resistance and
          the internal emitter resistance ({returnSubFormula("r'", "e")}):
        </p>{" "}
        <p className="text-xl p-3 bg-white rounded-md">
          {returnSubFormula("A", "V")}= - ({returnSubFormula("R", "C")}/
          {returnSubFormula("r'", "e")})
        </p>
        <p className="italic my-3">
          (The minus sign indicates the phase inversion).
        </p>
        <div className="space-y-8 p-4 bg-white rounded-lg shadow">
          <h2 className="text-2xl font-semibold">Practical Exercises</h2>

          <p className="text-gray-700">
            To validate your knowledge of the Common Emitter amplifier, try
            solving these two exercises.
          </p>

          {/* Exercise 1 */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold">Exercise 1: DC Analysis</h3>

            <p className="text-gray-700 font-medium">Data:</p>
            <ul className="list-disc list-inside text-gray-700 space-y-1">
              <li>
                V<sub>CC</sub> = 12V
              </li>
              <li>
                R<sub>1</sub> = 10 kΩ, R<sub>2</sub> = 2.2 kΩ
              </li>
              <li>
                R<sub>E</sub> = 1 kΩ
              </li>
              <li>
                V<sub>BE</sub> = 0.7V (Silicon Transistor)
              </li>
            </ul>

            <p className="font-medium text-lg">Question:</p>
            <p className="text-gray-700">
              Calculate the base voltage (V<sub>B</sub>) and the emitter current
              (I<sub>E</sub>).
            </p>

            <h4 className="text-lg font-semibold mt-4">Answer:</h4>

            {/* VB */}
            <div>
              <p className="font-medium text-lg mb-1">
                Calculate V<sub>B</sub> (Voltage Divider):
              </p>
              <p className="text-gray-700">
                V<sub>B</sub> = 12V × (2.2kΩ / (10kΩ + 2.2kΩ)) = 12V × 0.18 ={" "}
                <span className="font-semibold">2.16V</span>
              </p>
            </div>

            {/* VE */}
            <div>
              <p className="font-medium text-lg mb-1">
                Calculate V<sub>E</sub>:
              </p>
              <p className="text-gray-700">
                V<sub>E</sub> = V<sub>B</sub> − 0.7V = 2.16V − 0.7V ={" "}
                <span className="font-semibold">1.46V</span>
              </p>
            </div>

            {/* IE */}
            <div>
              <p className="font-medium text-lg mb-1">
                Calculate I<sub>E</sub>:
              </p>
              <p className="text-gray-700">
                I<sub>E</sub> = V<sub>E</sub> / R<sub>E</sub> = 1.46V / 1000Ω ={" "}
                <span className="font-semibold">1.46 mA</span>
              </p>
            </div>
          </div>

          {/* Exercise 2 */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold">
              Exercise 2: AC Gain Calculation
            </h3>

            <p className="text-gray-700 font-medium">Data:</p>
            <ul className="list-disc list-inside text-gray-700 space-y-1">
              <li>
                Using the values from the previous exercise, I<sub>E</sub> ≈
                1.46 mA.
              </li>
              <li>
                Collector resistance R<sub>C</sub> = 3.3 kΩ.
              </li>
              <li>
                Internal dynamic emitter resistance estimated by r′<sub>e</sub>{" "}
                = 25mV / I<sub>E</sub>.
              </li>
            </ul>

            <p className="font-medium text-lg">Question:</p>
            <p className="text-gray-700">
              Calculate the voltage gain (A<sub>v</sub>) of the circuit (with
              the bypass capacitor present).
            </p>

            <h4 className="text-lg font-semibold mt-4">Answer:</h4>

            {/* re prime */}
            <div>
              <p className="font-medium text-lg mb-1">
                Calculate r′<sub>e</sub>:
              </p>
              <p className="text-gray-700">
                r′<sub>e</sub> = 25mV / 1.46mA ≈{" "}
                <span className="font-semibold">17.1 Ω</span>
              </p>
            </div>

            {/* Gain */}
            <div>
              <p className="font-medium text-lg mb-1">
                Calculate Gain A<sub>v</sub>:
              </p>
              <p className="text-gray-700">
                A<sub>v</sub> = −R<sub>C</sub> / r′<sub>e</sub> = −3300Ω / 17.1Ω
                ≈ <span className="font-semibold">−192.9</span>
              </p>
            </div>

            <p className="text-gray-700">
              The circuit therefore amplifies the input signal approximately{" "}
              <span className="font-semibold">193 times</span>, with a phase
              inversion.
            </p>
          </div>
        </div>
        <h2 className={h_2}>Summary</h2>
        <p className={paragraph}>
          The <strong>Common Emitter Amplifier </strong>is a pillar of analog
          electronics. Here is what you need to remember for your projects:
        </p>
        <ul className="list-disc list-inside text-gray-700 space-y-1">
          <li>
            <strong>Configuration:</strong> The emitter is common to both input
            and output.
          </li>
          <li>
            <strong>Biasing:</strong> Essential for fixing the Q-Point and
            avoiding distortion (clipping).
          </li>
          <li>
            <strong> Gain:</strong> It offers high voltage and current gain.
          </li>
          <li>
            <strong>Phase Shift:</strong> The output signal is inverted by 180°
            relative to the input.
          </li>
          <li>
            <strong>Key Components:</strong> The voltage divider for biasing and
            the emitter bypass capacitor to maximize gain.
          </li>
        </ul>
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

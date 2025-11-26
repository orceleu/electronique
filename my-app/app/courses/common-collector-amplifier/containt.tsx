"use client";
import { useAuth } from "@/app/auth/context/AuthContext";
import {
  formula,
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
import common_collector_amp from "@/public/schematics/common_collector_amplifier.jpg";
import { returnSubFormula, WhatYouWillLearn } from "../returnfunction";
import AiTutor from "../aiTutor";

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
  const learningList = [
    { id: "1", text: "What is a Common Collector Amplifier?" },
    { id: "2", text: "The Emitter Follower and Biasing" },
    { id: "3", text: "Circuit Analysis: Components and Formulas" },
    { id: "4", text: "Voltage Gain and Impedance" },
    { id: "5", text: "Voltage Gain Formula" },
    { id: "6", text: "Practical Exercises" },
  ];
  return (
    <div className={grid_container}>
      <div className={text_container}>
        <h1 className={h_1}>
          Understanding the Common Collector Amplifier: The Complete Guide
        </h1>
        <p className={paragraph}>
          Among the three major BJT amplifier configurations, the{" "}
          <strong>Common Collector Amplifier</strong>, also known as the{" "}
          <strong>Emitter Follower</strong>, is widely used thanks to its high
          input impedance, low output impedance, and excellent buffering
          capability. Whether you are designing audio stages, sensors, or
          interface circuits, mastering this configuration is essential.
        </p>
        <WhatYouWillLearn items={learningList} />

        {/* SECTION 1 */}
        <h2 className={h_2} id="1">
          What is a Common Collector Amplifier?
        </h2>
        <Image
          src={common_collector_amp}
          className="my-5"
          alt="common collector amplifier"
        />
        <p className={paragraph}>
          The <strong>Common Collector</strong> amplifier gets its name because
          the collector terminal is the point shared between the input and the
          output. The output is taken from the emitter, which “follows” the
          input voltage, hence the name <strong>Emitter Follower</strong>.
        </p>
        <p className={paragraph}>
          This configuration provides <strong>unity voltage gain</strong> (close
          to 1) but delivers <strong>high current gain</strong> and excellent
          impedance matching. It is ideal whenever a circuit requires driving a
          low-impedance load from a high-impedance source.
        </p>

        {/* SECTION 2 */}
        <h2 className={h_2} id="2">
          The Emitter Follower and Biasing
        </h2>
        <p className={paragraph}>
          Like any transistor amplifier, the emitter follower requires correct{" "}
          <strong>biasing</strong> to operate in its linear region. The goal is
          to set the transistor so that the output can reproduce the entire AC
          signal without distortion.
        </p>
        <p className={paragraph}>
          The biasing ensures the transistor stays in the{" "}
          <strong>active region</strong>, avoiding cutoff and saturation. This
          stability is crucial to prevent signal clipping and to guarantee a
          faithful reproduction of the input waveform.
        </p>

        <h3 className={h_3}>The Role of the Load Line</h3>
        <p className={paragraph}>
          The <strong>DC load line</strong> helps us visualize how the
          transistor behaves between its ON and OFF states. By selecting a
          proper <strong>Q-point</strong>, usually centered on the load line, we
          ensure maximum output swing without distortion.
        </p>
        <p className={paragraph}>
          Because the emitter follower amplifies current rather than voltage,
          the Q-point selection is essential for ensuring linearity and thermal
          stability.
        </p>

        {/* SECTION 3 */}
        <h2 className={h_2} id="3">
          Circuit Analysis: Components and Formulas
        </h2>
        <p className={paragraph}>
          A typical Common Collector amplifier uses{" "}
          <strong>voltage divider biasing</strong> to set the base voltage. Here
          are the essential elements:
        </p>

        <h3 className={h_3}>
          1. The Voltage Divider ({returnSubFormula("R", "1")} and{" "}
          {returnSubFormula("R", "2")})
        </h3>
        <p className={paragraph}>
          These resistors create the base voltage ({returnSubFormula("V", "B")}
          ). This ensures the transistor remains in active mode during the whole
          signal cycle.
        </p>
        <p className={formula}>
          {returnSubFormula("V", "B")} =<span className="italic ml-1">V</span>
          <sub className="text-sm">CC</sub>
          <span className="mx-1">×</span>(<span className="italic">R</span>
          <sub className="text-sm">2</sub> / (<span className="italic">R</span>
          <sub className="text-sm">1</sub> + <span className="italic">R</span>
          <sub className="text-sm">2</sub>))
        </p>

        <h3 className={h_3}>
          2. The Emitter Resistor ({returnSubFormula("R", "E")}) = R3
        </h3>
        <p className={paragraph}>
          The resistor <span className="italic">R</span>
          <sub className="text-xs align-baseline">E</sub> stabilizes the current
          and defines the output voltage. The emitter voltage is:
        </p>

        <p className={formula}>
          <span className="italic">V</span>
          <sub className="text-xs align-baseline">E</sub> ={" "}
          <span className="italic">V</span>
          <sub className="text-xs align-baseline">B</sub> − 0.7V
        </p>

        <p className={paragraph}>
          The emitter current is then calculated using Ohm’s law:
        </p>

        <p className={formula}>
          <span className="italic">I</span>
          <sub className="text-xs align-baseline">E</sub> ={" "}
          <span className="italic">V</span>
          <sub className="text-xs align-baseline">E</sub>/{" "}
          <span className="italic">R</span>
          <sub className="text-xs align-baseline">E</sub>
        </p>

        <h3 className={h_3}>3. Coupling and Bypass Capacitors</h3>
        <p className={paragraph_bar}>
          {returnSubFormula("C", "in")} (C1) and {returnSubFormula("C", "out")}{" "}
          (Coupling Capacitors): They allow AC signals to pass while blocking DC
          components, preventing shifts in bias from previous or next stages.
        </p>
        <p className={paragraph_bar}>
          {returnSubFormula("C", "E")} (Bypass Capacitor): Placed in parallel
          with {returnSubFormula("R", "E")}. It increases AC gain by reducing
          the AC emitter resistance, enhancing current amplification.
        </p>

        {/* SECTION 4 */}
        <h2 className={h_2} id="4">
          Voltage Gain and Impedance
        </h2>
        <p className={paragraph}>
          Unlike the Common Emitter amplifier, the{" "}
          <strong>Common Collector does not invert the signal</strong>. The
          output is almost in phase with the input.
        </p>
        <p className={paragraph}>
          While the voltage gain is slightly less than 1, the configuration
          provides:
        </p>
        <ul className="list-disc list-inside text-gray-700 space-y-1">
          <li>Very high input impedance</li>
          <li>Very low output impedance</li>
          <li>Excellent current amplification</li>
        </ul>

        {/* SECTION 5 */}
        <h2 className={h_2} id="5">
          Voltage Gain Formula ({returnSubFormula("A", "V")})
        </h2>

        <h3 className={h_3}>
          The voltage gain is the ratio between output voltage (
          {returnSubFormula("V", "out")}) and input voltage (
          {returnSubFormula("V", "in")}).
        </h3>

        <p>With the bypass capacitor present, the gain is approximately:</p>

        <p className="text-xl p-3 bg-white rounded-md">
          {returnSubFormula("A", "V")} ≈ {returnSubFormula("r'", "e")} / (
          {returnSubFormula("r'", "e")} + {returnSubFormula("R", "E")})
        </p>

        <p className="italic my-3">
          (Since R<sub>E</sub> dominates, the gain is slightly below 1.)
        </p>

        {/* PRACTICAL EXERCISES */}
        <div className="space-y-8 p-4 bg-white rounded-lg shadow">
          <h2 className="text-2xl font-semibold" id="6">
            Practical Exercises
          </h2>

          <p className="text-gray-700">
            Test your understanding with these exercises.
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
                R<sub>1</sub> = 47 kΩ, R<sub>2</sub> = 10 kΩ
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
                V<sub>B</sub> = 12V × (10kΩ / (47kΩ + 10kΩ)) = 12V × 0.175 =
                <span className="font-semibold ml-1">2.1V</span>
              </p>
            </div>

            {/* VE */}
            <div>
              <p className="font-medium text-lg mb-1">
                Calculate V<sub>E</sub>:
              </p>
              <p className="text-gray-700">
                V<sub>E</sub> = V<sub>B</sub> − 0.7V = 2.1V − 0.7V ={" "}
                <span className="font-semibold">1.4V</span>
              </p>
            </div>

            {/* IE */}
            <div>
              <p className="font-medium text-lg mb-1">
                Calculate I<sub>E</sub>:
              </p>
              <p className="text-gray-700">
                I<sub>E</sub> = V<sub>E</sub> / R<sub>E</sub> = 1.4V / 1000Ω ={" "}
                <span className="font-semibold">1.4 mA</span>
              </p>
            </div>
          </div>

          {/* Exercise 2 */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold">
              Exercise 2: Voltage Gain Calculation
            </h3>

            <p className="text-gray-700 font-medium">Data:</p>
            <ul className="list-disc list-inside text-gray-700 space-y-1">
              <li>
                Using the previous result: I<sub>E</sub> ≈ 1.4 mA.
              </li>
              <li>
                Internal dynamic emitter resistance r′<sub>e</sub> = 25mV / I
                <sub>E</sub>.
              </li>
              <li>
                R<sub>E</sub> = 1 kΩ.
              </li>
            </ul>

            <p className="font-medium text-lg">Question:</p>
            <p className="text-gray-700">
              Calculate the voltage gain A<sub>v</sub>.
            </p>

            <h4 className="text-lg font-semibold mt-4">Answer:</h4>

            {/* re prime */}
            <div>
              <p className="font-medium text-lg mb-1">
                Calculate r′<sub>e</sub>:
              </p>
              <p className="text-gray-700">
                r′<sub>e</sub> = 25mV / 1.4mA ≈{" "}
                <span className="font-semibold">17.8 Ω</span>
              </p>
            </div>

            {/* Gain */}
            <div>
              <p className="font-medium text-lg mb-1">
                Calculate Gain A<sub>v</sub>:
              </p>
              <p className="text-gray-700">
                A<sub>v</sub> ≈ r′<sub>e</sub> / (r′<sub>e</sub> + R<sub>E</sub>
                ) = 17.8Ω / (17.8Ω + 1000Ω) ≈{" "}
                <span className="font-semibold">0.017</span>
              </p>
            </div>

            <p className="text-gray-700">
              The amplifier provides a voltage gain slightly below 1 but a very
              high current gain, which is its key advantage.
            </p>
          </div>
        </div>

        <h2 className={h_2}>Summary</h2>
        <p className={paragraph}>
          The <strong>Common Collector Amplifier</strong> (Emitter Follower)
          plays a crucial role in analog design. Here is what you should
          remember:
        </p>
        <ul className="list-disc list-inside text-gray-700 space-y-1">
          <li>
            <strong>Configuration:</strong> The collector is common to input and
            output.
          </li>
          <li>
            <strong>Impedance:</strong> High input impedance, low output
            impedance.
          </li>
          <li>
            <strong>Gain:</strong> Voltage gain close to 1, strong current gain.
          </li>
          <li>
            <strong>Phase:</strong> Output signal is in phase with input.
          </li>
          <li>
            <strong>Applications:</strong> Buffering, impedance matching, and
            driving low-resistance loads.
          </li>
        </ul>
      </div>
      <AiTutor />
    </div>
  );
}

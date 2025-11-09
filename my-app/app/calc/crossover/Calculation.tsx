"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  ArrowLeftIcon,
  Book,
  CalculatorIcon,
  CircuitBoardIcon,
  Eye,
  EyeOff,
  LoaderIcon,
  MessageCircleCodeIcon,
} from "lucide-react";
import { appName } from "@/app/constKey/constKey";
import { useRouter } from "next/navigation";
import { useAuth } from "@/app/auth/context/AuthContext";
import SpeakerNbr1 from "./SpeakerNbr1";
import SpeakerNbr2 from "./SpeakerNbr2";
import SpeackerNbr3 from "./SpeackerNbr3";
import Image from "next/image";
import two_way_cross_over_formula from "@/public/proCalc/calculate_2_way_crossOver.png";
import two_way_cross_over_calculation from "@/public/proCalc/2way_cross_over_calculation.png";
import lpadFormula from "@/public/proCalc/L_pad_formula.png";
import zobelFormula from "@/public/proCalc/zobel_circuit_formula.png";
import { useToast } from "@/components/hooks/use-toast";
import AutoPromotion from "@/app/clientComponent/autoPromotion";

const FilterSelector = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>("1");
  //const { isPro, user } = useAuth();
  const filters = [
    { value: "1", label: " 1" },
    { value: "2", label: " 2" },
    { value: "3", label: "3" },
  ];
  return (
    <>
      <br />

      <br />
      <div className="p-2">
        <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
          <div className="mx-auto max-w-4xl p-6 text-gray-700 leading-relaxed break-words">
            <h1 className="text-4xl font-bold mb-6">
              Speaker Crossover Calculator
            </h1>

            <p className="mb-4">
              This speaker crossover calculator will help you design a set of
              amazing sounding speakers. It&apos;ll tell you what capacitors and
              inductors you need to create a passive crossover design for either
              two speakers (a 2-way passive crossover) or three speakers (a
              3-way passive crossover).
            </p>

            <p className="mb-4">
              In the 2-way mode, the calculator uses the impedance of your
              tweeter and woofer to produce a 2-way speaker crossover design. By
              choosing three speakers, it becomes a 3-way crossover calculator,
              in case you also want to incorporate a midrange speaker into your
              design.
            </p>

            <p className="mb-4">
              There are also additional circuits for a single speaker: one to
              help stabilize the speaker&apos;s impedance as frequency changes
              (Zobel) and another that attenuates the volume (L-pad).
            </p>

            <p className="mb-8">
              In this article, you&apos;ll learn why, if you want to get the
              best sound, you need more than one speaker, and how, by using the
              right electronic components, you can send only the most suitable
              frequencies to each speaker.
            </p>
            <AutoPromotion />

            {/* Section: Why more speakers */}
            <h2 className="text-2xl font-bold mb-4">
              Why More Speakers Are Better Than One
            </h2>
            <p className="mb-4">
              If you are new to hi-fi speaker design, you might wonder why we
              can&apos;t just use one speaker. Devices like small portable
              radios or mobile phones have a single speaker but do they sound
              great at all frequencies?
            </p>

            <p className="mb-4">
              A common complaint of single-speaker designs is the lack of bass
              response. Increasing speaker size may improve bass, but it reduces
              high frequency output. Hi-fi designs aim for consistent sound
              volume across a wide frequency range.
            </p>

            <p className="mb-8">
              The solution is to have two or three specialist speakers: a
              tweeter for high frequencies, a woofer for low frequencies, and
              optionally a midrange driver for middle frequencies.
            </p>

            {/* Section: Passive crossover */}
            <h2 className="text-2xl font-bold mb-4">
              Passive Crossover Design
            </h2>
            <p className="mb-4">
              A passive crossover splits the signal from the amplifier according
              to frequency. Low-pass filters send low frequencies to the woofer,
              while high-pass filters send high frequencies to the tweeter.
            </p>

            <p className="mb-4">
              For two speakers, this is a 2-way passive crossover; for three
              drivers, a 3-way passive crossover adds a band-pass filter for
              midrange. Passive designs require no additional power source.
            </p>

            <p className="mb-8">
              This calculator is only applicable to passive crossovers. Typical
              crossover frequencies for 2-way systems are between 2000–3000 Hz.
            </p>

            {/* Section: Order and Filter Type */}
            <h2 className="text-2xl font-bold mb-4">Order and Filter Type</h2>
            <p className="mb-4">
              The filter order affects how steeply unwanted frequencies are
              attenuated:
            </p>
            <ul className="list-disc list-inside mb-8 space-y-2">
              <li>
                <strong>1st order:</strong> 6 dB/octave slope, simplest design,
                minimal power loss.
              </li>
              <li>
                <strong>2nd order:</strong> 12 dB/octave slope, good balance of
                complexity and quality.
              </li>
              <li>
                <strong>3rd order:</strong> 18 dB/octave slope, more
                attenuation, still manageable complexity.
              </li>
              <li>
                <strong>4th order:</strong> 24 dB/octave slope, steepest
                attenuation, but may cause interaction between components.
              </li>
            </ul>

            {/* Section: Example */}
            <h2 className="text-2xl font-bold mb-4">
              Example of Calculating a 2-Way Passive Crossover
            </h2>
            <p className="mb-4">
              Here is an example of a 2-way, 2nd-order Butterworth crossover
              with two capacitors and two inductors.
            </p>

            {/* Formula placeholder */}

            <Image
              src={two_way_cross_over_formula}
              alt="Formula for crossover components"
              className=" mb-8 mx-auto"
            />

            <p className="mb-8">
              The equations for other orders and filter types are similar to
              those above but with varying constants. You can find all of these
              in the book by Vance Dickason called The Loudspeaker Design
              Cookbook, 7th edition (2006), pages 163-169.
            </p>

            <p className="mb-8">
              Let&apos;s say we have a tweeter impedance of 6 Ohms, a woofer
              impedance of 4 Ohms, and a crossover frequency between the two of
              3000 Hz. You would then calculate each component as:
            </p>

            <Image
              src={two_way_cross_over_calculation}
              alt="Zobel circuit formula"
              className="mx-auto mb-8"
            />

            {/* Section: Additional Circuits */}
            <h2 className="text-2xl font-bold mb-4">
              Additional Circuits - Zobel and L-Pad
            </h2>

            <h3 className="text-xl font-medium mb-2">Zobel Circuit</h3>
            <p className="mb-4">
              A Zobel circuit stabilizes speaker impedance by adding a resistor
              and capacitor in parallel to the speaker.
            </p>

            <Image
              src={zobelFormula}
              alt="Zobel circuit formula"
              className="mx-auto mb-8"
            />

            <h3 className="text-xl font-medium mb-2">L-Pad Circuit</h3>
            <p className="mb-4">
              An L-pad attenuates a speaker&apos;s volume using two resistors
              arranged in an “L” configuration.
            </p>

            <Image
              src={lpadFormula}
              alt="L-Pad circuit formula"
              className="mx-auto mb-8 "
            />

            {/* Section: FAQs */}
            <h2 className="text-2xl font-bold mb-4">FAQs</h2>
            <h3 className="text-xl font-medium mb-2">
              What is the value of the resistor in the Zobel circuit if the
              speaker's resistance is 8 Ω?
            </h3>
            <p className="mb-4">
              The resistor value, Rz, is 10 Ω (Rz = 1.25 × Rs).
            </p>

            <h3 className="text-xl font-medium mb-2">
              What are the types of crossovers?
            </h3>
            <p className="mb-4">Passive, active, and digital.</p>

            <h3 className="text-xl font-medium mb-2">
              How do I choose the right crossover frequency?
            </h3>
            <p>
              Check your driver specifications and choose a frequency covered by
              both speakers&apos; response ranges.
            </p>
          </div>{" "}
          <div className="border p-2 max-w-md max-h-[1100px] mx-auto bg-white shadow-md rounded-md mt-[100px]">
            <p className="text-center my-5 font-bold md:text-xl">
              Fill all field to calculate.
            </p>
            <div className="mb-6">
              <label
                htmlFor="filter-select"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Number of speakers:
              </label>
              <select
                id="filter-select"
                value={selectedFilter}
                onChange={(e) => setSelectedFilter(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-600"
              >
                {filters.map((filter) => (
                  <option key={filter.value} value={filter.value}>
                    {filter.label}
                  </option>
                ))}
              </select>
              <p className="text-[9px] font-bold my-1">
                Choose 2 for a tweeter and a woofer, or 3 for a tweeter, a
                midrange speaker and a woofer.
              </p>
            </div>

            {selectedFilter === "1" && <SpeakerNbr1 />}
            {selectedFilter === "2" && <SpeakerNbr2 />}
            {selectedFilter === "3" && <SpeackerNbr3 />}
          </div>
        </div>
      </div>
      <br />
      <br />
      <br />
      <br />
    </>
  );
};

export default FilterSelector;

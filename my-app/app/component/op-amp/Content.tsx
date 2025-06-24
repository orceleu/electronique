"use client";
import { useAuth } from "@/app/auth/context/AuthContext";
import { auth } from "@/app/auth/firebase/config";
import AiSidechat from "@/app/clientComponent/aiSidechat";
import GetFullAccess from "@/app/clientComponent/getFullaccess";
import { priceIdInitial } from "@/app/constKey/constKey";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import axios from "axios";
import { onAuthStateChanged, User } from "firebase/auth";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import invertingAmp from "@/public/componentOpen/main_inverting_amplifier.png";
import non_invertingAmp from "@/public/componentOpen/main_non_inverting_amplifier.png";
import comp_and_buffer from "@/public/componentOpen/main_op_comparator_and_buffer.png";
import lm339 from "@/public/componentOpen/lm339.jpg";
import lm339_pinout from "@/public/componentOpen/LM339_pinout.jpg";
import lm358_pinout from "@/public/componentOpen/LM358-OPAMP-min.jpg";
import lm358_img from "@/public/componentOpen/lm358-pinout-lm358-pin-configuration.jpg";
import lm741_img from "@/public/componentOpen/ua741.jpg";
import lm393 from "@/public/componentOpen/lm393-comparator-ic.jpg";
import lm393_pinout from "@/public/componentOpen/lm393-2.jpg";

import opAmpDiagram from "@/public/componentOpen/opampdiagram.png";

export default function Content() {
  const [user, setUser] = useState<User | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const router = useRouter();
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      console.log(` urerr: ${user}`);
      if (user != null) {
        setIsConnected(false);
      } else {
        setIsConnected(true);
      }
    });
    return () => unsubscribe();
  }, [user]);
  const { isPro } = useAuth();

  async function selectPlan(
    price_id: string,

    stripeCustomerEmail: string | null | undefined,
    userId: string | undefined,
    credit: number,
    isUpdate: boolean
  ) {
    console.log(price_id);

    await axios
      .post("/api/checkout", {
        price_Id: price_id,
        user_Id: userId,
        customer_Email: stripeCustomerEmail,
        credits: credit,
        isUpdate: isUpdate,
      })
      .then((res) => {
        console.log(res.data);

        router.push(`${res.data.session}`);
      })
      .catch((error) => {
        console.log(error);
      });
  }

  return (
    <div>
      {" "}
      {isPro ? (
        <div className="max-w-3xl mx-auto p-6">
          <article className="container mx-auto p-4 md:p-8 lg:p-12">
            <h1 className="text-3xl md:text-4xl font-bold mb-6 text-center text-emrald-600">
              The Operational Amplifier (Op-Amp): A Pillar of Electronics
            </h1>

            <section className="mb-8">
              <h2 className="text-2xl md:text-3xl font-semibold mb-4 text-gray-800">
                Op-Amp Definition
              </h2>
              <p className="text-lg leading-relaxed text-gray-700">
                The operational amplifier, often abbreviated as Op-Amp, is a
                versatile and fundamental electronic component designed to
                amplify a voltage difference between its two inputs. Ideally, it
                has infinite open-loop gain, infinite input impedance, zero
                output impedance, and infinite bandwidth. In practice, these
                values are very large, allowing the Op-Amp to perform a
                multitude of functions in analog circuits. It is generally
                powered by a dual voltage source (positive and negative),
                although single-supply versions exist.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl md:text-3xl font-semibold mb-4 text-gray-800">
                Op-Amp Symbolic Diagram
              </h2>
              <p className="text-lg leading-relaxed text-gray-700 mb-4">
                The Op-Amp symbol is a triangle with two inputs and one output:
              </p>
              <div className="flex justify-center mb-6">
                <Image
                  src={opAmpDiagram} // Replace with the actual path to your image
                  alt="Operational Amplifier Symbol"
                />
              </div>
              <ul className="list-disc list-inside text-lg leading-relaxed text-gray-700">
                <li>
                  <span className="font-semibold">
                    V+ (Non-Inverting Input):
                  </span>{" "}
                  The voltage applied to this terminal is amplified and has the
                  same phase as the output.
                </li>
                <li>
                  <span className="font-semibold">V- (Inverting Input):</span>{" "}
                  The voltage applied to this terminal is amplified and has an
                  opposite phase to the output.
                </li>
                <li>
                  <span className="font-semibold">Vout (Output):</span> The
                  output voltage, proportional to the difference between V+ and
                  V-.
                </li>
                <li>
                  <span className="font-semibold">
                    +Vs / -Vs (Power Supply):
                  </span>{" "}
                  The positive and negative power supply terminals.
                </li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl md:text-3xl font-semibold mb-4 text-gray-800">
                General Operation
              </h2>
              <p className="text-lg leading-relaxed text-gray-700">
                The operating principle of the Op-Amp is based on amplifying the
                voltage difference between its inverting (V-) and non-inverting
                (V+) inputs. The fundamental relationship is given by:
                <br />
                <br />
                <code className="bg-gray-100 p-2 rounded-md block text-center text-lg font-mono">
                  Vout = Aol x (V+ - V-)
                </code>
                <br />
                Where Aol is the open-loop gain, a very high value (typically
                from 100,000 to several million). In practice, the Op-Amp is
                almost always used with negative feedback (a portion of the
                output signal is fed back to the inverting input). This feedback
                helps stabilize the circuit&apos;s gain, make it predictable,
                and make it less dependent on the Op-Amp&apos;s internal
                characteristics. It is this negative feedback that allows for
                the various configurations we will explore.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl md:text-3xl font-semibold mb-4 text-gray-800">
                Types of Op-Amp Configurations
              </h2>

              <h3 className="text-xl md:text-2xl font-semibold mb-3 text-gray-700">
                1. Inverting Amplifier
              </h3>
              <p className="text-lg leading-relaxed text-gray-700 mb-4">
                In this configuration, the input signal is applied to the
                inverting input via a resistor, while the non-inverting input is
                grounded. A feedback resistor connects the output to the
                inverting input. The output signal is amplified and inverted
                with respect to the input signal.
              </p>
              <div className="flex justify-center mb-4">
                <Image
                  src={invertingAmp} // Replace with the actual path to your image
                  alt="Inverting Amplifier Diagram"
                />
              </div>
              <p className="text-lg leading-relaxed text-gray-700 mb-4">
                The voltage gain (Av) is given by:
                <br />
                <br />
                <code className="bg-gray-100 p-2 rounded-md block text-center text-lg font-mono">
                  Av = -Rf / Rin
                </code>
                <br />
                Where Rf is the feedback resistor (R2) and Rin is the input
                resistor (R1).
              </p>

              <h3 className="text-xl md:text-2xl font-semibold mt-6 mb-3 text-gray-700">
                2. Non-Inverting Amplifier
              </h3>
              <p className="text-lg leading-relaxed text-gray-700 mb-4">
                Here, the input signal is applied directly to the non-inverting
                input. A portion of the output is fed back to the inverting
                input via a voltage divider, creating negative feedback. The
                output signal is amplified and in phase with the input signal.
              </p>
              <div className="flex justify-center mb-4">
                <Image
                  src={non_invertingAmp} // Replace with the actual path to your image
                  alt="Non-Inverting Amplifier Diagram"
                />
              </div>
              <p className="text-lg leading-relaxed text-gray-700 mb-4">
                The voltage gain (Av) is given by:
                <br />
                <br />
                <code className="bg-gray-100 p-2 rounded-md block text-center text-lg font-mono">
                  Av = 1 + (Rf / R2)
                </code>
                <br />
                Where Rf is the feedback resistor (R1) and R2 is the resistor
                connected from the inverting input to ground.
              </p>

              <h3 className="text-xl md:text-2xl font-semibold mt-6 mb-3 text-gray-700">
                3. Comparator
              </h3>
              <p className="text-lg leading-relaxed text-gray-700 mb-4">
                Used without feedback (or with minimal positive feedback for
                hysteresis), the Op-Amp acts as a voltage comparator. The output
                switches between positive and negative (or 0V) supply voltages
                depending on the relationship between the two input voltages. If
                V+ &gt; V-, the output is high; if V+ &lt; V-, the output is
                low.
              </p>
              <div className="flex justify-center mb-4">
                <Image
                  src={comp_and_buffer} // Replace with the actual path to your image
                  alt="Op-Amp Comparator Diagram"
                  width={400}
                  height={250}
                  layout="intrinsic"
                  className="rounded-lg shadow-md"
                />
              </div>
              <p className="text-lg leading-relaxed text-gray-700">
                This configuration is ideal for converting analog signals to
                digital (binary) signals.
              </p>

              <h3 className="text-xl md:text-2xl font-semibold mt-6 mb-3 text-gray-700">
                Other Common Configurations
              </h3>
              <ul className="list-disc list-inside text-lg leading-relaxed text-gray-700 space-y-2">
                <li>
                  <span className="font-semibold">
                    Voltage Follower (Buffer):
                  </span>{" "}
                  Unit gain, very high input impedance, very low output
                  impedance. Ideal for isolating circuit stages and impedance
                  matching.
                </li>
                <li>
                  <span className="font-semibold">Summer:</span> Combines
                  multiple input signals to produce an output that is the
                  weighted sum of these signals.
                </li>
                <li>
                  <span className="font-semibold">Integrator:</span> Produces an
                  output proportional to the integral of the input signal.
                </li>
                <li>
                  <span className="font-semibold">Differentiator:</span>{" "}
                  Produces an output proportional to the derivative of the input
                  signal.
                </li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl md:text-3xl font-semibold mb-4 text-gray-800">
                Common Uses and Applications
              </h2>
              <p className="text-lg leading-relaxed text-gray-700 mb-4">
                Thanks to their flexibility, Op-Amps are ubiquitous in
                electronics. Here are some key applications:
              </p>
              <ul className="list-disc list-inside text-lg leading-relaxed text-gray-700 space-y-2">
                <li>
                  <span className="font-semibold">
                    Voltage Level Detectors:
                  </span>{" "}
                  Used as comparators to activate or deactivate circuits when
                  the voltage exceeds a certain threshold. Essential in battery
                  monitoring or safety systems.
                </li>
                <li>
                  <span className="font-semibold">
                    Sensor Signal Conditioning:
                  </span>{" "}
                  Raw signals from sensors (temperature, light, pressure, etc.)
                  are often weak and noisy. The Op-Amp can amplify, filter, and
                  linearize them for later use by a microcontroller or
                  measurement system.
                </li>
                <li>
                  <span className="font-semibold">Active Filters:</span>{" "}
                  Creation of low-pass, high-pass, band-pass, and band-stop
                  filters without the need for inductors, making them more
                  compact and easier to design.
                </li>
                <li>
                  <span className="font-semibold">Function Generators:</span>{" "}
                  Production of waveforms (sine, square, triangle) for testing
                  or control applications.
                </li>
                <li>
                  <span className="font-semibold">
                    Current-to-Voltage and Voltage-to-Current Converters:
                  </span>{" "}
                  Conversion of signal types for specific applications, for
                  example, reading photodiodes.
                </li>
                <li>
                  <span className="font-semibold">Audio Amplifiers:</span>{" "}
                  Although specialized ICs exist, Op-Amps are the basis of many
                  audio pre-amplification and mixing circuits.
                </li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl md:text-3xl font-semibold mb-4 text-gray-800">
                Popular Op-Amp Integrated Circuits
              </h2>
              <p className="text-lg leading-relaxed text-gray-700 mb-4">
                Several Op-Amp integrated circuits (ICs) have become industry
                standards due to their versatility, performance, and cost.
              </p>

              {/* LM358 */}
              <div className="bg-white p-6 rounded-lg shadow-md mb-6">
                <h3 className="text-xl md:text-2xl font-semibold mb-3 text-emerald-600">
                  LM358 (General-Purpose Dual Op-Amp)
                </h3>
                <div className="flex flex-col md:flex-row items-center md:items-start md:space-x-6">
                  <div className="flex-shrink-0 mb-4 md:mb-0">
                    <Image
                      src={lm358_img} // Replace with the actual path to your image
                      alt="LM358 image"
                      width={200}
                      height={200}
                      layout="intrinsic"
                      className="rounded-lg shadow-sm"
                    />
                    <Image
                      src={lm358_pinout} // Replace with the actual path to your image
                      alt="LM358 pinout"
                      width={200}
                      height={200}
                      layout="intrinsic"
                      className="rounded-lg shadow-sm"
                    />
                  </div>
                  <div className="flex-grow">
                    <p className="text-lg leading-relaxed text-gray-700 mb-2">
                      The LM358 is an integrated circuit containing two
                      high-quality independent operational amplifiers, designed
                      to operate on a single or dual power supply.
                    </p>
                    <h4 className="text-lg font-medium text-gray-800">
                      Key features:
                    </h4>
                    <ul className="list-disc list-inside text-base leading-relaxed text-gray-700">
                      <li>
                        Wide power supply voltage range (3V to 32V for single,
                        ±1.5V to ±16V for dual).
                      </li>
                      <li>Low input bias current.</li>
                      <li>Output short-circuit protection.</li>
                      <li>Low power consumption.</li>
                      <li>Ideal for battery-powered applications.</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* LM339 */}
              <div className="bg-white p-6 rounded-lg shadow-md mb-6">
                <h3 className="text-xl md:text-2xl font-semibold mb-3 text-emerald-600">
                  LM339 (Quad Voltage Comparator)
                </h3>
                <div className="flex flex-col md:flex-row items-center md:items-start md:space-x-6">
                  <div className="flex-shrink-0 mb-4 md:mb-0">
                    <Image
                      src={lm339} // Replace with the actual path to your image
                      alt="LM339 image"
                      width={200}
                      height={200}
                      layout="intrinsic"
                      className="rounded-lg shadow-sm"
                    />
                    <Image
                      src={lm339_pinout} // Replace with the actual path to your image
                      alt="LM339 Pinout"
                      width={200}
                      height={200}
                      layout="intrinsic"
                      className="rounded-lg shadow-sm"
                    />
                  </div>
                  <div className="flex-grow">
                    <p className="text-lg leading-relaxed text-gray-700 mb-2">
                      The LM339 is an IC containing four independent voltage
                      comparators. Unlike classic Op-Amps, it is specifically
                      optimized for comparison, with open-collector outputs for
                      great flexibility.
                    </p>
                    <h4 className="text-lg font-medium text-gray-800">
                      Key features:
                    </h4>
                    <ul className="list-disc list-inside text-base leading-relaxed text-gray-700">
                      <li>Four comparators per package.</li>
                      <li>Operation over a wide voltage range (2V to 36V).</li>
                      <li>Very low power consumption.</li>
                      <li>
                        Compatible with TTL and CMOS logic levels thanks to
                        open-collector outputs.
                      </li>
                      <li>
                        Used for threshold detection, logic level detection,
                        simple oscillators.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* LM741 */}
              <div className="bg-white p-6 rounded-lg shadow-md mb-6">
                <h3 className="text-xl md:text-2xl font-semibold mb-3 text-emerald-600">
                  LM741 (Universal Op-Amp)
                </h3>
                <div className="flex flex-col md:flex-row items-center md:items-start md:space-x-6">
                  <div className="flex-shrink-0 mb-4 md:mb-0">
                    <Image
                      src={lm741_img} // Replace with the actual path to your image
                      alt="LM741 image"
                      width={200}
                      height={200}
                      layout="intrinsic"
                      className="rounded-lg shadow-sm"
                    />
                  </div>
                  <div className="flex-grow">
                    <p className="text-lg leading-relaxed text-gray-700 mb-2">
                      The LM741 is one of the first and most iconic operational
                      amplifiers. Although it is now surpassed by more modern
                      components in terms of performance, it remains an
                      excellent IC for learning and applications where extreme
                      precision is not required.
                    </p>
                    <h4 className="text-lg font-medium text-gray-800">
                      Key features:
                    </h4>
                    <ul className="list-disc list-inside text-base leading-relaxed text-gray-700">
                      <li>High voltage gain.</li>
                      <li>Output short-circuit protection.</li>
                      <li>No external frequency compensation required.</li>
                      <li>Frequency compensated, making it stable.</li>
                      <li>
                        Widely used in audio applications, filters, and general
                        signal amplifiers.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* LM393 */}
              <div className="bg-white p-6 rounded-lg shadow-md mb-6">
                <h3 className="text-xl md:text-2xl font-semibold mb-3 text-emeald-600">
                  LM393 (Dual Voltage Comparator)
                </h3>
                <div className="flex flex-col md:flex-row items-center md:items-start md:space-x-6">
                  <div className="flex-shrink-0 mb-4 md:mb-0">
                    <Image
                      src={lm393} // Replace with the actual path to your image
                      alt="LM393 image"
                      width={200}
                      height={200}
                      layout="intrinsic"
                      className="rounded-lg shadow-sm"
                    />
                    <Image
                      src={lm393_pinout} // Replace with the actual path to your image
                      alt="LM393 pinout"
                      width={200}
                      height={200}
                      layout="intrinsic"
                      className="rounded-lg shadow-sm"
                    />
                  </div>
                  <div className="flex-grow">
                    <p className="text-lg leading-relaxed text-gray-700 mb-2">
                      Similar to the LM339, the LM393 contains two independent
                      voltage comparators. It shares many characteristics with
                      the LM339 but offers a dual rather than a quad
                      configuration, which may be more suitable for certain
                      applications.
                    </p>
                    <h4 className="text-lg font-medium text-gray-800">
                      Key features:
                    </h4>
                    <ul className="list-disc list-inside text-base leading-relaxed text-gray-700">
                      <li>Two comparators per package.</li>
                      <li>Operation over a wide voltage range (2V to 36V).</li>
                      <li>Very low power consumption.</li>
                      <li>Open-collector outputs for design flexibility.</li>
                      <li>
                        Ideal for threshold detection applications, logic
                        interfaces, simple A/D converters.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            <section className="mt-8">
              <h2 className="text-2xl md:text-3xl font-semibold mb-4 text-gray-800">
                Conclusion
              </h2>
              <p className="text-lg leading-relaxed text-gray-700">
                The operational amplifier is a component of paramount importance
                in analog electronics. Its ability to amplify, filter, compare,
                and manipulate signals in various ways makes it an indispensable
                tool for engineers and hobbyists. Mastering its operating
                principles and different configurations opens the door to
                designing complex and high-performance electronic systems, from
                simple level detectors to the most sophisticated control
                systems.
              </p>
            </section>
          </article>
          <AiSidechat />
        </div>
      ) : (
        <>
          <div className="max-w-3xl mx-auto p-6">
            <article className="container mx-auto p-4 md:p-8 lg:p-12">
              <h1 className="text-3xl md:text-4xl font-bold mb-6 text-center text-emrald-600">
                The Operational Amplifier (Op-Amp): A Pillar of Electronics
              </h1>

              <section className="mb-8">
                <h2 className="text-2xl md:text-3xl font-semibold mb-4 text-gray-800">
                  Op-Amp Definition
                </h2>
                <p className="text-lg leading-relaxed text-gray-700">
                  The operational amplifier, often abbreviated as Op-Amp, is a
                  versatile and fundamental electronic component designed to
                  amplify a voltage difference between its two inputs. Ideally,
                  it has infinite open-loop gain, infinite input impedance, zero
                  output impedance, and infinite bandwidth. In practice, these
                  values are very large, allowing the Op-Amp to perform a
                  multitude of functions in analog circuits. It is generally
                  powered by a dual voltage source (positive and negative),
                  although single-supply versions exist.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl md:text-3xl font-semibold mb-4 text-gray-800">
                  Op-Amp Symbolic Diagram
                </h2>
                <p className="text-lg leading-relaxed text-gray-700 mb-4">
                  The Op-Amp symbol is a triangle with two inputs and one
                  output:
                </p>
                <div className="flex justify-center mb-6">
                  <Image
                    src={opAmpDiagram} // Replace with the actual path to your image
                    alt="Operational Amplifier Symbol"
                    width={250}
                    height={200}
                  />
                </div>
                <ul className="list-disc list-inside text-lg leading-relaxed text-gray-700">
                  <li>
                    <span className="font-semibold">
                      V+ (Non-Inverting Input):
                    </span>{" "}
                    The voltage applied to this terminal is amplified and has
                    the same phase as the output.
                  </li>
                  <li>
                    <span className="font-semibold">V- (Inverting Input):</span>{" "}
                    The voltage applied to this terminal is amplified and has an
                    opposite phase to the output.
                  </li>
                  <li>
                    <span className="font-semibold">Vout (Output):</span> The
                    output voltage, proportional to the difference between V+
                    and V-.
                  </li>
                  <li>
                    <span className="font-semibold">
                      +Vs / -Vs (Power Supply):
                    </span>{" "}
                    The positive and negative power supply terminals.
                  </li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl md:text-3xl font-semibold mb-4 text-gray-800">
                  General Operation
                </h2>
                <p className="text-lg leading-relaxed text-gray-700">
                  The operating principle of the Op-Amp is based on amplifying
                  the voltage difference between its inverting (V-) and
                  non-inverting (V+) inputs. The fundamental relationship is
                  given by:
                  <br />
                  <br />
                  <code className="bg-gray-100 p-2 rounded-md block text-center text-lg font-mono">
                    Vout = Aol x (V+ - V-)
                  </code>
                  <br />
                  Where Aol is the open-loop gain, a very high value (typically
                  from 100,000 to several million). In practice, the Op-Amp is
                  almost always used with negative feedback (a portion of the
                  output signal is fed back to the inverting input). This
                  feedback helps stabilize the circuit&apos;s gain, make it
                  predictable, and make it less dependent on the Op-Amp&apos;s
                  internal characteristics. It is this negative feedback that
                  allows for the various configurations we will explore.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl md:text-3xl font-semibold mb-4 text-gray-800">
                  Types of Op-Amp Configurations
                </h2>

                <h3 className="text-xl md:text-2xl font-semibold mb-3 text-gray-700">
                  1. Inverting Amplifier
                </h3>
                <p className="text-lg leading-relaxed text-gray-700 mb-4">
                  In this configuration, the input signal is applied to the
                  inverting input via a resistor, while the non-inverting input
                  is grounded. A feedback resistor connects the output to the
                  inverting input. The output signal is amplified and inverted
                  with respect to the input signal.
                </p>
                <div className="flex justify-center mb-4">
                  <Image
                    src={invertingAmp} // Replace with the actual path to your image
                    alt="Inverting Amplifier Diagram"
                    width={400}
                    height={250}
                    layout="intrinsic"
                    className="rounded-lg shadow-md"
                  />
                </div>
                <p className="text-lg leading-relaxed text-gray-700 mb-4">
                  The voltage gain (Av) is given by:
                  <br />
                  <br />
                  <code className="bg-gray-100 p-2 rounded-md block text-center text-lg font-mono">
                    Av = -Rf / Rin
                  </code>
                  <br />
                  Where Rf is the feedback resistor(R2) and Rin is the input
                  resistor(R1).
                </p>

                <h3 className="text-xl md:text-2xl font-semibold mt-6 mb-3 text-gray-700">
                  2. Non-Inverting Amplifier
                </h3>
                <p className="text-lg leading-relaxed text-gray-700 mb-4">
                  Here, the input signal is applied directly to the
                  non-inverting input. A portion of the output is fed back to
                  the inverting input via a voltage divider, creating negative
                  feedback. The output signal is amplified and in phase with the
                  input signal.
                </p>
                <div className="flex justify-center mb-4">
                  <Image
                    src={non_invertingAmp} // Replace with the actual path to your image
                    alt="Non-Inverting Amplifier Diagram"
                    width={400}
                    height={250}
                    layout="intrinsic"
                    className="rounded-lg shadow-md"
                  />
                </div>
                <p className="text-lg leading-relaxed text-gray-700 mb-4">
                  The voltage gain (Av) is given by:
                  <br />
                  <br />
                  <code className="bg-gray-100 p-2 rounded-md block text-center text-lg font-mono">
                    Av = 1 + (Rf / R2)
                  </code>
                  <br />
                  Where Rf is the feedback resistor and R2 is the resistor
                  connected from the inverting input to ground.
                </p>

                <h3 className="text-xl md:text-2xl font-semibold mt-6 mb-3 text-gray-700">
                  3. Comparator
                </h3>

                <button
                  className="
        relative
        px-8 py-3
        font-semibold
        text-emerald-600
        rounded-lg
        overflow-hidden
        bg-white
        border-2 border-transparent
        group
        transition-all duration-300 ease-in-out
        shadow-lg
        hover:shadow-xl
        focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500
      "
                >
                  {/* Pseudo-élément pour le dégradé de la bordure */}
                  <span
                    className="
          absolute inset-0
          bg-gradient-to-r from-emerald-400 via-emerald-600 to-emerald-800
          opacity-0
          group-hover:opacity-100
          transition-opacity duration-300 ease-in-out
          -z-10
        "
                  ></span>
                  {/* Contenu du bouton */}
                  <span className="relative z-10 text-emerald-600 group-hover:text-emerald-400 transition-colors duration-300 ease-in-out">
                    Premium Content (Premium Access Member)
                  </span>
                  {/* Optionnel: Icône de cadenas ou de diamant */}
                  <svg
                    className="
          ml-2
          inline-block
          w-5 h-5
          text-emerald-600
          group-hover:text-emerald-400
          transition-colors duration-300 ease-in-out
        "
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
              </section>
            </article>
          </div>
          {!isConnected ? (
            <>
              <div className="flex justify-end bg-yellow-600 w-full fixed bottom-0">
                <div className="flex items-center gap-2 p-2">
                  <div className="grid gap-1">
                    <p className="text-white text-sm font-bold underline">
                      BUY LIFETIME ACCESS.
                    </p>
                    <p className=" text-sm text-gray-100">
                      Access to{" "}
                      <span className="text-emerald-500  font-bold">100+</span>
                      schematics,
                      <span className="text-emerald-500">AI tutor,</span>{" "}
                      <span className="text-emerald-500">ebooks</span> ,and more
                      advanced calculations.
                    </p>
                  </div>
                  <Separator orientation="vertical" />
                  <div>
                    <Button
                      variant="outline"
                      className="font-bold text-emerald-600"
                      onClick={() => {
                        if (priceIdInitial) {
                          selectPlan(
                            priceIdInitial,
                            user?.email,
                            user?.uid,
                            2000,
                            false
                          );
                        } else {
                          console.log("undefined");
                        }
                      }}
                    >
                      Get full access({process.env.NEXT_PUBLIC_BUTTON_BUY_PRICE}
                      $)
                    </Button>
                    <p className="text-center text-gray-300">
                      Limited time offer.
                    </p>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              <GetFullAccess />
            </>
          )}
        </>
      )}
    </div>
  );
}

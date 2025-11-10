import {
  appName,
  PREVIEW_IMG_META,
  WEBSITE_URL,
} from "@/app/constKey/constKey";
import ResistanceCalculator from "./Calculation";
import { Metadata } from "next";
import Footer from "@/app/clientComponent/footer";
import TopBar from "@/app/component/TopBar";
import { Separator } from "@/components/ui/separator";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import RelatedTools from "@/app/clientComponent/RelatedTools";
export const metadata: Metadata = {
  title: `${appName} - Resistor equivalent calculator :Engineering Tools`,
  description:
    "Need to calculate an equivalent resistance? Use our series/parallel resistor calculator combine up to 9 resistors. Fast, simple, and perfect for your electronics projects.",
  keywords: [
    "circuit calculator",
    "Resistance serie/parallel:",
    "Resistor",
    "Resistance ",
    "Resistance calculator",
    "resistor equivalent circuit",
    "resistor equivalent calculator",
    "resistor equivalent in parallel",
    "resistor equivalent",
    "resistor serie",
  ],
  alternates: {
    canonical: `${WEBSITE_URL}/calc/resistance-serie-parr`,
  },

  openGraph: {
    description: "Combine resistors and get the total resistance.",
    siteName: `${appName}`,
    type: "website",
    url: `${WEBSITE_URL}/calc/resistance-serie-parr`,
    images: [
      {
        url: PREVIEW_IMG_META,
      },
    ],
  },
};
const ResistanceCalc = () => {
  return (
    <>
      <TopBar title="Resistance serie/parallel" />
      <main className="p-2 md:p-[100px] bg-gray-50">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Tools</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>resistance-serie-parr</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <ResistanceCalculator />

        <Separator className="my-5 md:my-10" />
        <div className="bg-white p-4 md:p-[50px] rounded-sm">
          <header>
            <h2 className="text-3xl font-bold mb-4 text-center">
              Equivalent Resistance Calculator: Series, Parallel, Ohm&apos;s Law
              & Applications
            </h2>
            <p className="text-lg text-gray-700 text-center">
              Learn how to calculate equivalent resistance, apply Ohm&apos;s
              Law, understand formulas, and manage heat dissipation efficiently.
            </p>
          </header>

          <section className="mt-10">
            <h2 className="text-2xl font-semibold mb-2">
              How to Calculate Equivalent Resistance
            </h2>
            <p className="mb-4 text-gray-700">
              In a circuit, the <strong>equivalent resistance</strong> lets you
              replace multiple resistors with a single one, maintaining the same
              electrical effect. There are two main cases:
            </p>
            <h3 className="text-xl font-semibold mt-4">Series Resistors</h3>
            <p className="text-gray-700">
              Formula: <code>R_eq = R1 + R2 + R3 + ... + Rn</code>
              <br />
              The current is the same through each resistor, but the voltage is
              divided.
            </p>

            <h3 className="text-xl font-semibold mt-4">Parallel Resistors</h3>
            <p className="text-gray-700">
              Formula: <code>1 / R_eq = 1/R1 + 1/R2 + 1/R3 + ... + 1/Rn</code>
              <br />
              Voltage remains the same across each resistor, but the current is
              divided.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="text-2xl font-semibold mb-2">Ohm's Law</h2>
            <p className="text-gray-700">
              Ohm&apos;s Law is essential: <strong>U = R × I</strong>
              <br />
              It links voltage (U), current (I), and resistance (R).
            </p>
            <ul className="list-disc mt-2 text-left inline-block text-gray-700">
              <li>
                <strong>U</strong>: Voltage (volts)
              </li>
              <li>
                <strong>R</strong>: Resistance (ohms)
              </li>
              <li>
                <strong>I</strong>: Current (amperes)
              </li>
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="text-2xl font-semibold mb-2">
              Power and Heat Dissipation
            </h2>
            <p className="text-gray-700">
              Resistors generate heat according to: <strong>P = U × I</strong>{" "}
              or <strong>P = I² × R</strong>
              <br />
              Always choose a resistor with a{" "}
              <strong>sufficient power rating</strong>.
            </p>

            <h3 className="text-xl font-semibold mt-4">
              Using Parallel Resistors to Dissipate More Heat
            </h3>
            <p className="text-gray-700">
              When the power requirement exceeds a single resistor’s capacity,
              you can use <strong>multiple resistors in parallel</strong>:
            </p>
            <ul className="list-disc mt-2 text-left inline-block text-gray-700">
              <li>
                The current is shared, so each resistor{" "}
                <strong>heats less</strong>
              </li>
              <li>Better thermal distribution</li>
              <li>More reliable and cost-effective solution</li>
            </ul>
            <p className="mt-2 text-gray-700">
              <em>Example:</em> Need 100 Ω at 2 W, but only have 200 Ω 1 W
              resistors.
              <br />
              Use two in parallel:{" "}
              <code>R_eq = 1 / (1/200 + 1/200) = 100 Ω</code>
              <br />
              Each one safely dissipates 1 W.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="text-2xl font-semibold mb-2">
              Practical Applications
            </h2>

            <h3 className="text-xl font-semibold mt-4">
              Current Limiting for LEDs
            </h3>
            <p className="text-gray-700">
              LEDs need a series resistor to limit current. Example: 5V supply –
              2V LED = 3V across resistor → 3V / 0.02A = <strong>150 Ω</strong>.
            </p>

            <h3 className="text-xl font-semibold mt-4">Voltage Divider</h3>
            <p className="text-gray-700">
              Two resistors in series can create an intermediate voltage, often
              used with sensors and microcontrollers.
            </p>

            <h3 className="text-xl font-semibold mt-4">Thermal Calculation</h3>
            <p className="text-gray-700">
              Always check power dissipation: if a resistor needs to handle 0.5
              W, use at least a 1 W-rated component for safety.
            </p>
          </section>
        </div>

        <Separator />
        <div>
          <RelatedTools />
        </div>

        <br />
        <br />
      </main>{" "}
      <Footer />
    </>
  );
};

export default ResistanceCalc;

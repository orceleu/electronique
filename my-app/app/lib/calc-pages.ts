import type { Metadata } from "next";
import { SITE, getI18n, pageMetadata } from "../i18n/server";
import { msg } from "../i18n/translate";

/** Title and description of each calculator, by folder name in (en)/calc. */
export const CALC_PAGES: Record<
  string,
  { title: string; description: string }
> = {
  buckAndBoost: {
    title: msg("Buck & Boost Converter Calculator Online"),
    description: msg(
      "Calculate duty cycle, inductor, capacitor and current of a buck or boost DC-DC converter. Free online calculator.",
    ),
  },
  "capacitor-conception": {
    title: msg("Capacitor Design Calculator: Area, Gap, Dielectric"),
    description: msg(
      "Design a capacitor from its plate area, spacing and dielectric material. Free online calculator.",
    ),
  },
  "ceramic-capacitor": {
    title: msg("Ceramic Capacitor Code Calculator (104, 103, 472)"),
    description: msg(
      "Read the code printed on a ceramic capacitor, such as 104, 103 or 472, and get its value in pF, nF and µF.",
    ),
  },
  "db-calc": {
    title: msg("Decibel (dB) Calculator: Power & Voltage Ratio"),
    description: msg(
      "Convert between decibels and power or voltage ratios with a free online dB calculator.",
    ),
  },
  "delta-star-converter": {
    title: msg("Delta to Star (Wye) Converter Calculator"),
    description: msg(
      "Convert a delta resistor network to its equivalent star (wye) network. Free online calculator.",
    ),
  },
  dipole: {
    title: msg("Dipole Antenna Length Calculator"),
    description: msg(
      "Calculate the length of a dipole antenna from its frequency. Free online calculator.",
    ),
  },
  flyback: {
    title: msg("Flyback Converter Calculator Online"),
    description: msg(
      "Calculate the main values of a flyback converter for your power supply design. Free online calculator.",
    ),
  },
  "frequency-calc": {
    title: msg("Frequency to Wavelength Calculator"),
    description: msg(
      "Convert frequency to wavelength and wavelength to frequency. Free online calculator.",
    ),
  },
  "highlowpass-filter": {
    title: msg("High-Pass & Low-Pass Filter Calculator"),
    description: msg(
      "Calculate the cutoff frequency, gain in decibels and output voltage of high-pass and low-pass filters.",
    ),
  },
  "impedance-lc": {
    title: msg("Inductor & Capacitor Impedance Calculator"),
    description: msg(
      "Calculate the impedance of an inductor or a capacitor at any frequency. Free online calculator.",
    ),
  },
  "pcb-trace-width": {
    title: msg("PCB Trace Width Calculator"),
    description: msg(
      "Find the right PCB trace width for your current, copper thickness and temperature rise.",
    ),
  },
  "rms-calculator": {
    title: msg("RMS Calculator: Voltage and Current"),
    description: msg(
      "Calculate the root mean square (RMS) value of a voltage or current. Free online calculator.",
    ),
  },
  "star-delta-converter": {
    title: msg("Star (Wye) to Delta Converter Calculator"),
    description: msg(
      "Convert a star (wye) resistor network to its equivalent delta network. Free online calculator.",
    ),
  },
  "time-battery": {
    title: msg("Battery Life Calculator: Runtime Estimate"),
    description: msg(
      "Estimate how long a battery will last from its capacity and the current of your circuit.",
    ),
  },
  crossover: {
    title: msg("Speaker Crossover Calculator: 2-Way, Zobel, L-Pad"),
    description: msg(
      "Design speaker crossovers: calculate capacitor and inductor values for tweeter and woofer, plus Zobel and L-pad circuits.",
    ),
  },
  "drop-voltage": {
    title: msg("Voltage Drop Calculator: Copper & Aluminum Wire"),
    description: msg(
      "Calculate the voltage drop and power loss of a copper or aluminum cable from its length, section and current.",
    ),
  },
  "filter-calculator": {
    title: msg("RC, RL, LC & Band-Pass Filter Calculator"),
    description: msg(
      "Calculate the cutoff frequency and components of RC, RL, LC, band-pass and active low-pass filters.",
    ),
  },
  "impedance-rlc": {
    title: msg("RLC Impedance Calculator Online"),
    description: msg(
      "Calculate the total impedance of RL, RC and RLC circuits at any frequency. Free online calculator.",
    ),
  },
  "inductor-conception": {
    title: msg("Inductor Design Calculator: Turns & Inductance"),
    description: msg(
      "Calculate the inductance of a coil from its length, number of turns, diameter and core permeability.",
    ),
  },
  "inductor-serie-parr": {
    title: msg("Series & Parallel Inductor Calculator"),
    description: msg(
      "Calculate the total inductance of inductors in series or in parallel. Free online calculator.",
    ),
  },
  lcresonance: {
    title: msg("LC Resonance Frequency Calculator"),
    description: msg(
      "Find the resonant frequency, inductance or capacitance of an LC circuit from the two other values.",
    ),
  },
  "led-resistor": {
    title: msg("LED Resistor Calculator: Series & Parallel"),
    description: msg(
      "Find the right resistor for your LEDs in series or in parallel from the supply voltage, current and LED color.",
    ),
  },
  "ne555-calculator": {
    title: msg("555 Timer Calculator: Astable & Monostable"),
    description: msg(
      "Calculate the frequency, duty cycle and pulse duration of an NE555 timer from its resistors and capacitor.",
    ),
  },
  "ohms-law": {
    title: msg("Ohm's Law Calculator: Volts, Amps, Ohms, Watts"),
    description: msg(
      "Calculate voltage, current, resistance and power with Ohm's law: enter two values to get the two others.",
    ),
  },
  "power-factor": {
    title: msg("Power Factor Calculator: kW, kVA, kVAR"),
    description: msg(
      "Calculate true, reactive and apparent power, power factor and phase angle of an AC circuit.",
    ),
  },
  "rcrltime-const": {
    title: msg("RC Time Constant Calculator"),
    description: msg(
      "Calculate the time constant of an RC circuit and the energy stored in the capacitor.",
    ),
  },
  "resistance-serie-parr": {
    title: msg("Series & Parallel Resistor Calculator"),
    description: msg(
      "Calculate the equivalent resistance of resistors in series or in parallel. Free online calculator.",
    ),
  },
  "resistance-to-color": {
    title: msg("Resistor Value to Color Code Calculator"),
    description: msg(
      "Enter a resistance and get its color bands for 3, 4, 5 and 6-band resistors, with the E6 to E192 series.",
    ),
  },
  resistivity: {
    title: msg("Wire Resistance & Resistivity Calculator"),
    description: msg(
      "Calculate the resistance of a wire from its material, length and diameter: copper, aluminum, silver and more.",
    ),
  },
  "resistor-code": {
    title: msg("Resistor Color Code Calculator: 4, 5, 6 Bands"),
    description: msg(
      "Read the value, tolerance and temperature coefficient of a resistor from its color bands.",
    ),
  },
  "serie-parr-eq-capacitor": {
    title: msg("Series & Parallel Capacitor Calculator"),
    description: msg(
      "Calculate the equivalent capacitance of capacitors in series or in parallel. Free online calculator.",
    ),
  },
  transformerParr: {
    title: msg("Transformer Turns Ratio Calculator"),
    description: msg(
      "Calculate the primary or secondary voltage and the turns ratio of an ideal transformer.",
    ),
  },
  "voltage-divider": {
    title: msg("Voltage Divider Calculator: Vout, Vin, R1, R2"),
    description: msg(
      "Calculate the output voltage, input voltage or resistor values of a voltage divider. Free online calculator.",
    ),
  },
};

export const calcMetadata = (lang: string, slug: string): Promise<Metadata> =>
  pageMetadata(
    lang,
    `/calc/${slug}`,
    CALC_PAGES[slug].title,
    CALC_PAGES[slug].description,
  );

/** Data Google reads: a free web tool, and its place in the site. */
export async function calcJsonLd(lang: string, slug: string) {
  const { t, href } = await getI18n(lang);
  const { title, description } = CALC_PAGES[slug];
  const url = SITE + href(`/calc/${slug}`);
  return [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: t(title),
      description: t(description),
      url,
      inLanguage: lang,
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Any",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        [t("Home"), SITE + href("/")],
        [t("Calculators"), SITE + href("/calculators")],
        [t(title), url],
      ].map(([name, item], i) => ({
        "@type": "ListItem",
        position: i + 1,
        name,
        item,
      })),
    },
  ];
}

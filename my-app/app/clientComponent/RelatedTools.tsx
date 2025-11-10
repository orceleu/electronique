"use client";
import React from "react";
import colortov from "@/public/calculator_color_to_r.png";
import rtocolor from "@/public/calculator_logo_r_to_color.png";
import resistancemontage from "@/public/calculator_resistanceserieparr.png";
import resistivity from "@/public/calculator_resistivite.png";
import diviseurtension from "@/public/calculator_diviseur_de_tension.png";
import ohmslaw from "@/public/calculator_urip.png";
import pcb_trace from "@/public/pcb_trace.png";
import dropVoltage from "@/public/calculator_drop_voltage.png";
import serieParrCapacitor from "@/public/calculator_condensatorserrieparr.png";
import acDcPower from "@/public/calculator_puisssance_ac_dc.png";
import deltastar from "@/public/calculator_deltastar.png";
import ledresistor from "@/public/calculator_ledresistor.png";
import inductor from "@/public/calculator_inducteur.png";
import resonance from "@/public/calculator_resonance_lc.png";
import batterytime from "@/public/calculator_batterytime.png";
import highlowpassfilter from "@/public/calculator_filtre.png";
import ceramicvalue from "@/public/calculator_ceramic_cap.png";
import ne555calc from "@/public/calculator_555.png";
import lcImp from "@/public/calculator_xlc.png";
import rlcImp from "@/public/calculator_xrlc.png";
import transfo from "@/public/calculator_tranfo.png";
import rctime from "@/public/calculator_time_c.png";
import rms from "@/public/calculator_tension_rms.png";
import piattenuator from "@/public/calculateur_attenuateur_pi.png";
import capacitorconception from "@/public/calculator_condensator_concp.png";
import dbcalculator from "@/public/calculator_db.png";
import startodelta from "@/public/calculator_stardelta.png";
import frequence from "@/public/calculator_frequence.png";
import cross_over from "@/public/calc_cross_over.png";
import inductanceserieparr from "@/public/calculator_inductance_serie_parral.png";
import boost from "@/public/calc_boost_converter.png";
import flyback from "@/public/calc_flyback_conv.png";
import dipole from "@/public/calc_dipole.png";
import { MdWorkspacePremium } from "react-icons/md";
import Image from "next/image";
import { useAuth } from "@/app/auth/context/AuthContext";
import { useRouter } from "next/navigation";
import { Separator } from "@/components/ui/separator";
import { CircuitBoardIcon } from "lucide-react";
import comp_all_reg from "@/public/component_all_regulator.png";
import comp_all_quartz from "@/public/component_all_quartz.png";
import comp_all_resonator from "@/public/component_all_ceramic_resonator.png";
import comp_all_diac from "@/public/component_all_diac.png";
import comp_all_bobine from "@/public/component_all_inductor.png";
import comp_all_opto from "@/public/component_all_optocoupler.png";
import comp_hall_effect from "@/public/componentt_effet_hall.png";
import comp_tl494 from "@/public/tl494.png";
import comp_tda2822 from "@/public/tda2822.png";
import comp_lm386 from "@/public/lm386.png";
import comp_tda3886 from "@/public/tda3886.png";
import comp_74hc from "@/public/74hcxx.png";
import comp_tranformer from "@/public/component_transfo.png";
import comp_fuse from "@/public/component_fusible.png";
import comp_relay from "@/public/component_relais.png";
import comp_micro from "@/public/component_micro.png";
import comp_ne555 from "@/public/component_ne555.png";
import resistanceImg from "@/public/component_all_resistance.png";
import comp_thyristor from "@/public/component_thyristor.png";
import comp_all_capacitor from "@/public/component_all_capacitor.png";
import comp_all_transistor from "@/public/component_all_transistor.png";
import comp_all_diode from "@/public/component_all_diode.png";
import comp_all_comp from "@/public/component_all_comparator.png";
import comp_all_arduino from "@/public/component_all_arduino.png";

export default function RelatedTools() {
  const { isPro } = useAuth();
  const router = useRouter();
  const calculationList = [
    {
      id: 1,
      icon: piattenuator,
      name: "FILTERS:",
      description:
        "Filters—they just need a tiny bit of precision, but the result? Pure signal bliss. ",
      pro: true,
    },
    {
      id: 2,
      icon: resonance,
      name: "LC resonance:",
      description:
        "LC isn’t just a sandwich—it’s the perfect dance between inductance and capacitance.",
      pro: true,
    },
    {
      id: 3,
      icon: boost,
      name: "Boost/buck converter calculator:",
      description:
        "Need more power or a bit less? This calculator knows when to pump it up or tone it down.",
      pro: true,
    },
    {
      id: 4,
      icon: flyback,
      name: "Flyback converter:",
      description:
        "The flyback is like the ninja of power supplies—fast, efficient, and a little mysterious.",
      pro: true,
    },
    {
      id: 5,
      icon: dipole,
      name: "Dipole antenna:",
      description:
        "Want to be heard loud and clear? This calculator helps you stretch that antenna like a pro.",
      pro: true,
    },
    {
      id: 6,
      icon: pcb_trace,
      name: "PCB trace width:",
      description:
        "Designing PCBs? This calculator helps you determine the ideal trace width for your board.",
      pro: true,
    },
    {
      id: 7,
      icon: cross_over,
      name: "Crossover calculator :",
      description:
        "This speaker crossover calculator will help you design a set of amazing sounding speakers.",
      pro: true,
    },
    {
      id: 8,
      icon: colortov,
      name: "Resistor Color Code → Value:",
      description: "Instantly find the resistor value from its color bands.",
      pro: false,
    },
    {
      id: 9,
      icon: rtocolor,
      name: "Value → Resistor Color Code: ",
      description: "Get the color bands for any resistor value.",
      pro: false,
    },
    {
      id: 10,
      icon: resistancemontage,
      name: "Resistance serie/parallel:",
      description: "Combine resistors and get the total resistance.",
      pro: false,
    },
    {
      id: 11,
      icon: resistivity,
      name: "Resistivity:",
      description: "Compute resistance based on material and wire dimensions.",
      pro: false,
    },
    {
      id: 12,
      icon: diviseurtension,
      name: "Voltage divider:",
      description: "Calculate output voltage in a classic divider setup.",
      pro: false,
    },
    {
      id: 13,
      icon: ohmslaw,
      name: "Ohm’s Law:",
      description: "Easily relate voltage, current,power and resistance.",
      pro: false,
    },
    {
      id: 14,
      icon: dropVoltage,
      name: "Voltage Drop in a Conductor:",
      description: "Find how much voltage is lost along a wire.",
      pro: false,
    },
    {
      id: 15,
      icon: ledresistor,
      name: "LED Resistor Calculator:",
      description: "Find the right resistor for your LED safely.",
      pro: false,
    },
    {
      id: 16,
      icon: serieParrCapacitor,
      name: "Series/Parallel Capacitors:",
      description: "Combine capacitors and get the total capacitance.",
      pro: false,
    },
    {
      id: 17,
      icon: ceramicvalue,
      name: "Ceramic Capacitor Value:",
      description: "Decode the value printed on ceramic caps.",
      pro: false,
    },
    {
      id: 18,
      icon: capacitorconception,
      name: "Capacitor Design Tool:",
      description: "Design a capacitor based on specs and materials. ",
      pro: false,
    },
    {
      id: 19,
      icon: deltastar,
      name: "Delta → Star Converter: ",
      description: "Convert a triangle connection to a star.",
      pro: false,
    },
    {
      id: 20,
      icon: startodelta,
      name: "Star → Delta Converter:",
      description: "Convert a star connection to a triangle.",
      pro: false,
    },
    {
      id: 21,
      icon: inductor,
      name: "Inductor Design Tool:",
      description: "Design an inductor based on core and winding specs.",
      pro: false,
    },
    {
      id: 22,
      icon: inductanceserieparr,
      name: "Series/Parallel Inductors: ",
      description: "Combine inductors and get the total inductance.",
      pro: false,
    },

    {
      id: 23,
      icon: highlowpassfilter,
      name: "High/low pass filter:",
      description: "compute cuttoff frequency/decibel & out voltage. ",
      pro: false,
    },

    {
      id: 24,
      icon: lcImp,
      name: "Impedance L,C:",
      description: "Calculate impedance in L or C circuits. ",
      pro: false,
    },

    {
      id: 25,
      icon: rlcImp,
      name: "Impedance RLC:",
      description: "Analyze impedance in full RLC circuits. ",
      pro: false,
    },
    {
      id: 26,
      icon: transfo,
      name: "Transformer Parameters:",
      description: "Calculate voltage, turns ratio, for transformers.",
      pro: false,
    },
    {
      id: 27,
      icon: ne555calc,
      name: "NE555 Calculator:",
      description: "compute R/C Ne555. ",
      pro: false,
    },

    {
      id: 28,
      icon: rctime,
      name: "RC Time Constant:",
      description: "Quickly find charge/discharge times.",
      pro: false,
    },
    {
      id: 29,
      icon: frequence,
      name: "Frequency / Wavelength:",
      description: "Convert between frequency and wavelength.",
      pro: false,
    },
    {
      id: 30,
      icon: rms,
      name: "RMS calculator:",
      description: "Calculate Root Mean Square values for voltage or current. ",
      pro: false,
    },

    {
      id: 31,
      icon: batterytime,
      name: "Battery Time Left:",
      description: "Estimate how long your battery will last. ",
      pro: false,
    },
    {
      id: 32,
      icon: dbcalculator,
      name: "Decibel calculator:",
      description: "Convert between dB and power or voltage ratios. ",
      pro: false,
    },
    {
      id: 33,
      icon: acDcPower,
      name: "AC/DC power:",
      description: "Calculate power in AC or DC circuits.",
      pro: false,
    },
  ];
  const openCalculation = (calc: number) => {
    switch (calc) {
      case 1:
        router.push("/calc/filter-calculator");
        break;
      case 2:
        router.push("/calc/lcresonance");
        break;
      case 3:
        router.push("/calc/buckAndBoost");
        break;
      case 4:
        router.push("/calc/flyback");
        break;
      case 5:
        router.push("/calc/dipole");
        break;
      case 6:
        router.push("/calc/pcb-trace-width");
        break;
      case 7:
        router.push("/calc/crossover");
        break;
      case 8:
        router.push("/calc/resistor-code");

        break;
      case 9:
        router.push("/calc/resistance-to-color");
        break;
      case 10:
        router.push("/calc/resistance-serie-parr");
        break;
      case 11:
        router.push("/calc/resistivity");
        break;
      case 12:
        router.push("/calc/voltage-divider");
        break;
      case 13:
        router.push("/calc/ohms-law");
        break;
      case 14:
        router.push("/calc/drop-voltage");
        break;
      case 15:
        router.push("/calc/led-resistor");
        break;
      case 16:
        router.push("/calc/serie-parr-eq-capacitor");
        break;
      case 17:
        router.push("/calc/ceramic-capacitor");
        break;
      case 18:
        router.push("/calc/capacitor-conception");
        break;
      case 19:
        router.push("/calc/delta-star-converter");
        break;
      case 20:
        router.push("/calc/star-delta-converter");
        break;
      case 21:
        router.push("/calc/inductor-conception");
        break;
      case 22:
        router.push("/calc/inductor-serie-parr");
        break;

      case 23:
        router.push("/calc/highlowpass-filter");
        break;

      case 24:
        router.push("/calc/impedance-lc");
        break;
      case 25:
        router.push("/calc/impedance-rlc");
        break;
      case 26:
        router.push("/calc/transformerParr");
        break;
      case 27:
        router.push("/calc/ne555-calculator");
        break;
      case 28:
        router.push("/calc/rcrltime-const");
        break;
      case 29:
        router.push("/calc/frequency-calc");
        break;
      case 30:
        router.push("/calc/rms-calculator");
        break;
      case 31:
        router.push("/calc/time-battery");
        break;
      case 32:
        router.push("/calc/db-calc");
        break;
      case 33:
        router.push("/calc/ac-dc-power");
        break;

      default:
        break;
    }
  };
  const component = [
    {
      name: "Resistor",
      image: resistanceImg,
      isIc: false,
      forPro: false,
      category: "",
    },
    {
      name: "Transistor",
      image: comp_all_transistor,
      isIc: false,
      forPro: false,
      category: "transistor",
    },
    {
      name: "Capacitor",
      image: comp_all_capacitor,
      isIc: false,
      forPro: false,
      category: "",
    },
    {
      name: "Diode",
      image: comp_all_diode,
      isIc: false,
      forPro: false,
      category: "sensor/diode",
    },

    {
      name: "thyristor",
      image: comp_thyristor,
      isIc: false,
      forPro: false,
      category: "",
    },
    {
      name: "inductor",
      image: comp_all_bobine,
      isIc: false,
      forPro: false,
      category: "",
    },

    {
      name: "optocoupler",
      image: comp_all_opto,
      isIc: false,
      forPro: false,
      category: "",
    },

    {
      name: "regulator",
      image: comp_all_reg,
      isIc: false,
      forPro: false,
      category: "IC",
    },

    {
      name: "hall effect sensor",
      image: comp_hall_effect,
      isIc: false,
      forPro: false,
      category: "sensor",
    },
    {
      name: "diac",
      image: comp_all_diac,
      isIc: false,
      forPro: false,
      category: "",
    },
    {
      name: "transformer",
      image: comp_tranformer,
      isIc: false,
      forPro: false,
      category: "",
    },
    {
      name: "ceramic resonator",
      image: comp_all_resonator,
      isIc: false,
      forPro: false,
      category: "",
    },
    {
      name: "relay",
      image: comp_relay,
      isIc: false,
      forPro: false,
      category: "",
    },
    {
      name: "fuse",
      image: comp_fuse,
      isIc: false,
      forPro: false,
      category: "",
    },
    {
      name: "micro electret",
      image: comp_micro,
      isIc: false,
      forPro: false,
      category: "",
    },
    {
      name: "quartz",
      image: comp_all_quartz,
      isIc: false,
      forPro: false,
      category: "",
    },
    {
      name: "NE555",
      image: comp_ne555,
      isIc: true,
      forPro: false,
      category: "IC",
    },
    {
      name: "TL494",
      image: comp_tl494,
      isIc: true,
      forPro: false,
      category: "IC/PWM",
    },
    {
      name: "TDA2822",
      image: comp_tda2822,
      isIc: true,
      forPro: false,
      category: "IC/audio",
    },
    {
      name: "LM386",
      image: comp_lm386,
      isIc: true,
      forPro: false,
      category: "IC/audio",
    },
    {
      name: "TDA3886",
      image: comp_tda3886,
      isIc: true,
      forPro: false,
      category: "IC/audio",
    },
    {
      name: "serie 74HCXX",
      image: comp_74hc,
      isIc: true,
      forPro: false,
      category: "IC/TTL",
    },
    {
      name: "OP amp",
      image: comp_all_comp,
      isIc: true,
      forPro: true,
      category: "amplifier",
    },
    {
      name: "Arduino",
      image: comp_all_arduino,
      isIc: true,
      forPro: false,
      category: "module",
    },
  ];
  const openComponent = (calc: number) => {
    switch (calc) {
      case 0:
        router.push("/component/resistance");

        break;
      case 1:
        router.push("/component/transistor");
        break;
      case 2:
        router.push("/component/capacitor");
        break;
      case 3:
        router.push("/component/diode");
        break;
      case 4:
        router.push("/component/thyristor");
        break;
      case 5:
        router.push("/component/inductor");
        break;
      case 6:
        router.push("/component/optoCoupler");
        break;
      case 7:
        router.push("/component/regulator");
        break;
      case 8:
        router.push("/component/hallSensor");
        break;
      case 9:
        router.push("/component/diac");
        break;
      case 10:
        router.push("/component/transformer");
        break;
      case 11:
        router.push("/component/ceramic-resonator");
        break;
      case 12:
        router.push("/component/relay");
        break;
      case 13:
        router.push("/component/fuse");
        break;
      case 14:
        router.push("/component/electret-micro");
        break;
      case 15:
        router.push("/component/quartz");
        break;
      case 16:
        router.push("/component/NE555");
        break;
      case 17:
        router.push("/component/tl494");
        break;
      case 18:
        router.push("/component/tda2822");
        break;
      case 19:
        router.push("/component/lm386");
        break;
      case 20:
        router.push("/component/tda3886");
        break;
      case 21:
        router.push("/component/serie74hcxx");
        break;
      case 22:
        router.push("/component/op-amp");
        break;
      case 23:
        router.push("/component/arduino");
        break;

      default:
        break;
    }
  };

  return (
    <>
      {" "}
      <h2 className="text-2xl font-semibold my-5 md:my-[50px]" id="calculators">
        {" "}
        Related Tools
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 w-full">
        {calculationList.map((data, index) => (
          <div key={index} className="grid   w-full">
            <div
              className="flex bg-slate-500 hover:border-[2px] justify-between rounded-md w-full"
              onClick={() => {
                openCalculation(data.id);
                console.log(index);
              }}
              key={index + 1}
            >
              {" "}
              <Image
                src={data.icon}
                width={100}
                height={100}
                alt="Electronics Calculations"
                className="rounded-md"
                key={index + 2}
              />
              <div className="flex  mx-auto my-auto p-2" key={index + 3}>
                <div>
                  {" "}
                  <h2
                    className="text-white font-semibold md:text-xl"
                    key={index + 4}
                  >
                    {data.name}
                  </h2>
                  <p
                    className="text-white text-[12px] md:text-sm"
                    key={index + 5}
                  >
                    {data.description}
                  </p>
                </div>
              </div>
              {data.pro && (
                <>
                  {!isPro && (
                    <MdWorkspacePremium className="m-1 md:m-3 size-9 text-yellow-500" />
                  )}
                </>
              )}
            </div>
          </div>
        ))}
      </div>
      <h2 className="text-2xl font-semibold my-5 md:my-[50px]" id="components">
        Components,Module & IC.
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 mt-5 w-full">
        {component.map((data, index) => (
          <div
            key={index}
            className="grid gap-2 bg-white  w-full  hover:border-[2px]"
            onClick={() => {
              openComponent(index);
            }}
          >
            <div key={index + 4} className="flex justify-end my-2 w-full mx-2">
              {data.isIc && (
                <>
                  <CircuitBoardIcon className="text-green-600 mr-5" />
                </>
              )}
            </div>

            <h2
              className="text-center text-gray-600 font-bold my-2"
              key={index + 1}
            >
              {data.name}.
            </h2>
            <div key={index + 2} className="flex justify-center">
              <Image src={data.image} alt="" key={index + 3} />
            </div>
            <Separator />
          </div>
        ))}
      </div>
    </>
  );
}

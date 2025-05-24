const appName = "CircuitSkills";
const textUpgrade = "Upgrade to pro to access this feature.";
const facebookPageLink =
  "https://www.facebook.com/profile.php?id=100085541012699";
const instagramPageLink =
  "https://www.instagram.com/circuit_skill?igsh=MTEwNDdqcWN2emx2aw==";
const threadPageLink = "https://www.threads.net/@circuit_skill";
const WEBSITE_URL = "https://electronique.vercel.app";
const PREVIEW_IMG_META =
  "https://superb-caterpillar-664.convex.cloud/api/storage/6912b1b3-1bc8-4694-8c83-b5049d898ac7";
const schematicsFree = [
  {
    name: "Voltage divider",
    section: "Main",
    category: "alimentation",
    imageUrl:
      "https://superb-caterpillar-664.convex.cloud/api/storage/16669d61-5af5-4997-98be-6b0029e8a704",
    desc: "A voltage divider is a passive linear circuit used to create a lower voltage from a higher input voltage. It typically consists of two resistors in series, where the output voltage is taken from the junction between them. The ratio of the output voltage to the input voltage is determined by the ratio of the resistances of the two resistors. ",
  },
  {
    name: "Current regulator",
    section: "Main",
    category: "alimentation",
    imageUrl:
      "https://superb-caterpillar-664.convex.cloud/api/storage/1139a051-4f4f-43c9-8750-80f7c8030d80",
    desc: "A current regulator is an integrated circuit that provides a constant current regardless of changes in the input voltage or load current. It is based on self-biased transistor technology and regulates current over a range of voltages.",
  },
  {
    name: "Astable multivribator",
    section: "Application",
    category: "oscillator",
    imageUrl:
      "https://superb-caterpillar-664.convex.cloud/api/storage/84e6cc11-5b98-406e-8eed-1b6961634b0f",
    desc: "Astable Multivibrators are free running oscillators which oscillate between two states continually producing two square wave output waveforms.",
  },
  {
    name: " Dual output power supply",
    section: "Application",
    category: "alimentation",
    imageUrl:
      "https://superb-caterpillar-664.convex.cloud/api/storage/a7a5231c-b30d-461f-a474-d4287886fe60",
    desc: "Dual power supplies are circuits that generate two different output voltages from a single input source. There are numerous types and configurations possible. The most common configuration provides two different positive DC voltage outputs or two equal magnitude and opposite polarity DC voltage outputs",
  },
  {
    name: "Astable multivribator",
    section: "Main",
    category: "oscillator",
    imageUrl:
      "https://superb-caterpillar-664.convex.cloud/api/storage/a61836b9-c176-4912-b2d8-7980f3f470d7",
    desc: "Astable Multivibrators are free running oscillators which oscillate between two states continually producing two square wave output waveforms.",
  },
  {
    name: "Lm317 voltage Adjustable regulator",
    section: "focus",
    category: "alimentation",
    imageUrl:
      "https://superb-caterpillar-664.convex.cloud/api/storage/5505899d-def7-4618-a134-307785b73db9",
    desc: "The LM317 is an adjustable three-pin, positive-voltage regulator capable of supplying more than 1.5A over an output voltage range of 1.25V to 27V",
  },
  {
    name: "Inverting amplifier",
    section: "Main",
    category: "amplifier",
    imageUrl:
      "https://superb-caterpillar-664.convex.cloud/api/storage/2d0d1489-81bb-454e-b32c-7eee46174221",
    desc: "An inverting amplifier is a type of operational amplifier (op-amp) circuit that inverts the polarity of the input signal while amplifying it. The output voltage is 180 degrees out of phase with the input voltage. The gain of an inverting amplifier is determined by the ratio of the feedback resistor to the input resistor.  ",
  },

  {
    name: "Non Inverting amplifier",
    section: "Main",
    category: "amplifier",
    imageUrl:
      "https://superb-caterpillar-664.convex.cloud/api/storage/5fd3777f-20d1-4d80-8fec-3158f95d6501",
    desc: "A non-inverting amplifier is an electronic circuit that amplifies a signal without inverting it, meaning the output signal's polarity remains the same as the input signal's polarity. This type of amplifier is commonly used with operational amplifiers (op-amps) and is characterized by a high input impedance and a positive gain. ",
  },

  {
    name: " Bjt led driven",
    section: "Main",
    category: "alimentation",
    imageUrl:
      "https://superb-caterpillar-664.convex.cloud/api/storage/d6112db1-7413-41f1-ad4b-ee94b5b1ac31",
    desc: "Example of bipolar (BJT) N-channel (NPN) transistor used as a current-driven switching device to turn on an LED.",
  },

  {
    name: "Boost converter",
    section: "Application",
    category: "converter",
    imageUrl:
      "https://superb-caterpillar-664.convex.cloud/api/storage/a728e816-34ee-4600-86cd-b63564567989",

    desc: "This is a DC-DC boost converter circuit (step-up converter), specifically designed to convert +12V input to +24V output, as seen at the input label VCC +12V and output terminal OUT 24V.",
  },

  {
    name: "voltage divider",
    section: "Main",
    category: "reg",
    imageUrl:
      "https://superb-caterpillar-664.convex.cloud/api/storage/03d1ac58-9ef6-4573-9f68-5220d91c3557",

    desc: "A H-Bridge is an electronic circuit that allows you to control the direction of a DC motor (or other load) using switches or transistors.",
  },
  {
    name: "Low power class AB audio amplifier",
    section: "Application",
    category: "amplifier",
    imageUrl:
      "https://superb-caterpillar-664.convex.cloud/api/storage/3fbf7ae6-deaf-4b87-b9d5-e90a9f52c5c7",

    desc: "This is a simple class AB transistor audio amplifier capable of delivering a few hundred milliwatts.",
  },
  {
    name: "Proximity detector",
    section: "Application",
    category: "detector",
    imageUrl:
      "https://superb-caterpillar-664.convex.cloud/api/storage/73d654cb-0d51-4ede-9c7a-9b3de436730d",

    desc: "This schematic represents a simple IR proximity detector.",
  },
  {
    name: "Temperature detector",
    section: "Application",
    category: "detector",
    imageUrl:
      "https://superb-caterpillar-664.convex.cloud/api/storage/532c1a2b-c989-407c-9f74-dabb963a46e9",
    desc: "This is a schematic of a temperature detector. The LED turns on when the temperature exceeds a threshold, which can be adjusted using the potentiometer R2.",
  },
  {
    name: " LED sequencer",
    section: "Application",
    category: "led",
    imageUrl:
      "https://superb-caterpillar-664.convex.cloud/api/storage/b9c66ba4-5325-430a-970e-fd4e4cf68fb6",
    desc: "A LED chaser (also known as a LED sequencer or running light) is an electronic circuit that makes LEDs turn on one after another in sequence, creating a moving light effect.",
  },
];

export {
  appName,
  textUpgrade,
  facebookPageLink,
  instagramPageLink,
  threadPageLink,
  WEBSITE_URL,
  schematicsFree,
  PREVIEW_IMG_META,
};

const appName = "CircuitSkills";
const textUpgrade = "Unlock this feature with a one-time purchase";
const textUpgradeSimple = "Full access required.";
const priceIdInitial = process.env.NEXT_PUBLIC_PRICE_ID_INITIAL;
const priceId1 = process.env.NEXT_PUBLIC_PRICE_ID_1;
const priceId2 = process.env.NEXT_PUBLIC_PRICE_ID_2;
const priceId3 = process.env.NEXT_PUBLIC_PRICE_ID_3;
const priceId4 = process.env.NEXT_PUBLIC_PRICE_ID_4;
const priceId5 = process.env.NEXT_PUBLIC_PRICE_ID_5;
const priceId6 = process.env.NEXT_PUBLIC_PRICE_ID_6;
const staticsLike = "348";
const facebookPageLink =
  "https://www.facebook.com/profile.php?id=100085541012699";
const instagramPageLink =
  "https://www.instagram.com/circuit_skill?igsh=MTEwNDdqcWN2emx2aw==";
const threadPageLink = "https://www.threads.net/@circuit_skill";
const WEBSITE_URL = process.env.NEXT_PUBLIC_SITE_NAME;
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
    desc: "A current regulator is a circuit that provides a constant current regardless of changes in the input voltage or load current.",
  },
  {
    name: "Astable multivibrator",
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
    name: "Astable multivibrator",
    section: "Main",
    category: "oscillator",
    imageUrl:
      "https://superb-caterpillar-664.convex.cloud/api/storage/a61836b9-c176-4912-b2d8-7980f3f470d7",
    desc: "Astable Multivibrators are free running oscillators which oscillate between two states continually producing two square wave output waveforms.",
  },
  {
    name: "Lm317 Adjustable voltage  regulator",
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
    name: "Transistor - zener voltage regulator",
    section: "Main",
    category: "alimentation",
    imageUrl:
      "https://superb-caterpillar-664.convex.cloud/api/storage/9a5fe0f0-7a05-4fe9-9273-968b1ce8775a",
    desc: "A BJT Zener voltage regulator is a circuit that uses a Zener diode to provide a stable reference voltage and a Bipolar Junction Transistor (BJT) to act as a current amplifier, boosting the current to supply a load. The Zener diode maintains a constant voltage across its terminals when reverse-biased, and the BJT amplifies the current drawn by the load.  ",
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
    name: " RC low and High pass filter",
    section: "focus",
    category: "alimentation",
    imageUrl:
      "https://superb-caterpillar-664.convex.cloud/api/storage/e6eb4361-e5db-4962-abbe-dc5b0f827e09",
    desc: "An RC low-pass filter allows low-frequency signals to pass through while attenuating high-frequency signals. Conversely, an RC high-pass filter allows high-frequency signals to pass through while attenuating low-frequency signals. Both types of filters are built using resistors and capacitors and are commonly used in electronics and audio applications. ",
  },

  {
    name: "Simple 12 to 24v Boost converter",
    section: "Application",
    category: "converter",
    imageUrl:
      "https://superb-caterpillar-664.convex.cloud/api/storage/a728e816-34ee-4600-86cd-b63564567989",

    desc: "This is a DC-DC boost converter circuit (step-up converter), specifically designed to convert +12V input to +24V output, as seen at the input label VCC +12V and output terminal OUT 24V.",
  },

  {
    name: "Polar to non polar capacitor",
    section: "focus",
    category: "alimentation",
    imageUrl:
      "https://superb-caterpillar-664.convex.cloud/api/storage/d42a2b29-db34-478c-a07e-c73cfac1763b",

    desc: "A non-polar capacitor is a type of capacitor that can be connected in either direction in a circuit without causing damage, unlike polarized capacitors which require a specific polarity. Non-polar capacitors are commonly used in circuits where the voltage is fluctuating, such as in AC circuits or speaker crossover networks. ",
  },
  {
    name: "Common emitter amplifier",
    section: "Main",
    category: "amplifier",
    imageUrl:
      "https://superb-caterpillar-664.convex.cloud/api/storage/e669fe57-265b-4016-828a-5de2a3c0b268",

    desc: "A common emitter amplifier is a type of amplifier that uses a transistor where the emitter is connected to ground, serving as a common point for both the input and output signals. This configuration is a general-purpose voltage amplifier that offers good voltage and current gain, but with a moderate input impedance and a high output impedance. The output signal is inverted, meaning it is 180 degrees out of phase with the input. ",
  },

  {
    name: "Common collector amplifier",
    section: "Main",
    category: "amplifier",
    imageUrl:
      "https://superb-caterpillar-664.convex.cloud/api/storage/5384249e-8ca8-4b34-916c-485ad5b86365",

    desc: "A common collector amplifier, also known as an emitter follower, is a BJT amplifier configuration where the input is applied to the base and the output is taken from the emitter, with the collector acting as the common terminal. This configuration provides high input impedance, low output impedance, and a non-inverting voltage gain of approximately one. It's primarily used as a voltage buffer and for impedance matching. ",
  },
  {
    name: "Boost converter",
    section: "Main",
    category: "converter",
    imageUrl:
      "https://superb-caterpillar-664.convex.cloud/api/storage/5810a52a-217f-404a-b82a-6008128e3245",

    desc: "A boost converter, also known as a step-up converter, is a type of DC-to-DC converter that increases the input voltage to a higher output voltage. It achieves this by storing energy in an inductor during the 'on' phase and then releasing it to the load during the 'off' phase. This process allows the converter to efficiently boost the voltage while simultaneously decreasing the current. ",
  },
  {
    name: "Buck converter",
    section: "Main",
    category: "converter",
    imageUrl:
      "https://superb-caterpillar-664.convex.cloud/api/storage/0f49f08c-21ec-499b-afa3-f39a146b8acf",

    desc: "A buck converter, also called a step-down converter, is a type of DC-to-DC switch-mode power supply. It reduces a higher input voltage to a lower output voltage while also increasing the current at the output. Buck converters are efficient and are widely used in applications like powering microprocessors and communication equipment. They are known for their high efficiency, often exceeding 90%, making them more efficient than linear regulators. ",
  },
  {
    name: "Low power class AB audio amplifier",
    section: "Application",
    category: "amplifier",
    imageUrl:
      "https://superb-caterpillar-664.convex.cloud/api/storage/e6ecb1b8-366d-4eb1-ac35-6a7014227319",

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
  textUpgradeSimple,
  facebookPageLink,
  instagramPageLink,
  threadPageLink,
  WEBSITE_URL,
  schematicsFree,
  PREVIEW_IMG_META,
  priceIdInitial,
  priceId1,
  priceId2,
  priceId3,
  priceId4,
  priceId5,
  priceId6,
  staticsLike,
};

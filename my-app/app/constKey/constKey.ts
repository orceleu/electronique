const appName = "CircuitSkill";
const textUpgrade = "Unlock this feature with a one-time purchase";
const textUpgradeSimple = "Full access required.";
const priceIdInitial = process.env.NEXT_PUBLIC_PRICE_ID_INITIAL;
const priceId1 = process.env.NEXT_PUBLIC_PRICE_ID_1;
const priceId2 = process.env.NEXT_PUBLIC_PRICE_ID_2;
const priceId3 = process.env.NEXT_PUBLIC_PRICE_ID_3;
const priceId4 = process.env.NEXT_PUBLIC_PRICE_ID_4;
const priceId5 = process.env.NEXT_PUBLIC_PRICE_ID_5;
const priceId6 = process.env.NEXT_PUBLIC_PRICE_ID_6;
const staticsLike = "76k+";
const pinterestPageLink = "https://pin.it/6VJz1R61k";

const facebookPageLink =
  "https://www.facebook.com/profile.php?id=100085541012699";
const instagramPageLink =
  "https://www.instagram.com/circuit_skill?igsh=MTEwNDdqcWN2emx2aw==";
const threadPageLink = "https://www.threads.net/@circuit_skill";
const tiktokPageLink = "https://www.tiktok.com/@circuitskill";

const WEBSITE_URL = process.env.NEXT_PUBLIC_SITE_NAME;
const PREVIEW_IMG_META =
  "https://circuitskill.com/logo/capture_schematicPro.png";

const welcomeEmail = `
<div class="email-container" style="font-family: Arial, sans-serif; background-color: #f7f9fc; padding: 20px; color: #333; max-width: 650px; margin: auto;">

  <div class="header" style="text-align: center; background-color: #059669; color: white; padding: 30px 15px; border-radius: 8px;">
    <h1 style="margin: 0;">Welcome to CircuitSkill!</h1>
    <p style="margin: 10px 0 0; color: #ecfdf5;">Learn, simulate, and explore electronics.</p>
  </div>

  <div class="body-content" style="background-color: white; margin-top: 20px; padding: 25px; border-radius: 8px;">

    <h2>Hello, Future Engineer!</h2>

    <p>
      Welcome to <strong>CircuitSkill</strong> — your all-in-one platform
      for learning electronics, exploring real-world circuit designs,
      and experimenting with interactive simulations.
    </p>

    <p>
      Whether you're a beginner or an electronics enthusiast,
      CircuitSkill gives you the tools and resources to understand
      how electronic circuits work.
    </p>

    <h3 style="color: #059669;">Here's what you can explore for free:</h3>

    <ul style="line-height: 1.9; padding-left: 20px;">
      <li><strong>30+ Electronics Calculators:</strong> Calculate circuit parameters, analyze filters, and solve common electronics problems.</li>
      <li><strong>3+ Hours of Video Courses:</strong> Learn electronics fundamentals, components, and essential engineering concepts through structured lessons.</li>
      <li><strong>Free Schematic Previews:</strong> Explore a selection of practical electronic circuit diagrams.</li>
    </ul>

    <h3 style="color: #059669;">Unlock the Complete CircuitSkill Experience</h3>

    <p>
      Get access to a complete collection of resources and interactive
      tools designed to help you move from theory to practical electronics.
    </p>

    <ul style="line-height: 1.9; padding-left: 20px;">
      <li><strong>200+ Electronic Schematics:</strong> Explore a growing library of carefully organized circuit diagrams.</li>
      <li><strong>Analog Circuit Simulator:</strong> Experiment with RC and LC circuits, operational amplifiers (Op-Amps), and other analog electronics.</li>
      <li><strong>Digital Electronics Simulator:</strong> Explore binary counters, logic gates, half adders, full adders, and digital circuits.</li>
      <li><strong>Microcontroller Simulator:</strong> Experiment with Arduino, ESP32, and other microcontroller-based projects.</li>
      <li><strong>6 Downloadable eBooks:</strong> Deepen your electronics knowledge with practical learning resources.</li>
      <li><strong>ChatGPT Integration:</strong> Send questions and learning content to ChatGPT for additional explanations and clarification.</li>
    </ul>

    <p>
      Everything you need to understand circuits, experiment with
      electronics, and develop practical engineering skills is in one place.
    </p>

    <div style="text-align: center; margin-top: 30px;">
      <a href="https://circuitskill.com/overview"
         style="background-color: #059669; color: white; padding: 15px 28px; border-radius: 8px; text-decoration: none; font-weight: bold; display: inline-block;">
         Explore CircuitSkill
      </a>
    </div>

    <p style="margin-top: 25px;">
      Happy learning and experimenting!<br>
      <strong>The CircuitSkill Team</strong>
    </p>

  </div>

  <div class="footer" style="text-align: center; margin-top: 25px; font-size: 12px; color: #777;">
    &copy; 2026 CircuitSkill. All rights reserved.<br>
    Questions? Contact us at
    <a href="mailto:orceleu@gmail.com" style="color: #059669; text-decoration: none;">
      support@circuitskill.com
    </a>
  </div>

</div>`;

const emailPremiumConfirmation = `
<div class="email-container" style="font-family: Arial, sans-serif; background-color: #f7f9fc; padding: 20px; color: #333; max-width: 650px; margin: auto;">

  <div class="header" style="text-align: center; background-color: #059669; color: white; padding: 30px 15px; border-radius: 8px;">
    <h1 style="margin: 0;">Your Premium Access Is Active!</h1>
    <p style="margin: 10px 0 0; color: #ecfdf5;">Welcome to the complete CircuitSkill experience.</p>
  </div>

  <div class="body-content" style="background-color: white; margin-top: 20px; padding: 25px; border-radius: 8px;">

    <h2>Congratulations, Engineer  🎉!</h2>

    <p>
      Your payment was successful, and your
      <strong>CircuitSkill Premium access is now active.</strong>
    </p>

    <p>
      You've unlocked a complete collection of electronic schematics,
      interactive simulators, educational resources, and practical
      engineering tools.
    </p>

    <h3 style="color: #059669;">Here's everything included in your Premium access:</h3>

    <ul style="line-height: 1.9; padding-left: 20px;">

      <li>
        <strong>200+ Electronic Schematics:</strong>
        Access the complete schematic library and explore practical
        electronic circuit designs.
      </li>

      <li>
        <strong>Analog Circuit Simulator:</strong>
        Experiment with RC and LC circuits, operational amplifiers
        (Op-Amps), filters, and other analog circuit configurations.
      </li>

      <li>
        <strong>Digital Electronics Simulator:</strong>
        Build and explore logic gates, binary counters, half adders,
        full adders, and other digital logic circuits.
      </li>

      <li>
        <strong>Microcontroller Simulator:</strong>
        Experiment with Arduino, ESP32, and microcontroller-based
        electronic projects.
      </li>

      <li>
        <strong>6 Downloadable eBooks:</strong>
        Access practical educational resources to strengthen your
        electronics knowledge.
      </li>
      <li>
        <strong>ChatGPT Integration:</strong>
        Send your questions and learning materials to ChatGPT
        for additional explanations, technical clarification,
        and deeper understanding.
      </li>

    </ul>

    <div style="background-color: #ecfdf5; padding: 18px; border-radius: 8px; margin-top: 25px;">
      <h3 style="color: #047857; margin-top: 0;">Your Electronics Learning Toolkit Is Ready</h3>
      <p style="margin-bottom: 0;">
        Move beyond theory. Explore real circuits, experiment with
        simulations, understand electronic components, and develop
        practical engineering skills at your own pace.
      </p>
    </div>

    <div style="text-align: center; margin-top: 30px;">

      <a href="https://circuitskill.com/overview"
         style="background-color: #059669; color: white; padding: 15px 28px; border-radius: 8px; text-decoration: none; font-weight: bold; display: inline-block;">
         Access Your Premium Dashboard
      </a>

      <br><br>

      <a href="https://circuitskill.com/schematics"
         style="color: #059669; font-weight: 600; text-decoration: underline;">
         Explore the Schematic Library →
      </a>

      <br><br>

      <a href="https://circuitskill.com/calculators"
         style="color: #059669; font-weight: 600; text-decoration: underline;">
         Explore Electronics Calculators →
      </a>

    </div>

    <p style="margin-top: 30px;">
      Thank you for choosing CircuitSkill.<br>
      <strong>The CircuitSkill Team</strong>
    </p>

  </div>

  <div class="footer" style="text-align: center; margin-top: 25px; font-size: 12px; color: #777;">
    &copy; 2026 CircuitSkill. All rights reserved.<br>
    Need help? Contact us at
    <a href="mailto:orceleu@gmail.com" style="color: #059669; text-decoration: none;">
      support@circuitskill.com
    </a>
  </div>

</div>
`;

const calc_wrapper =
  "border p-2 md:p-6 max-w-md mx-auto bg-white shadow-md rounded-md ";
const calc_h_3_title = "text-xl font-medium mt-6 mb-2 text-center";

const grid_container = "grid grid-cols-1 md:grid-cols-2 gap-10 mt-[90px]";
const text_container =
  "mx-auto max-w-4xl p-2 text-gray-700 leading-relaxed break-words";
const h_1 = "text-4xl font-bold mb-6 text-center mt-5";
const h_2 = "text-3xl font-semibold mt-8 mb-4 border-b-2 pb-1 text-gray-800";
const h_3 = "text-xl font-medium mt-6 mb-2";
const paragraph_bar = "mb-4 pl-4 border-l-4 border-gray-300";
const paragraph = "mb-6";
const paragraph2 = "mb-8";
const formula = "text-xl p-3 bg-white rounded-md";
const schematicsFree = [
  {
    name: "Voltage divider",
    section: "Main",
    category: "alimentation",
    imageUrl:
      "https://superb-caterpillar-664.convex.cloud/api/storage/d9821382-6c01-47f6-b34a-794c8272ab7b",
    desc: "A voltage divider is a passive linear circuit used to create a lower voltage from a higher input voltage. It typically consists of two resistors in series, where the output voltage is taken from the junction between them. The ratio of the output voltage to the input voltage is determined by the ratio of the resistances of the two resistors. ",
  },
  {
    name: "Half wave rectifier",
    section: "Main",
    category: "alimentation",
    imageUrl:
      "https://superb-caterpillar-664.convex.cloud/api/storage/5c2cfb31-9cc1-4a7a-bf34-47b86c2431e3",
    desc: "A half-wave rectifier is an electronic circuit that converts alternating current (AC) into direct current (DC) by allowing only one half of the AC signal (positive or negative) to pass through. In short:It uses a single diode.It only lets half of the AC waveform through (e.g., the positive half).It's simple but inefficient, as half of the energy is lost.",
  },
  {
    name: "Full wave rectifier",
    section: "Main",
    category: "alimentation",
    imageUrl:
      "https://superb-caterpillar-664.convex.cloud/api/storage/beadd978-ccdc-42e2-ac45-60e763ff4d27",
    desc: "A full-wave rectifier is an electronic circuit that converts alternating current (AC) into direct current (DC) by using both halves of the AC waveform (positive and negative). In short: It uses four diodes arranged in a bridge configuration. It inverts the negative half of the AC signal, so both halves become positive. It’s more efficient than a half-wave rectifier because it utilizes the entire AC cycle. The output is pulsating DC, which can be smoothed using capacitors",
  },

  {
    name: "Current regulator",
    section: "Main",
    category: "alimentation",
    imageUrl:
      "https://superb-caterpillar-664.convex.cloud/api/storage/ead3e364-502f-4a3e-a20f-682e469616cb",
    desc: "A current regulator is a circuit that provides a constant current regardless of changes in the input voltage or load current.",
  },
  {
    name: "Astable multivibrator",
    section: "Application",
    category: "oscillator",
    imageUrl:
      "https://superb-caterpillar-664.convex.cloud/api/storage/bc708d20-8d21-4da0-ba2c-e2160bf8b633",
    desc: "Astable Multivibrators are free running oscillators which oscillate between two states continually producing two square wave output waveforms.",
  },
  {
    name: " Dual output power supply",
    section: "Application",
    category: "alimentation",
    imageUrl:
      "https://superb-caterpillar-664.convex.cloud/api/storage/90237398-aede-49ef-bc2b-8d1eeac63a43",
    desc: "Dual power supplies are circuits that generate two different output voltages from a single input source. There are numerous types and configurations possible. The most common configuration provides two different positive DC voltage outputs or two equal magnitude and opposite polarity DC voltage outputs",
  },

  {
    name: "Lm317 Adjustable voltage  regulator",
    section: "focus",
    category: "alimentation",
    imageUrl:
      "https://superb-caterpillar-664.convex.cloud/api/storage/ddf4e180-e4a0-4104-b9d0-924c1b1db862",
    desc: "The LM317 is an adjustable three-pin, positive-voltage regulator capable of supplying more than 1.5A over an output voltage range of 1.25V to 27V",
  },
  {
    name: "Inverting amplifier",
    section: "Main",
    category: "amplifier",
    imageUrl:
      "https://superb-caterpillar-664.convex.cloud/api/storage/b739b7dd-35ab-41a7-b206-44a46ea1cb89",
    desc: "An inverting amplifier is a type of operational amplifier (op-amp) circuit that inverts the polarity of the input signal while amplifying it. The output voltage is 180 degrees out of phase with the input voltage. The gain of an inverting amplifier is determined by the ratio of the feedback resistor to the input resistor.  ",
  },

  {
    name: "Non Inverting amplifier",
    section: "Main",
    category: "amplifier",
    imageUrl:
      "https://superb-caterpillar-664.convex.cloud/api/storage/73189469-4d96-4d3c-89c3-2e414a6b40f0",
    desc: "A non-inverting amplifier is an electronic circuit that amplifies a signal without inverting it, meaning the output signal's polarity remains the same as the input signal's polarity. This type of amplifier is commonly used with operational amplifiers (op-amps) and is characterized by a high input impedance and a positive gain. ",
  },
  {
    name: "Transistor - zener voltage regulator",
    section: "Main",
    category: "alimentation",
    imageUrl:
      "https://superb-caterpillar-664.convex.cloud/api/storage/0b8cb603-643d-4971-9ecc-a67a8cd390f7",
    desc: "A BJT Zener voltage regulator is a circuit that uses a Zener diode to provide a stable reference voltage and a Bipolar Junction Transistor (BJT) to act as a current amplifier, boosting the current to supply a load. The Zener diode maintains a constant voltage across its terminals when reverse-biased, and the BJT amplifies the current drawn by the load.  ",
  },

  {
    name: " Bjt led driven",
    section: "Main",
    category: "led",
    imageUrl:
      "https://superb-caterpillar-664.convex.cloud/api/storage/440b820c-ae42-41f0-8deb-a523f68e4e06",
    desc: "Example of bipolar (BJT) N-channel (NPN) transistor used as a current-driven switching device to turn on an LED.",
  },

  {
    name: " RC low and High pass filter",
    section: "focus",
    category: "alimentation",
    imageUrl:
      "https://superb-caterpillar-664.convex.cloud/api/storage/98583bc6-ea60-41f5-9cc2-775755e96760",
    desc: "An RC low-pass filter allows low-frequency signals to pass through while attenuating high-frequency signals. Conversely, an RC high-pass filter allows high-frequency signals to pass through while attenuating low-frequency signals. Both types of filters are built using resistors and capacitors and are commonly used in electronics and audio applications. ",
  },

  {
    name: "Polar to non polar capacitor",
    section: "focus",
    category: "alimentation",
    imageUrl:
      "https://superb-caterpillar-664.convex.cloud/api/storage/daded115-958f-44c6-b266-bd03a28fd13a",

    desc: "A non-polar capacitor is a type of capacitor that can be connected in either direction in a circuit without causing damage, unlike polarized capacitors which require a specific polarity. Non-polar capacitors are commonly used in circuits where the voltage is fluctuating, such as in AC circuits or speaker crossover networks. ",
  },
  {
    name: "Common emitter amplifier",
    section: "Main",
    category: "amplifier",
    imageUrl:
      "https://superb-caterpillar-664.convex.cloud/api/storage/7769d603-98cc-477b-8874-e8b990850fcf",

    desc: "A common emitter amplifier is a type of amplifier that uses a transistor where the emitter is connected to ground, serving as a common point for both the input and output signals. This configuration is a general-purpose voltage amplifier that offers good voltage and current gain, but with a moderate input impedance and a high output impedance. The output signal is inverted, meaning it is 180 degrees out of phase with the input. ",
  },

  {
    name: "Common collector amplifier",
    section: "Main",
    category: "amplifier",
    imageUrl:
      "https://superb-caterpillar-664.convex.cloud/api/storage/36219b02-994b-452d-9cf7-ccfabb1057c6",

    desc: "A common collector amplifier, also known as an emitter follower, is a BJT amplifier configuration where the input is applied to the base and the output is taken from the emitter, with the collector acting as the common terminal. This configuration provides high input impedance, low output impedance, and a non-inverting voltage gain of approximately one. It's primarily used as a voltage buffer and for impedance matching. ",
  },
  {
    name: "Simple inverter circuit.",
    section: "Application",
    category: "converter",
    imageUrl:
      "https://superb-caterpillar-664.convex.cloud/api/storage/379f476c-0f29-4ad9-80e5-4f0f7e2bdbf8",
    desc: "This schematic is a simple inverter circuit that converts a 12V DC input into an AC output around 120V, using a pair of transistors, MOSFETs, and a transformer. ",
  },
  {
    name: "Boost converter",
    section: "Main",
    category: "converter",
    imageUrl:
      "https://superb-caterpillar-664.convex.cloud/api/storage/57ae32c8-a821-45ed-bd26-790c6897cd31",

    desc: "A boost converter, also known as a step-up converter, is a type of DC-to-DC converter that increases the input voltage to a higher output voltage. It achieves this by storing energy in an inductor during the 'on' phase and then releasing it to the load during the 'off' phase. This process allows the converter to efficiently boost the voltage while simultaneously decreasing the current. ",
  },
  {
    name: "Buck converter",
    section: "Main",
    category: "converter",
    imageUrl:
      "https://superb-caterpillar-664.convex.cloud/api/storage/d230e701-3b3f-41fc-9c2c-ca1a1d689943",

    desc: "A buck converter, also called a step-down converter, is a type of DC-to-DC switch-mode power supply. It reduces a higher input voltage to a lower output voltage while also increasing the current at the output. Buck converters are efficient and are widely used in applications like powering microprocessors and communication equipment. They are known for their high efficiency, often exceeding 90%, making them more efficient than linear regulators. ",
  },
  {
    name: "Low power class AB audio amplifier",
    section: "Application",
    category: "amplifier",
    imageUrl:
      "https://superb-caterpillar-664.convex.cloud/api/storage/3d6ce612-745a-4d70-9896-3c3c8805d32b",

    desc: "This is a simple class AB transistor audio amplifier capable of delivering a few hundred milliwatts.",
  },
  {
    name: "Proximity sensor.",
    section: "Application",
    category: "detector",
    imageUrl:
      "https://superb-caterpillar-664.convex.cloud/api/storage/9eb23290-4420-4617-b118-fa3ebc115007",
    desc: "This schematic represents a simple IR proximity sensor with lm358 OP amp.",
  },
  {
    name: "Simple heat sensor",
    section: "Application",
    category: "detector",
    imageUrl:
      "https://superb-caterpillar-664.convex.cloud/api/storage/3469b55d-2923-4d5c-ba3c-0e96618d98c1",
    desc: "This is a schematic of a temperature detector. The LED turns on when the temperature exceeds a threshold, which can be adjusted using the potentiometer R2.",
  },
  {
    name: " LED sequencer",
    section: "Application",
    category: "led",
    imageUrl:
      "https://superb-caterpillar-664.convex.cloud/api/storage/2fd53ba7-fcea-4239-950c-770078716bfd",
    desc: "A LED chaser (also known as a LED sequencer or running light) is an electronic circuit that makes LEDs turn on one after another in sequence, creating a moving light effect.",
  },
];

export {
  calc_h_3_title,
  calc_wrapper,
  formula,
  emailPremiumConfirmation,
  welcomeEmail,
  paragraph_bar,
  h_3,
  paragraph2,
  paragraph,
  text_container,
  h_2,
  h_1,
  grid_container,
  appName,
  pinterestPageLink,
  textUpgrade,
  textUpgradeSimple,
  facebookPageLink,
  instagramPageLink,
  threadPageLink,
  tiktokPageLink,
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

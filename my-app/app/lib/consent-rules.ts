// Shared by the browser and the server: no browser API here.

export const CONSENT_COOKIE = "cs_consent";
/** Change it to ask everyone again (new tracker, new purpose). */
const VERSION = "1";

export type Choice = { analytics: boolean; marketing: boolean };

/** EEA, United Kingdom, Switzerland, and territories with their own code. */
const CONSENT_COUNTRIES = new Set(
  (
    "AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE " +
    "IS LI NO GB CH " +
    "AX GF GP MQ RE YT MF GI GG JE IM"
  ).split(" "),
);

/** Unknown country: ask, to be on the safe side. */
export const consentRequired = (country: string | null | undefined) =>
  !country || CONSENT_COUNTRIES.has(country.toUpperCase());

export const serializeChoice = (c: Choice) =>
  `${VERSION}.${c.analytics ? 1 : 0}.${c.marketing ? 1 : 0}`;

export function parseChoice(value: string | null | undefined): Choice | null {
  const match = /^(\w+)\.([01])\.([01])$/.exec(value ?? "");
  if (!match || match[1] !== VERSION) return null;
  return { analytics: match[2] === "1", marketing: match[3] === "1" };
}

/** A saved choice always wins, even outside Europe. */
export const marketingAllowed = (
  cookie: string | null | undefined,
  country: string | null | undefined,
) => parseChoice(cookie)?.marketing ?? !consentRequired(country);

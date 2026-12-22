const PREFIXES = {
  MTN: "0703 0704 0706 0707 0803 0806 0810 0813 0814 0816 0903 0906 0913 0916",
  Airtel: "0701 0708 0802 0808 0812 0901 0902 0904 0907 0911 0912",
  Glo: "0705 0805 0807 0811 0815 0905 0915",
  "9mobile": "0809 0817 0818 0908 0909",
};
const NETWORKS = new Map(
  Object.entries(PREFIXES).flatMap(([name, list]) => list.split(" ").map((prefix) => [prefix, name])),
);

/** Reads a mobile number in any common form. Gives null when it is not one. */
export function parse(input) {
  if (typeof input !== "string") return null;
  const text = input.trim();
  // Only the marks people use to space numbers out. Letters mean it is something else.
  if (!/^\+?[\d\s().-]+$/.test(text)) return null;
  let digits = text.replace(/\D/g, "");
  if (text.startsWith("+") && !digits.startsWith("234")) return null;
  // Covers +234 (0) 803, 00234 803, 234803, 0803 and 803.
  digits = digits.replace(/^(?:00)?234/, "").replace(/^0/, "");
  if (!/^(?:70|80|81|90|91)\d{8}$/.test(digits)) return null;
  const local = `0${digits}`;
  return {
    e164: `+234${digits}`,
    local,
    pretty: `${local.slice(0, 4)} ${local.slice(4, 7)} ${local.slice(7)}`,
    network: NETWORKS.get(local.slice(0, 4)) ?? null,
  };
}

export function isValid(input) {
  return parse(input) !== null;
}

/** The form to store and to send to SMS and WhatsApp services. Gives null when it is not valid. */
export function toE164(input) {
  return parse(input)?.e164 ?? null;
}

/** True when both are valid and are the same number, however they were typed. */
export function isSame(a, b) {
  const first = toE164(a);
  return first !== null && first === toE164(b);
}

/** Hides the middle, such as 0803 *** 5678. */
export function mask(input) {
  const phone = parse(input);
  return phone && `${phone.local.slice(0, 4)} *** ${phone.local.slice(7)}`;
}

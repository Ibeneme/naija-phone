export type Network = "MTN" | "Airtel" | "Glo" | "9mobile";
export interface Phone {
  /** Such as "+2348031234567". Store this one. */
  e164: string;
  /** Such as "08031234567". */
  local: string;
  /** Such as "0803 123 4567". */
  pretty: string;
  /** The network the prefix was given to. The owner may have moved since. */
  network: Network | null;
}
/** Reads a mobile number in any common form. Gives null when it is not one. */
export function parse(input: string): Phone | null;
export function isValid(input: string): boolean;
/** The form to store and to send to SMS and WhatsApp services. */
export function toE164(input: string): string | null;
/** True when both are valid and are the same number, however they were typed. */
export function isSame(a: string, b: string): boolean;
/** Hides the middle, such as "0803 *** 4567". */
export function mask(input: string): string | null;

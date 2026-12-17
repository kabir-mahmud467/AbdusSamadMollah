const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"] as const;

/** ইংরেজি অঙ্ককে বাংলা অঙ্কে বদলায়: 2026 → ২০২৬ */
export function toBn(value: number | string): string {
  return String(value).replace(/\d/g, (digit) => BN_DIGITS[Number(digit)]);
}

/** বাংলা অঙ্ককে ইংরেজি অঙ্কে বদলায়: ২০২৬ → 2026 */
export function toEnDigits(value: string): string {
  return value.replace(/[০-৯]/g, (digit) => String(BN_DIGITS.indexOf(digit as (typeof BN_DIGITS)[number])));
}

/** বড় সংখ্যায় কমা বসিয়ে বাংলা অঙ্কে দেখায়: 75325 → ৭৫,৩২৫ */
export function formatBnNumber(value: number): string {
  return toBn(new Intl.NumberFormat("en-IN").format(value));
}

export type Lang = "fr" | "en";
export type L = { fr: string; en: string };
export const b = (fr: string, en: string): L => ({ fr, en });

/** Localise a number-ish string written in French style ("2,96 %", "17,37 M£", "779 425"). */
export const num = (v: string, lang: Lang) => {
  if (lang === "fr") return v;
  return v
    .replace(/(\d+(?:,\d+)?) Md\$/g, "$$$1bn")
    .replace(/(\d+(?:,\d+)?) M£/g, "£$1M")
    .replace(/(\d) (\d{3})/g, "$1,$2")
    .replace(/(\d),(\d{1,2})(?!\d)/g, "$1.$2")
    .replace(/ %/g, "%")
    .replace(/ p\.$/, " pages");
};

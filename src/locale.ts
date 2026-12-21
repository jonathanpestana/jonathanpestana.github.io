export const english = document.documentElement.lang === "en";
export const local = (pt: string, en: string) => (english ? en : pt);
export const base = local("/", "/en/");

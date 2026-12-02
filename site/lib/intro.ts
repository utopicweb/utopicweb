import { languagePaths } from "./language";

export const introSessionKey = "utopic:intro-seen";

export const introBootstrap = `(() => {
  try {
    const pathname = location.pathname;
    const path = pathname.endsWith("/") ? pathname.slice(0, -1) || "/" : pathname;
    const navigationType = performance.getEntriesByType("navigation")[0]?.type;
    if (!${JSON.stringify(Object.values(languagePaths))}.includes(path)
      || matchMedia("(prefers-reduced-motion: reduce)").matches
      || navigationType === "back_forward"
      || (navigationType !== "reload" && (location.hash || sessionStorage.getItem(${JSON.stringify(introSessionKey)})))) return;
    const root = document.documentElement;
    root.dataset.utopicIntro = "pending";
    setTimeout(() => {
      if (root.dataset.utopicIntro === "pending") delete root.dataset.utopicIntro;
    }, 3000);
  } catch {}
})();`;

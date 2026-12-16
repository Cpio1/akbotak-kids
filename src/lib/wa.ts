import { site } from "./site";

/** Ссылка WhatsApp с готовым приветствием на выбранном языке */
export const waLink = (message?: string) => (message ? `${site.whatsapp}?text=${encodeURIComponent(message)}` : site.whatsapp);

/** tel: link for a phone number in international format. */
export function telHref(e164: string): string {
  return `tel:${e164}`;
}

/** WhatsApp click-to-chat link (the number must contain digits only). */
export function whatsAppHref(e164: string): string {
  return `https://wa.me/${e164.replace(/\D/g, "")}`;
}

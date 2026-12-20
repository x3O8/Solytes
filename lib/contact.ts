export const WHATSAPP_NUMBER = '917561028248';
export const PHONE_NUMBER = '+917561028248';

export function buildWhatsAppHref(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

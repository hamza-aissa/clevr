export const whatsappNumber = '21628762120';

// wa.me addresses become unreliable when they are very long: the text is cut first.
export function getWhatsappHref(text) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text.slice(0, 1200))}`;
}

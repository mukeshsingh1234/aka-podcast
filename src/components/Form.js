import { CONTACT } from "../data.js";

/*
  How forms are delivered (decided by CONTACT in data.js):
  1. formEndpoint (Formspree/Getform) set -> POST straight to it
  2. whatsapp number set                  -> opens WhatsApp with a prefilled message
  3. email set                            -> opens the visitor's email app
  4. nothing set                          -> returns false (page points the visitor to YouTube)
*/
export async function submitForm(subject, data) {
  const lines = Object.entries(data)
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");

  if (CONTACT.formEndpoint) {
    const res = await fetch(CONTACT.formEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ _subject: subject, ...data }),
    });
    if (!res.ok) throw new Error("Form submission failed");
    return "sent";
  }
  if (CONTACT.whatsapp) {
    window.open(`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(`*${subject}*\n\n${lines}`)}`, "_blank");
    return "whatsapp";
  }
  if (CONTACT.email) {
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines)}`;
    return "email";
  }
  return false;
}

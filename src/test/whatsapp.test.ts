import { describe, expect, it } from "vitest";
import {
  buildContactMessage,
  buildWhatsAppUrl,
  WHATSAPP_NUMBER,
  whatsappMessages,
} from "@/lib/site";

describe("WhatsApp integration", () => {
  it("uses the official Villa Park number and encodes the reservation message", () => {
    const url = buildWhatsAppUrl(whatsappMessages.reservation);
    expect(url).toBe(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessages.reservation)}`,
    );
    expect(url).toContain("5547991700342");
    expect(decodeURIComponent(url.split("?text=")[1] ?? "")).toContain(
      "Quais horários estão disponíveis?",
    );
  });

  it("includes name, interest and optional message in the contact conversation", () => {
    const message = buildContactMessage(
      " Ana ",
      "Informações sobre aulas",
      " Quero começar em janeiro. ",
    );
    expect(message).toBe(
      "Olá! Vim pelo site da Villa Park.\nMeu nome é Ana.\nTenho interesse em: Informações sobre aulas.\nQuero começar em janeiro.",
    );
  });

  it("omits an empty optional message without adding a blank line", () => {
    const message = buildContactMessage("Ana", "Reservar uma quadra", "   ");
    expect(message).toBe(
      "Olá! Vim pelo site da Villa Park.\nMeu nome é Ana.\nTenho interesse em: Reservar uma quadra.",
    );
  });
});

import { useState, type FormEvent } from "react";
import { buildContactMessage, buildWhatsAppUrl, contactInterests } from "@/lib/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

type FormErrors = { name?: string; interest?: string };

export function ContactForm() {
  const [name, setName] = useState("");
  const [interest, setInterest] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: FormErrors = {};
    if (!name.trim()) nextErrors.name = "Digite seu nome para continuar.";
    if (!interest) nextErrors.interest = "Selecione o que você procura.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const text = buildContactMessage(name, interest, message);
    window.open(buildWhatsAppUrl(text), "_blank", "noopener,noreferrer");
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="contact-heading">
        <h2>VAMOS JOGAR?</h2>
        <p>
          Quer reservar uma quadra, começar a jogar ou saber mais sobre a Villa? Mande uma mensagem
          pra gente.
        </p>
      </div>

      <div className="form-field">
        <label htmlFor="contact-name">Seu nome</label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Como podemos chamar você?"
          value={name}
          onChange={(event) => {
            setName(event.target.value);
            setErrors((current) => {
              const next = { ...current };
              delete next.name;
              return next;
            });
          }}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
          required
        />
        {errors.name && (
          <span className="field-error" id="contact-name-error" role="alert">
            {errors.name}
          </span>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="contact-interest">O que você procura?</label>
        <select
          id="contact-interest"
          name="interest"
          value={interest}
          onChange={(event) => {
            setInterest(event.target.value);
            setErrors((current) => {
              const next = { ...current };
              delete next.interest;
              return next;
            });
          }}
          aria-invalid={Boolean(errors.interest)}
          aria-describedby={errors.interest ? "contact-interest-error" : undefined}
          required
        >
          <option value="" disabled>
            Selecione uma opção
          </option>
          {contactInterests.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {errors.interest && (
          <span className="field-error" id="contact-interest-error" role="alert">
            {errors.interest}
          </span>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="contact-message">Sua mensagem</label>
        <textarea
          id="contact-message"
          name="message"
          rows={3}
          placeholder="Conte pra gente o que você gostaria de saber."
          value={message}
          onChange={(event) => setMessage(event.target.value)}
        />
      </div>

      <button className="button button-dark form-submit" type="submit">
        <WhatsAppIcon className="button-icon" />
        Enviar pelo WhatsApp
      </button>
      <p className="form-note">Você será direcionado ao WhatsApp da Villa Park.</p>
    </form>
  );
}

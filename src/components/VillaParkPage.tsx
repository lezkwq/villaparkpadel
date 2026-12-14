import { useEffect, useRef, useState } from "react";
import { ContactForm } from "./ContactForm";
import { Header } from "./Header";
import { WhatsAppIcon } from "./WhatsAppIcon";
import {
  activityItems,
  buildWhatsAppUrl,
  instagramUrl,
  mapsUrl,
  whatsappMessages,
} from "@/lib/site";

const tickerText = "RESERVE SUA QUADRA   •   RIO DO SUL   •   3 QUADRAS CLIMATIZADAS   •";

export function VillaParkPage() {
  const heroRef = useRef<HTMLElement>(null);
  const [showMobileCta, setShowMobileCta] = useState(false);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setShowMobileCta(!entry.isIntersecting);
      },
      { threshold: 0 },
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Header />
      <main>
        <section className="hero" id="inicio" ref={heroRef} aria-labelledby="hero-title">
          <picture className="hero-picture">
            <source media="(min-width: 768px)" srcSet="/images/herodesktop.jpg" />
            <img
              src="/images/heromobile.jpg"
              width="941"
              height="1672"
              alt="Quadra de padel verde com rede iluminada pelo sol"
              fetchPriority="high"
            />
          </picture>
          <div className="hero-shade" aria-hidden="true" />
          <div className="hero-content">
            <h1 id="hero-title">
              VILLA PARK PADEL<span className="accent-dot">.</span>
            </h1>
            <p>Seu lugar para jogar padel em Rio do Sul.</p>
            <div className="hero-actions">
              <a className="button button-outline-light" href="#clube">
                Conheça o clube
              </a>
              <a
                className="button button-yellow"
                href={buildWhatsAppUrl(whatsappMessages.reservation)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Reservar quadra
              </a>
            </div>
          </div>
        </section>

        <div
          className="ticker"
          aria-label="Reserve sua quadra em Rio do Sul. Três quadras climatizadas."
        >
          <div className="ticker-track" aria-hidden="true">
            {[0, 1].map((group) => (
              <div className="ticker-group" key={group}>
                {[0, 1, 2].map((item) => (
                  <span key={item}>{tickerText}</span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <section className="reservations" id="clube" aria-labelledby="reservations-title">
          <div className="reservations-copy">
            <div>
              <p className="eyebrow">SUA PRÓXIMA PARTIDA</p>
              <h2 id="reservations-title">BORA PRA QUADRA?</h2>
              <p className="section-text">
                Chame sua dupla, reúna os amigos e venha jogar na Villa Park. São três quadras
                oficiais climatizadas, com estacionamento privativo, bem aqui em Rio do Sul.
              </p>
              <p className="section-text">
                Escolha um horário e fale com nossa equipe para reservar.
              </p>
              <div className="section-actions">
                <a
                  className="button button-dark"
                  href={buildWhatsAppUrl(whatsappMessages.availability)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Consultar horários
                </a>
                <a
                  className="button button-outline-dark"
                  href={buildWhatsAppUrl(whatsappMessages.learn)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Quero aprender padel
                </a>
              </div>
            </div>
          </div>
          <div className="reservations-image">
            <img
              src="/images/reservas.jpg"
              width="1152"
              height="1440"
              loading="lazy"
              decoding="async"
              alt="Bolas amarelas e raquete de padel sobre uma quadra verde"
            />
          </div>
        </section>

        <section className="location" id="localizacao" aria-labelledby="location-title">
          <div className="section-shell">
            <div className="location-grid">
              <div className="location-intro">
                <h2 id="location-title">
                  VEM PRA VILLA<span className="accent-dot">.</span>
                </h2>
                <p>
                  Sua próxima partida começa na Rua Dom Bosco. Venha conhecer nossas quadras e jogar
                  com a gente em Rio do Sul.
                </p>
                <a
                  className="button button-outline-light"
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Como chegar
                </a>
              </div>
              <div className="location-detail">
                <h3>Onde estamos</h3>
                <address>
                  Rua Dom Bosco, 411
                  <br />
                  Rio do Sul, SC
                  <br />
                  89160-135
                </address>
              </div>
              <div className="location-detail">
                <h3>Horários</h3>
                <p>
                  <strong>Segunda a sexta</strong>
                  <br />
                  Das 7h às 23h
                </p>
                <p className="location-note">
                  Fale com nossa equipe para consultar os horários do fim de semana.
                </p>
              </div>
            </div>
            <div className="map-frame">
              <iframe
                title="Mapa da Villa Park Padel em Rio do Sul"
                src="https://www.google.com/maps?q=-27.2129163,-49.6404982&z=17&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </section>

        <section className="activities" id="aulas" aria-labelledby="activities-title">
          <div className="section-shell">
            <div className="activities-heading">
              <h2 id="activities-title">
                TEM LUGAR PRA VOCÊ AQUI<span className="accent-dot">.</span>
              </h2>
              <p>Da primeira aula à próxima competição, encontre seu espaço dentro da quadra.</p>
            </div>
            <div className="activities-grid">
              {activityItems.map((item) => (
                <article className="activity" key={item.title}>
                  <div className="activity-image">
                    <img
                      src={item.image}
                      width="1104"
                      height="1472"
                      loading="lazy"
                      decoding="async"
                      alt={item.alt}
                    />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <a
                    href={buildWhatsAppUrl(item.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {item.action}
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact" id="contato" aria-label="Contato com a Villa Park Padel">
          <div className="contact-inner">
            <div className="contact-photo">
              <img
                src="/images/contato.jpg"
                width="1024"
                height="1024"
                loading="lazy"
                decoding="async"
                alt="Vista elevada ilustrativa de uma partida em quadra de padel"
              />
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-monument" aria-label="Villa Park Padel">
          <span>VILLA PARK </span>
          <span>
            PADEL<span className="accent-dot">.</span>
          </span>
        </div>
        <div className="footer-grid">
          <div className="footer-column footer-about">
            <h2>Villa Park Padel</h2>
            <p>Três quadras oficiais climatizadas para você jogar padel em Rio do Sul.</p>
          </div>
          <div className="footer-column">
            <h2>Localização</h2>
            <address>
              Rua Dom Bosco, 411
              <br />
              Rio do Sul, SC
              <br />
              89160-135
            </address>
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer">
              Como chegar
            </a>
          </div>
          <div className="footer-column">
            <h2>Contato</h2>
            <a
              href={buildWhatsAppUrl(whatsappMessages.general)}
              target="_blank"
              rel="noopener noreferrer"
            >
              (47) 99170 0342
            </a>
            <a
              href={buildWhatsAppUrl(whatsappMessages.general)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Fale pelo WhatsApp
            </a>
          </div>
          <div className="footer-column">
            <h2>Acompanhe a Villa</h2>
            <a href={instagramUrl} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
            <a
              href={buildWhatsAppUrl(whatsappMessages.community)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Comunidade de jogadores
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          © {new Date().getFullYear()} Villa Park Padel. Todos os direitos reservados.
        </div>
      </footer>

      <a
        className="desktop-whatsapp"
        href={buildWhatsAppUrl(whatsappMessages.general)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar com a Villa Park Padel pelo WhatsApp"
      >
        <WhatsAppIcon />
      </a>

      <div
        className={`mobile-cta${showMobileCta ? " mobile-cta-visible" : ""}`}
        aria-hidden={!showMobileCta}
      >
        <a
          href={buildWhatsAppUrl(whatsappMessages.reservation)}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={showMobileCta ? 0 : -1}
        >
          <WhatsAppIcon />
          Reservar quadra
        </a>
      </div>
    </>
  );
}

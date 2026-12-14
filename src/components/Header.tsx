import { useEffect, useRef, useState } from "react";
import { buildWhatsAppUrl, whatsappMessages } from "@/lib/site";

const navigation = [
  { label: "O clube", href: "#clube" },
  { label: "Localização", href: "#localizacao" },
  { label: "Aulas", href: "#aulas" },
  { label: "Contato", href: "#contato" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      ref={headerRef}
      className={`site-header${scrolled || menuOpen ? " site-header-solid" : ""}`}
    >
      <div className="header-inner">
        <a
          href="#inicio"
          className="header-logo"
          aria-label="Villa Park Padel, voltar ao início"
          onClick={closeMenu}
        >
          <img src="/images/logo-nav.png" width="269" height="320" alt="Villa Park Padel" />
        </a>

        <nav className="desktop-nav" aria-label="Navegação principal">
          {navigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <a
          className="button button-yellow header-reserve"
          href={buildWhatsAppUrl(whatsappMessages.reservation)}
          target="_blank"
          rel="noopener noreferrer"
        >
          Reservar quadra
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? (
            <span className="menu-close" aria-hidden="true" />
          ) : (
            <span className="menu-lines" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          )}
        </button>
      </div>

      <div
        id="mobile-navigation"
        className={`mobile-menu${menuOpen ? " mobile-menu-open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <nav aria-label="Navegação para celular">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={closeMenu} tabIndex={menuOpen ? 0 : -1}>
              {item.label}
            </a>
          ))}
          <a
            className="button button-yellow"
            href={buildWhatsAppUrl(whatsappMessages.reservation)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
            tabIndex={menuOpen ? 0 : -1}
          >
            Reservar quadra
          </a>
        </nav>
      </div>
    </header>
  );
}

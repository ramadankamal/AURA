"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { siteConfig, type ActionButton } from "@/config/site";

function buildHref(button: ActionButton): string | null {
  const v = button.value?.trim();
  switch (button.type) {
    case "link":
      return v ? v : null;
    case "tel":
      return v ? `tel:${v.replace(/[^\d+]/g, "")}` : null;
    case "whatsapp": {
      if (!v) return null;
      const base = `https://wa.me/${v.replace(/[^\d]/g, "")}`;
      return button.message ? `${base}?text=${encodeURIComponent(button.message)}` : base;
    }
    default:
      return v || null;
  }
}

async function copyText(value: string): Promise<boolean> {
  if (!value) return false;
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
      // fall through to legacy fallback
    }
  }
  if (typeof document === "undefined") return false;
  const area = document.createElement("textarea");
  area.value = value;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.left = "-9999px";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.select();
  area.setSelectionRange(0, value.length);
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  document.body.removeChild(area);
  return ok;
}

function Icon({ name }: { name: ActionButton["icon"] }) {
  const common = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };
  switch (name) {
    case "phone":
      return <svg {...common}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 12.81 19.79 19.79 0 0 1 1.08 4.16 2 2 0 0 1 3.06 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>;
    case "location":
      return <svg {...common}><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>;
    case "google":
      return <svg {...common}><circle cx="12" cy="12" r="10"/><path d="m8 12 2.5 2.5L16 9"/></svg>;
    case "instapay":
      return <svg {...common}><path d="M13 2 4.5 13H12l-1 9 8.5-11H12z"/></svg>;
    case "vodafone":
      return <svg {...common}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>;
    case "facebook":
      return <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>;
    case "instagram":
      return <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.848 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>;
    case "tiktok":
      return <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>;
    case "whatsapp":
      return <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>;
  }
}

function Arrow() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
    </svg>
  );
}

export default function Home() {
  const [activeWalletId, setActiveWalletId] = useState<string | null>(null);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");
  const closeRef = useRef<HTMLButtonElement>(null);
  const activeButton = siteConfig.buttons.find((b) => b.id === activeWalletId && b.type === "wallet" && b.enabled) ?? null;
  const activeWallet = activeButton?.wallet ?? null;

  useEffect(() => {
    if (!activeWallet) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveWalletId(null);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [activeWallet]);

  const openWallet = (id: string) => {
    setCopyState("idle");
    setActiveWalletId(id);
  };

  const closeWallet = () => {
    setActiveWalletId(null);
    setCopyState("idle");
  };

  const handleCopy = async (value: string) => {
    const ok = await copyText(value);
    setCopyState(ok ? "copied" : "failed");
    window.setTimeout(() => setCopyState("idle"), 2200);
  };

  return (
    <main className="page">
      <div className="ambient" aria-hidden="true" />
      <div className="shell">
        <header className="header">
          <div className="logo-wrap">
            <Image
              src="/images/aura-logo.png"
              alt="AURA Men's Wear Logo"
              width={1512}
              height={1512}
              priority
              className="logo-image"
              sizes="(max-width: 420px) 160px, (max-width: 640px) 190px, 220px"
            />
          </div>

          <p className="subtitle">{siteConfig.brand.subtitle}</p>

          <div className="rule" aria-hidden="true">
            <span className="rule-line" />
            <span className="rule-diamond" />
            <span className="rule-line" />
          </div>

          <p className="welcome">{siteConfig.brand.welcome}</p>
        </header>

        <nav className="links" aria-label="AURA links">
          {siteConfig.buttons.map((button) => {
            const href = buildHref(button);
            const isWallet = button.type === "wallet" && !!button.wallet && button.enabled;
            const isDisabled = !button.enabled || (!href && !isWallet);
            const statusLabel = button.status || "Soon";
            const content = (
              <>
                <span className="btn-icon"><Icon name={button.icon} /></span>
                <span className="btn-text">
                  <span className="btn-label">{button.label}</span>
                  {button.hint ? <span className="btn-hint">{button.hint}</span> : null}
                </span>
                <span className="btn-action" aria-hidden="true">
                  {isDisabled ? <span className="btn-soon">{statusLabel}</span> : <Arrow />}
                </span>
              </>
            );

            const className = `link-btn${isDisabled ? " is-disabled" : ""}`;

            if (isDisabled) {
              return (
                <span key={button.id} className={className} aria-disabled="true" role="link">
                  {content}
                </span>
              );
            }

            if (isWallet) {
              return (
                <button
                  key={button.id}
                  type="button"
                  className={className}
                  onClick={() => openWallet(button.id)}
                  aria-haspopup="dialog"
                  aria-expanded={activeWalletId === button.id}
                >
                  {content}
                </button>
              );
            }

            const external = button.type === "link" || button.type === "whatsapp";
            return (
              <a
                key={button.id}
                className={className}
                href={href!}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
              >
                {content}
              </a>
            );
          })}
        </nav>

        <footer className="footer">
          <div className="footer-rule" aria-hidden="true" />
          <p className="footer-brand">AURA</p>
          <p className="footer-note">Alexandria, Egypt</p>
        </footer>
      </div>

      {activeWallet ? (
        <div className="modal-root" role="dialog" aria-modal="true" aria-label={`${activeWallet.provider} payment details`}>
          <button type="button" className="modal-backdrop" aria-label="Close payment details" onClick={closeWallet} />
          <div className="modal-panel">
            <div className="modal-head">
              <div>
                <p className="modal-kicker">Mobile Wallet Payment</p>
                <h2 className="modal-title">{activeWallet.provider}</h2>
              </div>
              <button ref={closeRef} type="button" className="modal-close" onClick={closeWallet} aria-label="Close">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 6 6 18" /><path d="m6 6 12 12" />
                </svg>
              </button>
            </div>

            <div className="wallet-card">
              <p className="wallet-label">Recipient number</p>
              <div className="wallet-number-row">
                <p className="wallet-number" dir="ltr">{activeWallet.numberDisplay}</p>
                <button type="button" className="copy-btn" onClick={() => handleCopy(activeWallet.number)}>
                  {copyState === "copied" ? "Copied" : "Copy Number"}
                </button>
              </div>
              <p className={`copy-feedback${copyState === "failed" ? " is-error" : ""}`} aria-live="polite">
                {copyState === "copied" ? "Number copied. You can paste it in your wallet app." : copyState === "failed" ? "Could not copy automatically. Please copy the number manually." : "\u00A0"}
              </p>
            </div>

            <ol className="wallet-steps">
              {activeWallet.instructions.map((step, i) => (
                <li key={i} className="wallet-step">
                  <span className="wallet-step-num">{i + 1}</span>
                  <span className="wallet-step-text">{step}</span>
                </li>
              ))}
            </ol>

            <p className="wallet-note">{activeWallet.note}</p>
          </div>
        </div>
      ) : null}
    </main>
  );
}

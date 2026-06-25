"use client";

import { useEffect, useState } from "react";
import { createWhatsappLink, whatsappMessages } from "@/lib/whatsapp";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M16.04 3C8.86 3 3.02 8.74 3.02 15.8c0 2.25.6 4.45 1.75 6.38L3 29l7.02-1.8a13.2 13.2 0 0 0 6.02 1.48c7.18 0 13.02-5.74 13.02-12.8S23.22 3 16.04 3Zm0 23.48c-1.9 0-3.75-.5-5.38-1.45l-.39-.23-4.16 1.07 1.11-4.01-.26-.41a10.35 10.35 0 0 1-1.6-5.65c0-5.84 4.8-10.6 10.68-10.6 5.9 0 10.69 4.76 10.69 10.6 0 5.85-4.8 10.68-10.69 10.68Zm5.86-7.98c-.32-.16-1.9-.92-2.2-1.03-.3-.1-.52-.16-.74.16-.22.32-.85 1.03-1.04 1.24-.19.22-.38.24-.7.08-.32-.16-1.35-.49-2.57-1.55-.95-.83-1.6-1.86-1.78-2.18-.19-.32-.02-.49.14-.65.14-.14.32-.38.48-.57.16-.19.22-.32.32-.54.11-.22.06-.4-.03-.57-.08-.16-.74-1.76-1.01-2.4-.27-.65-.54-.55-.74-.56h-.63c-.22 0-.57.08-.87.4-.3.32-1.14 1.1-1.14 2.68s1.17 3.1 1.33 3.32c.16.22 2.3 3.46 5.56 4.85.78.34 1.39.54 1.86.69.78.24 1.49.2 2.05.12.63-.1 1.9-.76 2.17-1.5.27-.73.27-1.35.19-1.49-.08-.14-.3-.22-.62-.38Z" />
    </svg>
  );
}

export function WhatsAppFloatingButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");

    const updateVisibility = () => {
      const scrollThreshold = mediaQuery.matches ? 350 : 220;

      if (mediaQuery.matches) {
        setIsVisible(window.scrollY > scrollThreshold);
        return;
      }

      if (window.scrollY > scrollThreshold) {
        setIsVisible(true);
      }
    };

    const timer = window.setTimeout(() => {
      if (!mediaQuery.matches) {
        setIsVisible(true);
      }
    }, 1400);

    const handleMediaChange = () => {
      updateVisibility();
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    mediaQuery.addEventListener("change", handleMediaChange);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", updateVisibility);
      mediaQuery.removeEventListener("change", handleMediaChange);
    };
  }, []);

  return (
    <a
      href={createWhatsappLink(whatsappMessages.floating)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com Everson no WhatsApp"
      className={`whatsapp-floating-pulse fixed right-5 z-[60] flex h-14 w-14 items-center justify-center rounded-full border border-[#C9A96A]/35 bg-[#25D366] text-white shadow-[0_12px_35px_rgba(37,211,102,0.35),0_18px_55px_rgba(0,0,0,0.32)] ring-1 ring-white/20 transition-[opacity,transform,box-shadow] duration-[600ms] ease-out hover:scale-105 hover:shadow-[0_16px_42px_rgba(37,211,102,0.42),0_22px_62px_rgba(0,0,0,0.36)] active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A96A] md:h-16 md:w-16 ${
        isVisible
          ? "translate-y-0 scale-100 opacity-100"
          : "pointer-events-none translate-y-3 scale-[0.85] opacity-0"
      }`}
      style={{
        bottom: "calc(20px + env(safe-area-inset-bottom))",
      }}
    >
      <span className="pointer-events-none absolute inset-[-6px] rounded-full bg-[#25D366]/20 blur-md" />
      <span className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_35%_28%,rgba(255,255,255,0.26),rgba(255,255,255,0)_34%)]" />
      <WhatsAppIcon className="relative z-10 h-7 w-7 md:h-8 md:w-8" />
    </a>
  );
}

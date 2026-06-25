"use client";

import Image from "next/image";
import { Menu, MessageCircle, X } from "lucide-react";
import { useState } from "react";
import { navigation, siteConfig, whatsappLinks } from "@/lib/site";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#0B0B0B]/[0.82] backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#inicio"
          className="flex items-center gap-3"
          aria-label="Everson Martins - início"
          onClick={() => setIsOpen(false)}
        >
          <Image
            data-site-logo
            src={siteConfig.assets.logoFull}
            alt="Everson Martins Personal Trainer"
            width={150}
            height={70}
            priority
            className="h-12 w-auto object-contain"
          />
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Principal">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-zinc-300 transition hover:text-[#F4EFE7]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={whatsappLinks.general}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#C9A96A] px-5 text-sm font-semibold text-[#111111] shadow-[0_18px_45px_rgba(201,169,106,0.22)] transition hover:bg-[#F4EFE7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A96A]"
          >
            <MessageCircle aria-hidden="true" size={18} />
            Falar com Everson
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.15] text-[#F4EFE7] transition hover:border-[#C9A96A] hover:text-[#C9A96A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A96A] lg:hidden"
          aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((value) => !value)}
        >
          {isOpen ? <X aria-hidden="true" size={21} /> : <Menu aria-hidden="true" size={21} />}
        </button>
      </div>

      <div
        className={`lg:hidden ${isOpen ? "block" : "hidden"}`}
        aria-hidden={!isOpen}
      >
        <nav className="border-t border-white/10 bg-[#0B0B0B]/[0.96] px-4 py-5 shadow-2xl">
          <div className="mx-auto flex max-w-7xl flex-col gap-2">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-3 text-base font-medium text-zinc-200 transition hover:bg-white/5 hover:text-[#F4EFE7]"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href={whatsappLinks.general}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#C9A96A] px-5 text-base font-semibold text-[#111111]"
              onClick={() => setIsOpen(false)}
            >
              <MessageCircle aria-hidden="true" size={19} />
              Falar com Everson
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}

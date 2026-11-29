"use client";
/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { business } from "./business";
import { productSections } from "./data";
import { requestQuote } from "./quote";

const ICON = "/sites/divinecure/icons";

/** Company logo. */
export function BrandMark() {
  return <img src="/sites/divinecure/logo.jpg" alt={business.name} width={64} height={64} className="h-[64px] w-[64px] object-contain" />;
}

function MenuIcon() {
  return (
    <svg width="21" height="21" viewBox="0 0 21 21" fill="currentColor" aria-hidden>
      <path d="M19.69 18.38H1.31a1.31 1.31 0 1 1 0-2.63h18.38a1.31 1.31 0 1 1 0 2.63ZM19.69 11.81H1.31a1.31 1.31 0 1 1 0-2.62h18.38a1.31 1.31 0 1 1 0 2.62ZM19.69 5.25H1.31a1.31 1.31 0 1 1 0-2.63h18.38a1.31 1.31 0 1 1 0 2.63Z" />
    </svg>
  );
}

function ChevronDown() {
  return (
    <svg width="12" height="10" viewBox="0 0 11 7" fill="currentColor" aria-hidden>
      <path d="M5.41 4.32 1.59.5.5 1.59 5.41 6.5l4.91-4.91L9.23.5 5.41 4.32Z" />
    </svg>
  );
}

function CallBox({ compact = false }: { compact?: boolean }) {
  return (
    <a href={business.phone ? `tel:${business.phones[0].tel}` : "#contact-us"} className="dc-callbox">
      <img
        src={`${ICON}/${compact ? "stickyPhone" : "phone"}.svg`}
        alt=""
        width={compact ? 17 : 25}
        height={compact ? 16 : 24}
      />
      <span>
        <b>{business.phone ? `Call ${business.phones[0].display}` : "Call Us"}</b>
      </span>
    </a>
  );
}

function SendEmail({ compact = false }: { compact?: boolean }) {
  return (
    <button type="button" className="dc-btn dc-send" onClick={() => requestQuote()}>
      <img src={`${ICON}/${compact ? "stickyMail" : "mail"}.svg`} alt="" width={compact ? 22 : 27} height={compact ? 18 : 22} />
      <span>Send Email</span>
    </button>
  );
}

export function Header() {
  const [fixed, setFixed] = useState(false);
  const [query, setQuery] = useState("");
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const onScroll = () => setFixed(window.scrollY > 100);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim().toLowerCase();
    if (!q) return;
    // Search the products on this page and scroll to the first match.
    const cards = Array.from(document.querySelectorAll<HTMLElement>("[data-product]"));
    const hit = cards.find((el) => (el.dataset.product ?? "").toLowerCase().includes(q));
    if (!hit) {
      setNotFound(true);
      return;
    }
    setNotFound(false);
    hit.scrollIntoView({ behavior: "smooth", block: "center" });
    hit.classList.add("dc-search-hit");
    window.setTimeout(() => hit.classList.remove("dc-search-hit"), 2000);
  };

  return (
    <header>
      <div className="dc-top">
        <div className="dc-container">
          <div className="dc-brand">
            <Link href="/" className="dc-brand-logo">
              <BrandMark />
            </Link>
            <div className="min-w-0">
              <h1 className="dc-clamp1">{business.name}</h1>
              <div className="dc-brand-meta">
                {business.location && (
                  <p>
                    <img src={`${ICON}/loc.svg`} alt="" width={13} height={17} />
                    <span>{business.location}</span>
                  </p>
                )}
                {business.gstNo && (
                  <p>
                    <img src={`${ICON}/gst.svg`} alt="" width={17} height={17} />
                    <span>
                      GST No.-<b>{business.gstNo}</b>
                    </span>
                  </p>
                )}
              </div>
            </div>
          </div>
          <div className="dc-head-right">
            <CallBox />
            <SendEmail />
          </div>
        </div>
      </div>

      <div className="dc-nav-slot">
        <nav className={cn("dc-nav", fixed && "is-fixed")}>
          <div className="dc-container">
            <ul className="dc-menu">
              <li>
                <a href="#products">
                  <MenuIcon />
                  Products &amp; Services
                </a>
                <div className="dc-mega">
                  <div className="dc-container">
                    <div className="dc-mega-cols">
                      {productSections.map((s) => (
                        <div key={s.title} className="dc-mega-col">
                          <a href={s.href}>
                            <h4>{s.title}</h4>
                          </a>
                          <ul>
                            {s.products.map((p) => (
                              <li key={p.name}>
                                <a href={p.href}>{p.name}</a>
                              </li>
                            ))}
                          </ul>
                          <a href={s.href} className="dc-mega-va">
                            View All Products
                          </a>
                        </div>
                      ))}
                    </div>
                    <a href="#products" className="dc-btn dc-mega-all">
                      View All Categories
                    </a>
                  </div>
                </div>
              </li>
              <li>
                <a href="#about-us">
                  About Us
                  <ChevronDown />
                </a>
                <div className="dc-mega">
                  <div className="dc-container">
                    <ul className="dc-mega-col">
                      <li>
                        <a href="#reviews">Testimonial</a>
                      </li>
                    </ul>
                  </div>
                </div>
              </li>
              <li>
                <a href="#contact-us">Contact Us</a>
              </li>
            </ul>
            <form className="dc-search" onSubmit={onSearch} role="search">
              <input
                type="text"
                placeholder="Search Products/Services"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setNotFound(false);
                }}
                title={notFound ? "No matching product found" : undefined}
                style={notFound ? { outline: "2px solid #e53935" } : undefined}
                aria-label="Search Products/Services"
              />
              <button type="submit">
                <img src={`${ICON}/search.svg`} alt="" width={14} height={15} />
                Search
              </button>
            </form>
            <div className="dc-sticky-cta">
              <CallBox compact />
              <SendEmail compact />
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}

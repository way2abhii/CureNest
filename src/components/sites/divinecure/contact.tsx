"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from "react";
import { business } from "./business";
import { QUOTE_EVENT } from "./quote";
import { shareLinks } from "./sections";

const ICON = "/sites/divinecure/icons";

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLTextAreaElement>(null);
  const [requirement, setRequirement] = useState("");
  const [mobile, setMobile] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const onQuote = (e: Event) => {
      const product = (e as CustomEvent<string>).detail;
      setSent(false);
      if (product) setRequirement(`I am interested in ${product}. Please send me a quote.`);
      sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      window.setTimeout(() => textRef.current?.focus({ preventScroll: true }), 500);
    };
    window.addEventListener(QUOTE_EVENT, onQuote);
    return () => window.removeEventListener(QUOTE_EVENT, onQuote);
  }, []);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!requirement.trim()) return setError("Please describe your requirement");
    if (!/^\d{10}$/.test(mobile.trim())) return setError("Please enter a valid 10 digit mobile number");
    setError("");
    setSent(true);
  };

  return (
    <section id="contact-us" ref={sectionRef} className="dc-contact" style={{ scrollMarginTop: 56 }}>
      <div className="dc-container">
        <div className="dc-contact-row">
          <div>
            <h2>Contact Us</h2>
            <div className="dc-cbox">
              <span className="ico">
                <img src={`${ICON}/contact0.svg`} alt="" width={19} height={21} />
              </span>
              <div>
                <p>
                  {business.contactPerson && (
                    <>
                      {business.contactPerson}
                      <br />
                    </>
                  )}
                  <strong>{business.name}</strong>
                  {business.addressLines.map((line) => (
                    <span key={line}>
                      <br />
                      {line}
                    </span>
                  ))}
                </p>
                {business.mapsUrl && (
                  <a
                    href={business.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-[5px] font-bold"
                  >
                    Get Directions
                    <img src={`${ICON}/contact1.svg`} alt="" width={17} height={17} />
                  </a>
                )}
              </div>
            </div>
            {business.phones.map((ph) => (
              <a key={ph.tel} href={`tel:${ph.tel}`} className="dc-cbox">
                <span className="ico" style={{ width: 25 }}>
                  <img src={`${ICON}/contact3.svg`} alt="" width={25} height={25} />
                </span>
                <span style={{ fontWeight: 500 }}>{ph.display}</span>
              </a>
            ))}
            {business.emails.map((em) => (
              <a key={em} href={`mailto:${em}`} className="dc-cbox">
                <span className="ico">
                  <img src={`${ICON}/contact2.svg`} alt="" width={20} height={16} />
                </span>
                <span style={{ fontWeight: 500 }}>{em}</span>
              </a>
            ))}
            <div className="dc-share">
              <span>Share:</span>
              <ul>
                {shareLinks().map(([label, href], i) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noreferrer" aria-label={label}>
                      <img src={`${ICON}/shareC${i}.svg`} alt="" width={31} height={31} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="dc-form">
            {sent ? (
              <div className="flex min-h-[300px] flex-col items-center justify-center gap-3 text-center">
                <p className="text-[22px] font-semibold text-[#2f333a]">Thank you, {name.trim() || "Buyer"}!</p>
                <p className="text-[16px] text-[#505050]">Your requirement has been noted. The seller will contact you on +91 {mobile}.</p>
                <button type="button" className="dc-btn mt-2" onClick={() => setSent(false)}>
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate>
                <div className="dc-field">
                  <label htmlFor="dc-req">Describe Your Requirement</label>
                  <textarea
                    id="dc-req"
                    ref={textRef}
                    placeholder="I would like to..."
                    value={requirement}
                    onChange={(e) => setRequirement(e.target.value)}
                  />
                </div>
                <div className="dc-field" style={{ marginTop: 44 }}>
                  <span className="dc-isd">
                    <span aria-hidden className="inline-block h-[11px] w-[16px]" style={{ background: "linear-gradient(#f93 33%, #fff 33% 66%, #128807 66%)" }} />+91
                  </span>
                  <input
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    placeholder="Enter Your Number"
                    aria-label="Mobile number"
                    style={{ paddingLeft: 90 }}
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value.replace(/\D/g, ""))}
                  />
                </div>
                <div className="dc-field" style={{ marginTop: 38 }}>
                  <label htmlFor="dc-name">Name</label>
                  <input id="dc-name" type="text" placeholder="Enter your name" value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                {error && <p className="text-[14px] font-medium text-[#c2450f]">{error}</p>}
                <button type="submit" className="dc-btn">
                  Submit
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ScrollTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!show) return null;
  return (
    <button type="button" className="dc-totop" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
      <img src={`${ICON}/scrollTop.svg`} alt="" width={30} height={30} />
    </button>
  );
}

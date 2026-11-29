/* eslint-disable @next/next/no-img-element */
import { categories, featured, featuredRow, productSections, reviews, SOURCE_ORIGIN, type Product } from "./data";
import { business } from "./business";
import { QuoteButton } from "./quote";

const ICON = "/sites/divinecure/icons";

function Chevron() {
  return <img src={`${ICON}/chevSmall.svg`} alt="" width={7} height={10} />;
}

function Price({ p }: { p: Product }) {
  return (
    <div className="dc-price">
      <span className="rs">₹</span>
      {p.price}
      <span className="unit">{p.unit}</span>
    </div>
  );
}

function Specs({ p }: { p: Product }) {
  return (
    <ul className="dc-specs">
      {p.specs.map(([k, v]) => (
        <li key={k + v}>
          <span className="k">{k}:</span>
          <span className="v">{v}</span>
        </li>
      ))}
    </ul>
  );
}

export function ProductCard({ p }: { p: Product }) {
  return (
    <div className="dc-card">
      <a href={p.href} className="dc-card-img">
        <img src={p.img} alt={p.name} loading="lazy" />
      </a>
      <div className="dc-card-body">
        <h2>
          <a href={p.href} className="dc-clamp2">
            {p.name}
          </a>
        </h2>
        <Price p={p} />
        <Specs p={p} />
      </div>
      <QuoteButton product={p.name} />
    </div>
  );
}

export function CategoryStrip() {
  return (
    <section className="dc-cats">
      <div className="dc-container">
        <div className="dc-cats-row">
          {categories.map((c) => (
            <div key={c.name} className="dc-cat">
              <a href={c.href} className="dc-cat-img">
                <img src={c.img} alt={c.name} />
              </a>
              <a href={c.href} className="dc-cat-name dc-clamp2">
                {c.name}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Banner() {
  return (
    <section className="dc-banner">
      <div className="dc-container">
        <div className="dc-banner-top">
          {featured.map((p) => (
            <div key={p.name} className="dc-feat">
              <a href={p.href} className="dc-feat-img">
                <img src={p.img} alt={p.name} />
              </a>
              <div className="dc-feat-body">
                <h2>
                  <a href={p.href} className="dc-clamp2">
                    {p.name}
                  </a>
                </h2>
                <Price p={p} />
                <Specs p={p} />
                <QuoteButton product={p.name} />
              </div>
            </div>
          ))}
          <a href={`${SOURCE_ORIGIN}products-and-services.html`} className="dc-range">
            <img className="bg" src="/sites/divinecure/hucog-10000iu-hp-injection-250x250.jpg" alt="Hucog 10000Iu Hp Injection" />
            <span>
              View Complete
              <br />
              Range of products
              <img src={`${ICON}/arrowRight.svg`} alt="" width={16} height={16} style={{ marginBottom: 3 }} />
            </span>
          </a>
        </div>
        <div className="dc-grid5">
          {featuredRow.map((p) => (
            <ProductCard key={p.name} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

const facts: { icon: string; title: string; value?: string; sprite?: string }[] = [
  { icon: "about0", title: "Nature of Business", value: business.natureOfBusiness },
  { icon: "about1", title: "Total Number of Employees", value: business.employees },
  { icon: "about2", title: "GST Registration Date", value: business.gstRegistrationDate },
  { icon: "about3", title: "Legal Status of Firm", value: business.legalStatus },
  { icon: "about4", title: "Annual Turnover", value: business.annualTurnover },
  { icon: "about5", title: "Import Export Code (IEC)", value: business.importExportCode },
  { icon: "about6", title: "GST No.", value: business.gstNo },
  { icon: "", title: "Trustseal Verified", sprite: "dc-ts-about" },
  { icon: "", title: "IndiaMART Verified Exporter", sprite: "dc-exporter" },
];

export function About() {
  return (
    <section className="dc-about">
      <div className="dc-container">
        <div className="dc-about-row">
          <div className="dc-about-left">
            <h2>WELCOME TO</h2>
            <h3>{business.name}</h3>
            <a href={`${SOURCE_ORIGIN}profile.html`} className="more">
              Read More...
            </a>
            <p className="touch">GET IN TOUCH WITH US FOR BEST DEALS</p>
            <QuoteButton>Contact Us</QuoteButton>
          </div>
          <div className="dc-points">
            {facts.map((f) => (
              <div key={f.title} className="dc-point">
                <div className="dc-point-icon">
                  {f.sprite ? <span className={`dc-sprite ${f.sprite}`} /> : <img src={`${ICON}/${f.icon}.svg`} alt="" />}
                </div>
                <div>
                  <h4>{f.title}</h4>
                  {!f.sprite && <p>{f.value || " "}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ProductSections() {
  return (
    <section className="dc-products">
      <div className="dc-container">
        <div className="dc-head">
          <h2>
            <a href={`${SOURCE_ORIGIN}products-and-services.html`}>Products &amp; Services</a>
          </h2>
          <a href={`${SOURCE_ORIGIN}products-and-services.html`} className="dc-va">
            <span>View All categories</span>
            <Chevron />
          </a>
        </div>
        {productSections.map((s) => (
          <div key={s.title} className="dc-sub">
            <div className="dc-sub-head">
              <h3>
                <a href={s.href}>{s.title}</a>
              </h3>
              <a href={s.href} className="dc-va">
                <span>View All</span>
                <Chevron />
              </a>
            </div>
            <div className="dc-grid5">
              {s.products.map((p) => (
                <ProductCard key={p.name} p={p} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Stars({ pct, size }: { pct: number; size: number }) {
  return (
    <span className="dc-stars" style={{ fontSize: size }}>
      ★★★★★
      <span className="fill" style={{ width: `${pct}%` }}>
        ★★★★★
      </span>
    </span>
  );
}

const bars: [string, number][] = [
  ["5 Star", 80],
  ["4 Star", 6],
  ["3 Star", 3],
  ["2 Star", 1],
  ["1 Star", 10],
];
const satisfaction: [string, number][] = [
  ["Response", 90],
  ["Quality", 89],
  ["Delivery", 85],
];

export function Reviews() {
  return (
    <section className="dc-reviews">
      <div className="dc-container">
        <div className="dc-head">
          <h2>Ratings &amp; Reviews</h2>
          <a href={`${SOURCE_ORIGIN}testimonial.html`} className="dc-va">
            <span>View All</span>
            <Chevron />
          </a>
        </div>
      </div>
      <div className="dc-rev-stats">
        <div className="dc-container">
          <div className="dc-rev-grid">
            <div className="dc-rev-total">
              <span className="big">4.7</span> <span style={{ fontSize: 12 }}>/</span> <span style={{ fontSize: 15 }}>5</span>
              <div>
                <Stars pct={94} size={46} />
              </div>
              <p style={{ fontSize: 18, color: "#000" }}>862 Reviews</p>
            </div>
            <div className="dc-rev-bars">
              {bars.map(([label, pct]) => (
                <div key={label} className="dc-bar-row">
                  <span style={{ color: "#0f0f10" }}>{label}</span>
                  <div className="dc-bar">
                    <div style={{ width: `${pct}%` }} />
                  </div>
                  <span style={{ color: "#505050" }}>({pct}%)</span>
                </div>
              ))}
            </div>
            <div className="dc-sat">
              <h2>User Satisfaction</h2>
              <div className="flex justify-between">
                {satisfaction.map(([label, pct]) => (
                  <div key={label} className="text-center" style={{ width: 75 }}>
                    <div className="dc-ring" style={{ background: `conic-gradient(#72ae44 ${pct}%, #d7d7d7 0)` }}>
                      <span>{pct}%</span>
                    </div>
                    <p style={{ fontSize: 15, fontWeight: 500, color: "#181818" }}>{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="dc-container">
        <div className="dc-testis">
          {reviews.map((r) => (
            <div key={r.name} className="dc-testi">
              <span className="dc-avatar">{r.initial}</span>
              <div>
                <h3>{r.name}</h3>
                <span>{r.country}</span>
                <div className="flex items-center gap-[9px]">
                  <Stars pct={r.rating * 20} size={22} />
                  <span style={{ fontSize: 16, color: "#000" }}>({r.rating})</span>
                </div>
                {r.product && (
                  <p className="mt-[20px] text-[14px]">
                    <span className="font-semibold text-black">Product Name :</span>
                    <span className="ml-[5px]">{r.product}</span>
                  </p>
                )}
                {r.likes.length > 0 && (
                  <ul className="dc-likes">
                    {r.likes.map((l) => (
                      <li key={l}>
                        {l}
                        <img src={`${ICON}/thumb.svg`} alt="" width={16} height={16} />
                      </li>
                    ))}
                  </ul>
                )}
                {r.text && <p className="text">{r.text}</p>}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-[20px] flex justify-center">
          <a href={`${SOURCE_ORIGIN}testimonial.html#reviewsratings`} className="dc-btn">
            View More Reviews
          </a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const company: [string, string][] = [
    ["About Us", "profile.html"],
    ["Testimonial", "testimonial.html"],
    ["Sitemap", "sitemap.html"],
  ];
  const cats = categories.map((c) => [c.name, c.href]);
  const share = shareLinks();
  return (
    <footer className="dc-footer">
      <div className="dc-container">
        <div className="dc-footer-row">
          <div>
            <h3>Company</h3>
            <ul>
              {company.map(([t, h]) => (
                <li key={t}>
                  <a href={SOURCE_ORIGIN + h}>{t}</a>
                </li>
              ))}
              <li>
                <a href="#contact-us">Contact Us</a>
              </li>
            </ul>
          </div>
          <div>
            <h3>
              <a href={`${SOURCE_ORIGIN}products-and-services.html`}>Products &amp; Services</a>
            </h3>
            <ul className="grid grid-cols-2" style={{ gridAutoFlow: "column", gridTemplateRows: "repeat(5, 30px)" }}>
              {cats.map(([t, h]) => (
                <li key={t}>
                  <a href={h}>{t}</a>
                </li>
              ))}
              <li>
                <a href={`${SOURCE_ORIGIN}products-and-services.html`} className="inline-flex items-center gap-[16px]" style={{ fontSize: 18, fontWeight: 500 }}>
                  View All
                  <img src={`${ICON}/footerArrow.svg`} alt="" width={24} height={24} />
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3>Share Us:</h3>
            <ul className="flex gap-[20px]">
              {share.map(([label, href], i) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noreferrer" aria-label={label}>
                    <img src={`${ICON}/shareF${i}.svg`} alt="" width={30} height={30} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="dc-footer-bottom">
        <div className="dc-container">
          <p>
            ©<strong>{business.name}</strong>. All Rights Reserved (
            <a href="https://www.indiamart.com/terms-of-use.html" target="_blank" rel="noreferrer">
              <u>Terms of Use</u>
            </a>
            )
            <br />
            Developed and Managed by{" "}
            <a href="https://corporate.indiamart.com" target="_blank" rel="noreferrer">
              <u>IndiaMART InterMESH Limited</u>
            </a>
          </p>
          <a href="https://www.indiamart.com" target="_blank" rel="noreferrer" aria-label="IndiaMART Member">
            <span className="dc-sprite dc-im-member" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export function shareLinks(): [string, string][] {
  const u = encodeURIComponent(business.siteUrl);
  return [
    ["Facebook", `https://www.facebook.com/sharer.php?u=${u}`],
    ["LinkedIn", `https://www.linkedin.com/cws/share?url=${u}`],
    ["X", `https://twitter.com/share?url=${u}`],
  ];
}

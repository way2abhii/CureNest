// Generated from https://www.divinecurepharmaceuticals.com/ (extracted 2026-11-29).
// Product, category and review content is the source's real content.

export type Product = {
  name: string;
  href: string;
  img: string;
  price: string;
  unit: string;
  specs: [string, string][];
};

export type Category = { name: string; href: string; img: string };

export type ProductSection = { title: string; href: string; products: Product[] };

export type Review = {
  initial: string;
  name: string;
  country: string;
  rating: number;
  product: string | null;
  text: string | null;
  likes: string[];
};

export const SOURCE_ORIGIN = "https://www.divinecurepharmaceuticals.com/";

export const categories: Category[] = [
  {
    "name": "Pharmaceutical Tablets",
    "href": "https://www.divinecurepharmaceuticals.com/pharmaceutical-tablets.html",
    "img": "/sites/divinecure/prucalopride-2mg-tablets-125x125.jpeg"
  },
  {
    "name": "Pharmaceutical Capsules",
    "href": "https://www.divinecurepharmaceuticals.com/pharmaceutical-capsules.html",
    "img": "/sites/divinecure/acamprol-125x125.png"
  },
  {
    "name": "Pharmaceutical Tablet",
    "href": "https://www.divinecurepharmaceuticals.com/pharmaceutical-tablet.html",
    "img": "/sites/divinecure/acampol-tab-125x125.jpg"
  },
  {
    "name": "Pharmaceutical Injection",
    "href": "https://www.divinecurepharmaceuticals.com/pharmaceutical-injection.html",
    "img": "/sites/divinecure/iverjohn-6-ivermectin-6mg-tablets-125x125.jpeg"
  },
  {
    "name": "Anti Cancer Medicines",
    "href": "https://www.divinecurepharmaceuticals.com/anti-cancer-medicines.html",
    "img": "/sites/divinecure/hcgcan-10000iu-125x125.jpg"
  },
  {
    "name": "Steroids",
    "href": "https://www.divinecurepharmaceuticals.com/steroids.html",
    "img": "/sites/divinecure/winstrol-stanozolol-tablets-10-mg-125x125.png"
  },
  {
    "name": "Erectile Dysfunction Medicine",
    "href": "https://www.divinecurepharmaceuticals.com/erectile-dysfunction-medicine.html",
    "img": "/sites/divinecure/malegra-dxt-plus-tablet-125x125.jpg"
  },
  {
    "name": "Pharma Tablets",
    "href": "https://www.divinecurepharmaceuticals.com/pharma-tablets.html",
    "img": "/sites/divinecure/222mg-wormchrist-tablet-125x125.jpg"
  }
];

export const featured: Product[] = [
  {
    "name": "Cipla Rotahaler Rotocaps",
    "href": "https://www.divinecurepharmaceuticals.com/asthma-inhaler.html#cipla-rotahaler-rotocaps",
    "img": "/sites/divinecure/cipla-rotahaler-rotocaps-250x250.jpg",
    "price": "500",
    "unit": "/Box",
    "specs": [
      [
        "Pack Size",
        "60 doses"
      ],
      [
        "Prescription Type",
        "Prescription"
      ],
      [
        "Composition",
        "Salbutamol"
      ]
    ]
  },
  {
    "name": "DICRYSTICIN DS INJ",
    "href": "https://www.divinecurepharmaceuticals.com/pharmaceutical-tablets.html#dicrysticin-ds-inj",
    "img": "/sites/divinecure/dicrysticin-ds-5gm-250x250.png",
    "price": "210",
    "unit": "/Vial",
    "specs": [
      [
        "Drug Type",
        "Antibiotic"
      ],
      [
        "Strength",
        "1%"
      ],
      [
        "Pack Size",
        "2 ml"
      ]
    ]
  }
];

export const featuredRow: Product[] = [
  {
    "name": "4% HYDROBACT CREAM",
    "href": "https://www.divinecurepharmaceuticals.com/anti-cancer-medicines.html#4-hydrobact-cream",
    "img": "/sites/divinecure/4-hydrobact-cream-250x250.jpg",
    "price": "120",
    "unit": "/Piece",
    "specs": [
      [
        "Pack Size",
        "15 gm"
      ],
      [
        "HQ Strength",
        "2 %"
      ],
      [
        "Pack Type",
        "Tube"
      ]
    ]
  },
  {
    "name": "AVAFORCE Avanafil 100mg Tab",
    "href": "https://www.divinecurepharmaceuticals.com/sildenafil-tablets.html#avaforce-avanafil-100mg-tab",
    "img": "/sites/divinecure/avaforce-100mg-tablets-1-250x250.jpg",
    "price": "384",
    "unit": "/Strip",
    "specs": [
      [
        "Strength",
        "100 mg"
      ],
      [
        "Brand Name",
        "AVAFORCE"
      ],
      [
        "Form",
        "Tablet"
      ]
    ]
  },
  {
    "name": "Apcalis Sx Oral Jelly 20 Mg",
    "href": "https://www.divinecurepharmaceuticals.com/tadalafil.html#apcalis-sx-oral-jelly-20-mg",
    "img": "/sites/divinecure/20mg-apcalis-sx-oral-jelly-250x250.png",
    "price": "350",
    "unit": "/Box",
    "specs": [
      [
        "Brand Name",
        "APCALIS"
      ],
      [
        "Strength",
        "100 mg"
      ],
      [
        "Strength (Sildenafil)",
        "20MG"
      ]
    ]
  },
  {
    "name": "Hucog 5000 Iu Hp Injection",
    "href": "https://www.divinecurepharmaceuticals.com/injections.html#hucog-5000-iu-hp-injection",
    "img": "/sites/divinecure/hucog-5000-iu-hp-injection-250x250.webp",
    "price": "410",
    "unit": "/Vial",
    "specs": [
      [
        "Strength",
        "5000iu"
      ],
      [
        "Brand",
        "HUCOG"
      ],
      [
        "Brand Name",
        "Hucog"
      ]
    ]
  },
  {
    "name": "ASTHALIN Salbutamol 100mcg",
    "href": "https://www.divinecurepharmaceuticals.com/eye-drops.html#asthalin-salbutamol-100mcg",
    "img": "/sites/divinecure/200md-asthalin-inhr-250x250.jpeg",
    "price": "290",
    "unit": "/Piece",
    "specs": [
      [
        "Composition",
        "Salbutamol Inhalation IP"
      ],
      [
        "Strength",
        "100 mcg"
      ],
      [
        "Device Type",
        "MDI Inhaler"
      ]
    ]
  }
];

export const productSections: ProductSection[] = [
  {
    "title": "Pharmaceutical Tablets",
    "href": "https://www.divinecurepharmaceuticals.com/pharmaceutical-tablets.html",
    "products": [
      {
        "name": "Prucalp Prucalopride 2mg Tablets",
        "href": "https://www.divinecurepharmaceuticals.com/pharmaceutical-tablets.html#prucalp-prucalopride-2mg-tablets",
        "img": "/sites/divinecure/prucalopride-2mg-tablets-250x250.jpeg",
        "price": "800",
        "unit": "/Stripe",
        "specs": [
          [
            "Strength",
            "2 mg"
          ],
          [
            "Tablets per strip",
            "10 tablet"
          ],
          [
            "Brand",
            "Prucal"
          ]
        ]
      },
      {
        "name": "XEPAR Paroxetine 20 MG",
        "href": "https://www.divinecurepharmaceuticals.com/pharmaceutical-tablets.html#xepar-paroxetine-20-mg",
        "img": "/sites/divinecure/20-mg-xepar-tablet-250x250.jpg",
        "price": "1,200",
        "unit": "/Box",
        "specs": [
          [
            "Release Type",
            "Controlled Release"
          ],
          [
            "Manufacturer",
            "Consern Pharma Limited"
          ],
          [
            "Brand",
            "Consern"
          ]
        ]
      },
      {
        "name": "Stemetil Md 5Mg Tablets",
        "href": "https://www.divinecurepharmaceuticals.com/pharmaceutical-tablets.html#stemetil-md-5mg-tablets",
        "img": "/sites/divinecure/stemetil-md-5mg-tablets-250x250.jpg",
        "price": "230",
        "unit": "/Stripe",
        "specs": [
          [
            "Strength",
            "5 mg"
          ],
          [
            "Packaging Size",
            "15 tablets in 1 strip"
          ],
          [
            "Packaging Type",
            "Strip"
          ]
        ]
      },
      {
        "name": "BECOZYMC CFORTE TAB",
        "href": "https://www.divinecurepharmaceuticals.com/pharmaceutical-tablets.html#becozymc-cforte-tab",
        "img": "/sites/divinecure/becozymc-cforte-tab-250x250.jpg",
        "price": "41",
        "unit": "/Strip",
        "specs": [
          [
            "Composition",
            "Multivitamin"
          ],
          [
            "Usage",
            "increase energy"
          ],
          [
            "Strength",
            "100 mg"
          ]
        ]
      },
      {
        "name": "Rybelsus Semaglutide Tablets 7mg",
        "href": "https://www.divinecurepharmaceuticals.com/pharmaceutical-tablets.html#rybelsus-semaglutide-tablets-7mg",
        "img": "/sites/divinecure/7mg-rybelsus-tab-250x250.jpg",
        "price": "5,900",
        "unit": "/Strip",
        "specs": [
          [
            "Brand",
            "Rybelsus"
          ],
          [
            "Pack Size",
            "10 tablets"
          ],
          [
            "Packaging Type",
            "Strip"
          ]
        ]
      }
    ]
  },
  {
    "title": "Pharmaceutical Capsules",
    "href": "https://www.divinecurepharmaceuticals.com/pharmaceutical-capsules.html",
    "products": [
      {
        "name": "Acamprol 333 Mg Tablet",
        "href": "https://www.divinecurepharmaceuticals.com/pharmaceutical-capsules.html#acamprol-333-mg-tablet",
        "img": "/sites/divinecure/acamprol-250x250.png",
        "price": "189",
        "unit": "/Stripe",
        "specs": [
          [
            "Strength",
            "333 mg"
          ],
          [
            "Pack Size",
            "10 tablets"
          ],
          [
            "Formulation",
            "Tablet"
          ]
        ]
      },
      {
        "name": "Mastarix Drostanolone Propionate",
        "href": "https://www.divinecurepharmaceuticals.com/pharmaceutical-capsules.html#mastarix-drostanolone-propionate",
        "img": "/sites/divinecure/mastarix-drostanolone-propionate-250x250.jpg",
        "price": "750",
        "unit": "/Box",
        "specs": [
          [
            "Strength",
            "100 mg"
          ],
          [
            "Physical Form",
            "Aqueous Solution"
          ],
          [
            "Route of Administration",
            "Intramuscular"
          ]
        ]
      },
      {
        "name": "Healpecia 1mg Tablet",
        "href": "https://www.divinecurepharmaceuticals.com/pharmaceutical-capsules.html#healpecia-1mg-tablet",
        "img": "/sites/divinecure/healpecia-1mg-tablet-250x250.jpg",
        "price": "20",
        "unit": "/Stripe",
        "specs": [
          [
            "Strength",
            "1 mg"
          ],
          [
            "Packaging Size",
            "10*10 Tablets"
          ],
          [
            "Brand",
            "Healpecia-1 Mg"
          ]
        ]
      },
      {
        "name": "Tamoxican 20 Tablet",
        "href": "https://www.divinecurepharmaceuticals.com/pharmaceutical-capsules.html#tamoxican-20-tablet",
        "img": "/sites/divinecure/tamoxican-20-tablet-250x250.jpeg",
        "price": "50",
        "unit": "/Stripe",
        "specs": [
          [
            "Strength",
            "20 mg"
          ],
          [
            "Dosage/Strength",
            "20 mg"
          ],
          [
            "Brand",
            "Tamoxifen Nolvadex"
          ]
        ]
      },
      {
        "name": "AMANTREL 100 MG",
        "href": "https://www.divinecurepharmaceuticals.com/pharmaceutical-capsules.html#amantrel-100-mg",
        "img": "/sites/divinecure/amantrel-100-mg-tablet-250x250.jpg",
        "price": "280",
        "unit": "/Strip",
        "specs": [
          [
            "Strength",
            "100 mg"
          ],
          [
            "Packaging Size",
            "10*10 Tablets"
          ],
          [
            "Pack Size",
            "10 tablets"
          ]
        ]
      }
    ]
  },
  {
    "title": "Pharmaceutical Injection",
    "href": "https://www.divinecurepharmaceuticals.com/pharmaceutical-injection.html",
    "products": [
      {
        "name": "Iverjohn 6 Ivermectin 6mg Tablets",
        "href": "https://www.divinecurepharmaceuticals.com/pharmaceutical-injection.html#iverjohn-6-ivermectin-6mg-tablets",
        "img": "/sites/divinecure/iverjohn-6-ivermectin-6mg-tablets-250x250.jpeg",
        "price": "30",
        "unit": "/Stripe",
        "specs": [
          [
            "Strength",
            "6mg"
          ],
          [
            "Usage",
            "Parasitic Infections"
          ],
          [
            "Brand",
            "Ivecop"
          ]
        ]
      },
      {
        "name": "ASTHALIN 200 MD",
        "href": "https://www.divinecurepharmaceuticals.com/pharmaceutical-injection.html#asthalin-200-md",
        "img": "/sites/divinecure/asthalin-inhaler-250x250.jpg",
        "price": "290",
        "unit": "/Pack",
        "specs": [
          [
            "Strength",
            "100 mcg"
          ],
          [
            "Pack Size",
            "200 doses"
          ],
          [
            "Prescription Type",
            "Prescription"
          ]
        ]
      },
      {
        "name": "Ampoxin Ampicillin and Cloxacillin 500mg Capsules",
        "href": "https://www.divinecurepharmaceuticals.com/pharmaceutical-injection.html#ampoxin-ampicillin-and-cloxacillin-500mg-capsules",
        "img": "/sites/divinecure/ampoxin-500mg-capsules-250x250.png",
        "price": "1,200",
        "unit": "/Box",
        "specs": [
          [
            "Composition",
            "Cloxacillin+Ampi"
          ],
          [
            "Strength",
            "500 mg"
          ],
          [
            "Dosage Form",
            "Tablet"
          ]
        ]
      },
      {
        "name": "Acamptas Acamprosate Calcium 333 Tablet",
        "href": "https://www.divinecurepharmaceuticals.com/pharmaceutical-injection.html#acamptas-acamprosate-calcium-333-tablet",
        "img": "/sites/divinecure/acamptas-acamprosate-calcium-333-tablet-250x250.jpg",
        "price": "129",
        "unit": "/Stripe",
        "specs": [
          [
            "Strength",
            "333 mg"
          ],
          [
            "Pack Size",
            "60 tablets"
          ],
          [
            "Formulation",
            "Tablet"
          ]
        ]
      },
      {
        "name": "ASCORCAN INJ IP",
        "href": "https://www.divinecurepharmaceuticals.com/pharmaceutical-injection.html#ascorcan-inj-ip",
        "img": "/sites/divinecure/ascorcan-inj-250x250.jpg",
        "price": "600",
        "unit": "/Box",
        "specs": [
          [
            "Strength",
            "100 mg/ml"
          ],
          [
            "Pack Size",
            "10 ml"
          ],
          [
            "Pack Type",
            "Vial"
          ]
        ]
      }
    ]
  }
];

export const reviews: Review[] = [
  {
    "initial": "R",
    "name": "Robert Crawford",
    "country": "Philippines",
    "rating": 3,
    "product": null,
    "text": "Nimit’s responsiveness is the only reason this is 3 stars—goods arrived intact. However, they need a smoother Wise payment-clearing process instead of a 5-day hold, plus faster dispatch and bubble-mailer packaging as requested.",
    "likes": []
  },
  {
    "initial": "M",
    "name": "MR Nay Win",
    "country": "Myanmar",
    "rating": 5,
    "product": "Sildenafil Oral Jelly",
    "text": null,
    "likes": [
      "Response",
      "Quality",
      "Delivery"
    ]
  },
  {
    "initial": "M",
    "name": "Matthew Lewis",
    "country": "Jamaica",
    "rating": 5,
    "product": "Armodafinil Tablets",
    "text": null,
    "likes": []
  }
];

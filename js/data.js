/* ==========================================================================
   Portfolio, Services & Editorial Data
   Modular data structure designed to scale easily for new shoots, locations,
   and future filmmaking / motion services.
   ========================================================================== */

window.SITE_DATA = {
  categories: [
    { id: "all", label: "All Work" },
    { id: "portraits", label: "Portraits" },
    { id: "weddings", label: "Weddings" },
    { id: "editorial", label: "Editorial" },
    { id: "events", label: "Events" },
    { id: "commercial", label: "Brand & Product" }
  ],

  /* Photography Services — easily extendable for filmmaking/video later */
  services: [
    {
      id: "portraits",
      titleLines: ["Portrait &", "Personal Stories"],
      shortTitle: "Portrait Photography",
      description:
        "Intentional individual, artist, and creative portraits shaped by natural light and quiet direction. Crafted in Kochi studios, heritage spaces, or outdoors for actors, founders, and personal milestones.",
      scope: "On-location or studio · Curated retouching · High-res delivery",
      enquiryMessage:
        "Hi Vivek, I'd like to enquire about a Portrait Photography session in Kochi. Could you share your availability?",
      images: [
        {
          src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=82",
          alt: "Editorial close-up portrait in natural daylight by Vivek Viswan in Kochi",
          position: "50% 25%"
        }
      ]
    },
    {
      id: "weddings",
      titleLines: ["Wedding &", "Intimate Celebrations"],
      shortTitle: "Wedding Photography",
      description:
        "Unscripted, documentary-led wedding photography across Kerala and destination venues. Focused on honest emotion, ritual nuance, architecture, and timeless frames that age with grace.",
      scope: "Intimate & multi-day weddings · Couple editorials · Travel-ready",
      enquiryMessage:
        "Hi Vivek, we are planning our wedding and love your editorial style. Could we discuss dates and coverage?",
      images: [
        {
          src: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=700&q=82",
          alt: "Intimate wedding couple photographed in warm natural light in Kerala",
          position: "50% 30%"
        },
        {
          src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=700&q=82",
          alt: "Candid wedding ceremony detail and atmosphere",
          position: "50% 35%"
        }
      ]
    },
    {
      id: "commercial",
      titleLines: ["Brand &", "Product Visuals"],
      shortTitle: "Brand & Product",
      description:
        "Tactile, art-directed imagery for fashion labels, hospitality spaces, skincare, and independent brands. Built around texture, form, and clean visual identity for campaigns and digital storefronts.",
      scope: "Campaigns · Lookbooks · E-commerce & social direction",
      enquiryMessage:
        "Hi Vivek, I'm reaching out regarding Brand & Product photography for our upcoming campaign. Let's connect!",
      images: [
        {
          src: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=700&q=82",
          alt: "Minimalist cosmetic product photography highlighting texture and clean shadows",
          position: "50% 50%"
        },
        {
          src: "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&w=700&q=82",
          alt: "Studio skincare and botanical product still life",
          position: "50% 50%"
        }
      ]
    },
    {
      id: "editorial",
      titleLines: ["Editorial &", "Fashion Commissions"],
      shortTitle: "Editorial & Fashion",
      description:
        "Concept-driven fashion stories and publication features blending contemporary styling with coastal Kerala textures, heritage architecture, and bold visual pacing.",
      scope: "Creative direction · Styling collaboration · Print & digital",
      enquiryMessage:
        "Hi Vivek, I'd love to collaborate on an Editorial / Fashion shoot. Are you available to discuss the brief?",
      images: [
        {
          src: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=700&q=82",
          alt: "Contemporary fashion editorial portrait outdoors",
          position: "50% 20%"
        }
      ]
    },
    {
      id: "events",
      titleLines: ["Live Events &", "Cultural Coverage"],
      shortTitle: "Event Photography",
      description:
        "Atmospheric documentary coverage for exhibitions, concerts, design gatherings, and private soirées in Kochi and beyond—capturing energy, people, and fleeting moments without intrusion.",
      scope: "Cultural festivals · Brand launches · Private gatherings",
      enquiryMessage:
        "Hi Vivek, we're hosting an event and need documentary photography coverage. Could we check your availability?",
      images: [
        {
          src: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=700&q=82",
          alt: "Live cultural event lighting and crowd atmosphere",
          position: "50% 45%"
        },
        {
          src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=700&q=82",
          alt: "Evening celebration and candid guest interaction",
          position: "50% 40%"
        }
      ]
    }
  ],

  /* Featured Series / Project Detail Pages (work.html?slug=...) */
  projects: [
    {
      slug: "monsoon-silk",
      title: "Monsoon Silk",
      category: "editorial",
      categoryLabel: "Editorial",
      year: "2026",
      location: "Fort Kochi, Kerala",
      client: "Kora Loom Collective",
      cover: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=84",
      position: "50% 20%",
      summary:
        "A quiet fashion story photographed across weathered lime-washed courtyards in Fort Kochi during the early monsoon light.",
      story:
        "Shot entirely with natural coastal light and minimal reflectors, Monsoon Silk pairs contemporary handloom silhouettes with the muted patina of old Kochi architecture. Each frame balances movement, garment drape, and architectural stillness.",
      gallery: [
        {
          src: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=85",
          alt: "Fashion model in handloom editorial shoot in Fort Kochi",
          aspect: "portrait"
        },
        {
          src: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=1200&q=85",
          alt: "Close editorial portrait with soft coastal daylight",
          aspect: "portrait"
        },
        {
          src: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1400&q=85",
          alt: "Full-length editorial look framed against minimal architecture",
          aspect: "landscape"
        }
      ]
    },
    {
      slug: "arjun-and-meera",
      title: "Arjun & Meera",
      category: "weddings",
      categoryLabel: "Weddings",
      year: "2026",
      location: "Alappuzha & Kochi, Kerala",
      client: "Private Commission",
      cover: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&q=84",
      position: "50% 28%",
      summary:
        "An intimate backwater morning ceremony followed by a candlelit courtyard reception—documented with restraint and honesty.",
      story:
        "Rather than interrupting the day with staged poses, we followed the rhythm of the family from dawn preparations to late-evening conversations. The result is an understated visual heirloom rooted in genuine emotion and Kerala's morning light.",
      gallery: [
        {
          src: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=85",
          alt: "Bride and groom walking together in warm natural light",
          aspect: "portrait"
        },
        {
          src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85",
          alt: "Wedding florals and ceremony moment",
          aspect: "portrait"
        },
        {
          src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1400&q=85",
          alt: "Intimate celebration toast under evening lights",
          aspect: "landscape"
        }
      ]
    },
    {
      slug: "malabar-botanicals",
      title: "Malabar Botanicals",
      category: "commercial",
      categoryLabel: "Brand & Product",
      year: "2025",
      location: "Kochi, Kerala",
      client: "Malabar Apothecary",
      cover: "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&w=900&q=84",
      position: "50% 50%",
      summary:
        "Tactile still-life campaign celebrating glass reflections, raw botanicals, and clean shadow geometry for a Kerala skincare label.",
      story:
        "Designed for both e-commerce clarity and editorial launch press, the series pairs hard directional sunlight with organic stone surfaces to communicate purity and craft without visual clutter.",
      gallery: [
        {
          src: "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&w=1200&q=85",
          alt: "Botanical skincare bottle arranged in sunlit studio",
          aspect: "portrait"
        },
        {
          src: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1200&q=85",
          alt: "Minimal cosmetic textures and packaging composition",
          aspect: "portrait"
        },
        {
          src: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1400&q=85",
          alt: "Clean product still life with soft natural shadows",
          aspect: "landscape"
        }
      ]
    },
    {
      slug: "quiet-studies",
      title: "Quiet Studies",
      category: "portraits",
      categoryLabel: "Portraits",
      year: "2026",
      location: "Ernakulam, Kochi",
      client: "Personal Series",
      cover: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=84",
      position: "50% 25%",
      summary:
        "An ongoing portrait series documenting musicians, architects, and independent creatives shaping Kochi's contemporary culture.",
      story:
        "Photographed in each subject's own workspace or favoured corner of the city, Quiet Studies strips away theatrical lighting in favour of presence, eye contact, and unadorned character.",
      gallery: [
        {
          src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=85",
          alt: "Natural light portrait of a young creative in Kochi",
          aspect: "portrait"
        },
        {
          src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=85",
          alt: "Monochrome-toned male portrait with quiet expression",
          aspect: "portrait"
        },
        {
          src: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=1400&q=85",
          alt: "Studio portrait with sculpted window light",
          aspect: "landscape"
        }
      ]
    },
    {
      slug: "biennale-nights",
      title: "After Hours Kochi",
      category: "events",
      categoryLabel: "Events",
      year: "2025",
      location: "Mattancherry, Kochi",
      client: "Independent Arts Forum",
      cover: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=84",
      position: "50% 45%",
      summary:
        "Documentary coverage of live sound performances, gallery openings, and late-night conversations across heritage warehouses.",
      story:
        "Working unobtrusively in low ambient light, this series captures the electric energy between performers, spaces, and audiences during Kochi's winter arts season.",
      gallery: [
        {
          src: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85",
          alt: "Stage lights illuminating live arts performance",
          aspect: "portrait"
        },
        {
          src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=85",
          alt: "Evening exhibition gathering and ambient lighting",
          aspect: "portrait"
        }
      ]
    },
    {
      slug: "coastal-stillness",
      title: "Coastal Stillness",
      category: "editorial",
      categoryLabel: "Editorial",
      year: "2025",
      location: "Vypin & Cherai, Kerala",
      client: "Personal Monograph",
      cover: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=84",
      position: "50% 25%",
      summary:
        "A visual study in contrast, sea air, and solitary silhouettes along the Arabian Sea coastline outside Kochi.",
      story:
        "Created at dusk between commercial commissions, Coastal Stillness explores the quiet visual language that informs all of Vivek Viswan's client work: patience, clean framing, and honest atmosphere.",
      gallery: [
        {
          src: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1200&q=85",
          alt: "Editorial portrait with moody coastal light",
          aspect: "portrait"
        },
        {
          src: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=85",
          alt: "Environmental portrait with soft atmospheric backdrop",
          aspect: "portrait"
        }
      ]
    }
  ],

  /* Full Categorised Portfolio Gallery (portfolio.html + Lightbox) */
  portfolioItems: [
    {
      id: "p1",
      title: "Window Light Study I",
      category: "portraits",
      categoryLabel: "Portraits",
      location: "Fort Kochi",
      year: "2026",
      aspect: "portrait",
      src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1100&q=84",
      alt: "Natural window light portrait of a woman photographed in Fort Kochi",
      projectSlug: "quiet-studies"
    },
    {
      id: "p2",
      title: "Monsoon Silk — Look 01",
      category: "editorial",
      categoryLabel: "Editorial",
      location: "Fort Kochi",
      year: "2026",
      aspect: "portrait",
      src: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1100&q=84",
      alt: "Editorial fashion photograph outdoors with contemporary styling",
      projectSlug: "monsoon-silk"
    },
    {
      id: "p3",
      title: "Morning Vows",
      category: "weddings",
      categoryLabel: "Weddings",
      location: "Alappuzha, Kerala",
      year: "2026",
      aspect: "portrait",
      src: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1100&q=84",
      alt: "Editorial wedding couple portrait in warm Kerala morning light",
      projectSlug: "arjun-and-meera"
    },
    {
      id: "p4",
      title: "Malabar Glass & Shadow",
      category: "commercial",
      categoryLabel: "Brand & Product",
      location: "Kochi Studio",
      year: "2025",
      aspect: "portrait",
      src: "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&w=1100&q=84",
      alt: "Minimalist skincare product still life with clean studio shadows",
      projectSlug: "malabar-botanicals"
    },
    {
      id: "p5",
      title: "Warehouse Soundscape",
      category: "events",
      categoryLabel: "Events",
      location: "Mattancherry, Kochi",
      year: "2025",
      aspect: "landscape",
      src: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1300&q=84",
      alt: "Atmospheric live music and cultural event lighting in Mattancherry",
      projectSlug: "biennale-nights"
    },
    {
      id: "p6",
      title: "The Architect",
      category: "portraits",
      categoryLabel: "Portraits",
      location: "Ernakulam",
      year: "2026",
      aspect: "portrait",
      src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1100&q=84",
      alt: "Editorial portrait of a male creative in natural shade",
      projectSlug: "quiet-studies"
    },
    {
      id: "p7",
      title: "Ceremony Florals",
      category: "weddings",
      categoryLabel: "Weddings",
      location: "Kochi, Kerala",
      year: "2025",
      aspect: "portrait",
      src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1100&q=84",
      alt: "Candid wedding ceremony detail with delicate florals",
      projectSlug: "arjun-and-meera"
    },
    {
      id: "p8",
      title: "Form & Pigment",
      category: "commercial",
      categoryLabel: "Brand & Product",
      location: "Kochi Studio",
      year: "2025",
      aspect: "portrait",
      src: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1100&q=84",
      alt: "Cosmetic brand product photography highlighting texture and composition",
      projectSlug: "malabar-botanicals"
    },
    {
      id: "p9",
      title: "Courtyard Drape",
      category: "editorial",
      categoryLabel: "Editorial",
      location: "Fort Kochi",
      year: "2026",
      aspect: "portrait",
      src: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=1100&q=84",
      alt: "Close-up editorial fashion portrait with natural daylight",
      projectSlug: "monsoon-silk"
    },
    {
      id: "p10",
      title: "Evening Soirée",
      category: "events",
      categoryLabel: "Events",
      location: "Willingdon Island, Kochi",
      year: "2025",
      aspect: "portrait",
      src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1100&q=84",
      alt: "Documentary event photograph of guests at an evening gathering",
      projectSlug: "biennale-nights"
    },
    {
      id: "p11",
      title: "Studio Light Study II",
      category: "portraits",
      categoryLabel: "Portraits",
      location: "Kochi",
      year: "2026",
      aspect: "portrait",
      src: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=1100&q=84",
      alt: "Sculpted studio portrait with clean tonal contrast",
      projectSlug: "quiet-studies"
    },
    {
      id: "p12",
      title: "Candlelight Reception",
      category: "weddings",
      categoryLabel: "Weddings",
      location: "Kumarakom, Kerala",
      year: "2025",
      aspect: "landscape",
      src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1300&q=84",
      alt: "Warm evening wedding reception photographed in Kumarakom, Kerala",
      projectSlug: "arjun-and-meera"
    }
  ],

  /* Six-Frame Asymmetric Visual Journal for About Page */
  visualJournal: [
    {
      src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=82",
      alt: "Natural light portrait study in Kochi",
      position: "50% 20%"
    },
    {
      src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=82",
      alt: "Quiet character portrait photographed in Ernakulam",
      position: "50% 25%"
    },
    {
      src: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=600&q=82",
      alt: "Editorial portrait framed in soft coastal daylight",
      position: "50% 25%"
    },
    {
      src: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=82",
      alt: "High-contrast portrait study along the Kerala coast",
      position: "50% 20%"
    },
    {
      src: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=82",
      alt: "Environmental portrait with restrained colour palette",
      position: "50% 20%"
    },
    {
      src: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=600&q=82",
      alt: "Close studio portrait exploring shadow and expression",
      position: "50% 25%"
    }
  ]
};

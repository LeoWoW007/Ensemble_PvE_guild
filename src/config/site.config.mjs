// ============================================================================
//  GUILD CONFIGURATION
// ----------------------------------------------------------------------------
//  This is the only file you need to edit to customize the site.
//  Check it after every change with:   npm run check:config
//
//  A complete guide to every option is available in your language:
//  README.md (English) or docs/<language>/README.md
//  (de, fr, es, it, pt-BR, ru, ko, zh-CN, zh-TW)
//
//  General rules:
//  - Text goes between quotes "...". Leave a field "" (empty) if you don't need it.
//  - Image paths start from /public: "/images/logo/logo.png" is the file
//    public/images/logo/logo.png.
//  - External links must start with https://
// ============================================================================

export default {
  // --------------------------------------------------------------------------
  //  SITE
  // --------------------------------------------------------------------------
  site: {
    // Full guild name, shown in the header, page titles and footer.
    name: "Guild Ensemble",
    // Short name for the header on phones. Empty = same as `name`.
    shortName: "Ensemble",
    // Motto shown in the homepage hero.
    tagline: "Together, We stand!",
    // Description for search engines and social previews (~160 characters max).
    description:
      "Ensemble is an Ally guild in World of Warcraft: Forever. A welcoming community exploring dungeons and later raiding.",
    // Interface language (menus, buttons, labels). Available:
    // "en" English · "de" Deutsch · "fr" Français · "es" Español · "it" Italiano
    // "pt-BR" Português (Brasil) · "ru" Русский · "ko" 한국어
    // "zh-CN" 简体中文 · "zh-TW" 繁體中文
    // News, guides and the texts in this file stay in the language you write them in.
    language: "en",
    // Date format, e.g. "en-US", "en-GB", "de-DE". Empty = default for the language.
    locale: "en-US",
    // Public address of the site, ending with "/".
    // On GitHub Pages it is https://<user>.github.io/<repository>/
    // (set automatically by the GitHub Actions workflow).
    url: "https://LeoWoW007.github.io/Ensemble_PvE_guild/",
    // Guild logo (SVG or square PNG, at least 256x256 recommended).
    // Empty = demo crest of the faction (crest-alliance.svg / crest-horde.svg).
    logo: "/images/logo/background003.png",
    // Browser tab icon.
    favicon: "/favicon.svg",
    // Image for social previews (1200x630). Empty = the logo.
    ogImage: "",
  },

  // --------------------------------------------------------------------------
  //  GUILD
  // --------------------------------------------------------------------------
  guild: {
    // Faction: "alliance" or "horde". Changes emblems, illustration, crest
    // and the default color palette.
    faction: "alliance",
    // Preferred race (optional). Does not change the faction. Values:
    // Alliance: "human", "dwarf", "night-elf", "gnome"
    // Horde:    "orc", "undead" (Forsaken), "tauren", "troll"
    // Skyborne (neutral race, the variant picks the faction on Zephras Isle):
    //           "high-order-skyborne" (Alliance), "windshaper-skyborne" (Horde)
    preferredRace: "night-elf",
    // Realm and region ("EU", "US", "KR", "TW", "CN").
    server: "PvE Normal",
    region: "EU",
    // Founding year or date, free text. Empty = not shown.
    founded: "2026",
    // Short introduction shown on the homepage. The full text of the
    // "The guild" page is in src/content/pages/about.md
    description:
      "We are a group of adventurers exploring Azeroth together.",

    // Guild ranks, from highest to lowest. The roster uses these names.
    ranks: ["Guild Master", "Officer", "Veteran", "Member"],

    // Recruitment.
    recruitment: {
      // Status: "open", "limited" or "closed".
      status: "limited",
      message:
        "We are not especially looking for adventurers currently but friends are more than welcome.",
      // Wanted classes or roles (free text). Empty list = not shown.
      wanted: ["N/A"],
      // Link to apply. Empty = the Discord link.
      contactUrl: "",
    },

    // Main activities, shown on the homepage and on "The guild" page.
    activities: [
      {
        title: "Dungeons",
        description: "Organized groups to level up and clear dungeons together.",
        schedule: "Tuesday and Sunday",
      },
      {
        title: "Raids",
        description: "Relaxed progression with strategies prepared in advance.",
        schedule: "TBD",
      },
      {
        title: "Community",
        description: "Events for helping and playing together.",
        schedule: "All week long",
      },
    ],

    // Guild goals (short list).
    goals: [
      "Playing together in a friendship atmosphere",
    ],

    // Social links. Leave "" to hide a button.
    social: {
      discord: "",
      website: "",
    },
  },

  // --------------------------------------------------------------------------
  //  APPEARANCE
  // --------------------------------------------------------------------------
  appearance: {
    // Initial theme: "dark", "light" or "system" (follows the device).
    theme: "dark",
    // Color palette:
    // - "alliance" or "horde": faction palette
    // - a race id (e.g. "dwarf", "night-elf", "orc", "undead"): race-inspired palette
    // - "custom": uses the colors in `customColors`
    colorPreset: "alliance",
    // Only used with colorPreset: "custom". HEX colors (#rrggbb).
    // Colors are adjusted automatically to keep text readable.
    customColors: {
      primary: "#4779b8",
      accent: "#d9b66f",
      background: "#101a29",
    },
    // Typography: "alliance-classic", "horde-war", "arcane", "medieval", "clean".
    fontPreset: "alliance-classic",
    // Font loading:
    // - "self-hosted": downloaded from Google Fonts at build time and served by
    //   your site (visitors make no requests to Google). Recommended.
    // - "google": loaded from Google Fonts servers in the browser.
    // - "system": no web fonts, system fonts only.
    fontLoading: "self-hosted",
    // Hero background image. Empty = built-in illustration, colored
    // automatically with the chosen palette.
    backgroundImage: "/images/logo/background009.jpg",
    // Light animations (always disabled for visitors who prefer reduced motion).
    showAnimations: true,
  },

  // --------------------------------------------------------------------------
  //  SECTIONS
  // --------------------------------------------------------------------------
  //  false = the section is not generated and disappears from the navigation.
  features: {
    news: true,
    roster: true,
    guides: false,
    recruitment: false,
    socialLinks: false,
    themeToggle: false,
    search: true,
  },

  // News items per archive page.
  news: {
    perPage: 6,
  },

  // Guide categories. Use the `id` in the `type` field of guide Markdown files.
  // Labels are shown on the site: write them in your site's language.
  guides: {
    categories: [
      { id: "dungeon", label: "Dungeons" },
      { id: "raid", label: "Raids" },
      { id: "class", label: "Classes" },
      { id: "spec", label: "Specializations" },
      { id: "strategy", label: "Strategy" },
      { id: "group", label: "Group preparation" },
      { id: "general", label: "General" },
    ],
  },

  // --------------------------------------------------------------------------
  //  FOOTER
  // --------------------------------------------------------------------------
  footer: {
    // Extra footer links: { label: "Text", url: "https://..." }
    links: [],
    // Optional secondary text next to the template attribution.
    // The "Powered by Azeroth Guild Template" attribution always stays visible.
    attributionNote: "",
  },
};

export type ActionType = "link" | "tel" | "whatsapp" | "wallet";

export interface WalletDetails {
  provider: string;
  number: string;
  numberDisplay: string;
  instructions: string[];
  note: string;
}

export interface ActionButton {
  id: string;
  label: string;
  icon: "vodafone" | "instapay" | "facebook" | "instagram" | "tiktok" | "google" | "location" | "whatsapp" | "phone";
  type: ActionType;
  /** For type "link": external URL. For "tel": phone number. For "whatsapp": E.164 digits without +. */
  value: string;
  /** Optional WhatsApp prefill message. */
  message?: string;
  /** Optional small hint shown under label. */
  hint?: string;
  /** Optional status badge for disabled buttons (e.g. "Coming Soon"). */
  status?: string;
  /** Wallet payment details for type "wallet". */
  wallet?: WalletDetails;
  /** Show button but mark as not configured when URL/value is missing. */
  enabled: boolean;
}

export interface SiteConfig {
  brand: {
    name: string;
    subtitle: string;
    welcome: string;
    logoText: string;
  };
  contact: {
    phone: string;
    phoneDisplay: string;
    whatsapp: string; // digits without +
    email: string;
  };
  seo: {
    siteUrl: string;
    title: string;
    description: string;
    locale: string;
    themeColor: string;
  };
  buttons: ActionButton[];
}

export const siteConfig: SiteConfig = {
  brand: {
    name: "AURA",
    subtitle: "MEN'S WEAR",
    welcome: "Welcome to AURA. Everything you need, in one place.",
    logoText: "AURA",
  },
  contact: {
    // TODO: Replace with real store contact details.
    phone: "+201097357938",
    phoneDisplay: "+20 109 735 7938",
    whatsapp: "201097357938",
    email: "hello@auramenswear.com",
  },
  seo: {
    // TODO: Set the real production URL.
    siteUrl: "https://aura-mens-wear.example.com",
    title: "AURA | Men's Wear",
    description:
      "AURA Men's Wear - pay, connect, and find us in one premium digital hub.",
    locale: "en_US",
    themeColor: "#141312",
  },
  buttons: [
    {
      id: "vodafone-cash",
      label: "Vodafone Cash",
      icon: "vodafone",
      type: "wallet",
      value: "01097357938",
      hint: "Pay to store wallet",
      enabled: true,
      wallet: {
        provider: "Vodafone Cash",
        number: "01097357938",
        numberDisplay: "01097357938",
        instructions: [
          "Copy the wallet number.",
          "Transfer the purchase amount using your mobile wallet.",
          "Show the successful transfer confirmation to the cashier.",
        ],
        note: "Please wait for the cashier to confirm receipt before collecting your purchase.",
      },
    },
    {
      id: "instapay",
      label: "InstaPay",
      icon: "instapay",
      type: "link",
      value: "https://ipn.eg/S/abdelrahman.ab7108/instapay/2Om6rl",
      enabled: true,
    },
    {
      id: "facebook",
      label: "Facebook",
      icon: "facebook",
      type: "link",
      value: "https://www.facebook.com/profile.php?id=61595454973286",
      enabled: true,
    },
    {
      id: "instagram",
      label: "Instagram",
      icon: "instagram",
      type: "link",
      value: "https://www.instagram.com/aura.mens_wear/",
      enabled: true,
    },
    {
      id: "tiktok",
      label: "TikTok",
      icon: "tiktok",
      type: "link",
      value: "https://www.tiktok.com/@aura.mens_wear",
      enabled: true,
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      icon: "whatsapp",
      type: "whatsapp",
      value: "201097357938",
      message: "Hello AURA, I'd like to ask about...",
      enabled: true,
    },
    {
      id: "call",
      label: "Call Us",
      icon: "phone",
      type: "tel",
      value: "+201097357938",
      hint: "+20 109 735 7938",
      enabled: true,
    },
    {
      id: "google-reviews",
      label: "Google Reviews",
      icon: "google",
      type: "link",
      value: "",
      hint: "Official review link coming soon",
      status: "Coming Soon",
      enabled: false,
    },
    {
      id: "location",
      label: "Our Location",
      icon: "location",
      type: "link",
      value: "https://maps.app.goo.gl/4Uec4eHfBKxRFaED9",
      hint: "Official store location coming soon",
      status: "Coming Soon",
      enabled: false,
    },
  ],
};

export type SiteConfigType = typeof siteConfig;

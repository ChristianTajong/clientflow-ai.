import React, { useState, useMemo } from "react";

const CURRENCIES = [
  { code: "USD", symbol: "$", name: "US Dollar" },
  { code: "CAD", symbol: "CA$", name: "Canadian Dollar" },
  { code: "GBP", symbol: "£", name: "British Pound" },
  { code: "EUR", symbol: "€", name: "Euro" },
  { code: "XAF", symbol: "FCFA ", name: "Central African CFA Franc" },
  { code: "NGN", symbol: "₦", name: "Nigerian Naira" },
  { code: "GHS", symbol: "GH₵", name: "Ghanaian Cedi" },
  { code: "ZAR", symbol: "R", name: "South African Rand" },
  { code: "AED", symbol: "AED ", name: "UAE Dirham" },
  { code: "AUD", symbol: "A$", name: "Australian Dollar" },
];

const LANGUAGES = [
  "English",
  "French",
  "Spanish",
  "Portuguese",
  "Arabic",
  "German",
  "Swahili",
];

const COUNTRIES = [
  "Cameroon",
  "Nigeria",
  "Ghana",
  "South Africa",
  "United States",
  "Canada",
  "United Kingdom",
  "France",
  "Spain",
  "Portugal",
  "United Arab Emirates",
  "Australia",
  "Germany",
  "Kenya",
  "Brazil",
  "Other International Market",
];

const TIMEZONES = [
  "Africa/Douala (WAT, UTC+1)",
  "Africa/Lagos (WAT, UTC+1)",
  "Africa/Accra (GMT, UTC+0)",
  "Africa/Johannesburg (SAST, UTC+2)",
  "America/New_York (EST/EDT)",
  "America/Los_Angeles (PST/PDT)",
  "America/Toronto (EST/EDT)",
  "Europe/London (GMT/BST)",
  "Europe/Paris (CET/CEST)",
  "Asia/Dubai (GST, UTC+4)",
  "Australia/Sydney (AEST/AEDT)",
];

const INITIAL_PLANS = [
  {
    id: "starter",
    name: "STARTER",
    priceMonthly: 39,
    monthlyMessages: 1500,
    badge: "Starter Plan",
    checkoutUrl: "https://selar.com/52yq20j52k",
    description: "Essential 24/7 AI property enquiry, viewing intake, and multi-language chat for local agencies.",
    features: [
      "1,500 AI assistant messages/month",
      "Multi-currency listings & international addresses",
      "Viewing & consultation request capture",
      "Embeddable website chat widget",
    ],
  },
  {
    id: "professional",
    name: "PROFESSIONAL",
    priceMonthly: 79,
    monthlyMessages: 6000,
    badge: "Most Popular",
    popular: true,
    description: "Built for active real estate teams managing buyers, renters, sellers, and human handovers.",
    features: [
      "6,000 AI assistant messages/month",
      "Multi-language assistant responses",
      "Human handover escalation alerts",
      "Lead CRM, conversations & viewing workflows",
    ],
  },
  {
    id: "business_plus",
    name: "BUSINESS PLUS",
    priceMonthly: 149,
    monthlyMessages: 25000,
    badge: "Global Scale",
    description: "Designed for multi-branch brokerages and high-volume international real estate portfolios.",
    features: [
      "25,000 AI assistant messages/month",
      "Unlimited listings, FAQs & global regions",
      "Selar webhook & CRM readiness",
      "Priority onboarding & support",
    ],
  },
];

function formatMoney(amount, currencyCode = "USD") {
  const num = Number(amount) || 0;
  const meta = CURRENCIES.find((c) => c.code === currencyCode);
  const symbol = meta ? meta.symbol : `${currencyCode} `;
  return `${symbol}${num.toLocaleString()} ${currencyCode}`;
}

const INITIAL_AGENCIES = [
  {
    id: "ag-bonapriso-realty",
    ownerName: "Armand Tchinda",
    ownerEmail: "armand@bonaprisorealty.example",
    publicWidgetToken: "cf_pub_cm_bonapriso_901",
    name: "Bonapriso Horizon Real Estate",
    country: "Cameroon",
    city: "Douala",
    region: "Littoral",
    postalCode: "BP 4820",
    streetAddress: "118 Rue Joss, Bonapriso (Branch in Bastos, Yaoundé)",
    timeZone: "Africa/Douala (WAT, UTC+1)",
    currency: "XAF",
    primaryLanguage: "French",
    supportedLanguages: ["French", "English"],
    phone: "+237 6 77 41 20 90",
    hours: "Mon–Fri: 8:30 AM – 6:00 PM | Sat: 9:00 AM – 2:00 PM WAT",
    website: "https://bonaprisohorizon.example",
    description: "Full-service residential sales, serviced apartments, land plots, and property management in Douala and Yaoundé, Cameroon.",
    viewingPolicy: "Property viewings are scheduled as pending requests until an agent confirms availability and location access.",
    enquiryPolicy: "Buyer, tenant, and landlord enquiries are logged immediately; price negotiations and contract terms are handled by licensed agents.",
    aiInstructions: "Respond in French or English according to the customer's selected or written language. Always quote prices in XAF as listed. Never confirm a viewing or availability without agent confirmation.",
    brandColor: "#2563EB",
    planId: "professional",
    subscriptionStatus: "active",
    messagesUsed: 418,
    listings: [
      {
        id: "lst-101",
        title: "3-Bedroom Modern Apartment in Bonapriso",
        listingType: "Rental",
        price: 450000,
        currency: "XAF",
        billingNote: "per month",
        city: "Douala",
        region: "Littoral",
        country: "Cameroon",
        postalCode: "BP 4820",
        neighborhood: "Bonapriso",
        available: true,
        summary: "Air-conditioned, backup generator, 24/7 security, and gated parking.",
      },
      {
        id: "lst-102",
        title: "600 sqm Titled Residential Plot in Bastos",
        listingType: "Sale",
        price: 85000000,
        currency: "XAF",
        billingNote: "total asking price",
        city: "Yaoundé",
        region: "Centre",
        country: "Cameroon",
        postalCode: "00237",
        neighborhood: "Bastos",
        available: true,
        summary: "Paved access road, flat topography, suitable for luxury villa or duplex.",
      },
      {
        id: "lst-103",
        title: "Property Valuation & Title Advisory",
        listingType: "Valuation/Advisory",
        price: 50000,
        currency: "XAF",
        billingNote: "consultation fee",
        city: "Douala & Yaoundé",
        region: "Littoral / Centre",
        country: "Cameroon",
        postalCode: "BP 4820",
        neighborhood: "All zones",
        available: true,
        summary: "Market valuation report and due-diligence guidance for buyers and sellers.",
      },
    ],
    faqs: [
      {
        id: "faq-cm-1",
        question: "Do you help diaspora buyers in Europe or North America inspect properties?",
        answer: "Yes! We coordinate scheduled physical tours with local family/representatives and share verified property details after a viewing request is confirmed by our team.",
      },
      {
        id: "faq-cm-2",
        question: "Can I pay rent or deposits in XAF?",
        answer: "Yes, our listed rental and property prices in Cameroon are quoted in XAF (Central African CFA Franc), and payment terms are confirmed directly with your assigned agent.",
      },
    ],
    leads: [
      {
        id: "ld-1",
        name: "Clarisse Ngo",
        phone: "+237 6 99 12 45 80",
        email: "clarisse.ngo@example.cm",
        country: "Cameroon",
        language: "French",
        interest: "3-Bedroom Modern Apartment in Bonapriso",
        notes: "Looking to move next month; requested Saturday morning viewing.",
      },
      {
        id: "ld-2",
        name: "Samuel Mensah",
        phone: "+233 24 555 0194",
        email: "samuel.mensah@example.gh",
        country: "Ghana",
        language: "English",
        interest: "600 sqm Titled Residential Plot in Bastos",
        notes: "Diaspora investor comparing West & Central African land opportunities.",
      },
    ],
    conversations: [
      {
        id: "conv-cm-1",
        visitorName: "Clarisse Ngo",
        language: "French",
        status: "ai_active",
        updatedAt: "8 mins ago",
        messages: [
          { sender: "customer", text: "Bonjour, quel est le loyer mensuel pour l'appartement à Bonapriso ?" },
          { sender: "ai", text: "Bonjour ! L'appartement moderne de 3 chambres à Bonapriso (Douala) est à FCFA 450,000 XAF par mois. Souhaitez-vous soumettre une demande de visite à confirmer par notre équipe ?" },
        ],
      },
      {
        id: "conv-cm-2",
        visitorName: "Jean-Paul Mbarga",
        language: "French",
        status: "human_handover",
        updatedAt: "25 mins ago",
        messages: [
          { sender: "customer", text: "Je veux discuter d'un mandat de gestion pour 4 immeubles à Yaoundé." },
          { sender: "ai", text: "Pour un mandat multi-immeubles à Yaoundé, je transfère votre demande à un conseiller humain de Bonapriso Horizon Real Estate afin qu'il vous contacte directement." },
        ],
      },
    ],
    viewingRequests: [
      {
        id: "vr-501",
        leadName: "Clarisse Ngo",
        phone: "+237 6 99 12 45 80",
        email: "clarisse.ngo@example.cm",
        country: "Cameroon",
        propertyOrService: "3-Bedroom Modern Apartment in Bonapriso",
        preferredDate: "2026-12-19",
        preferredTime: "10:30 AM WAT",
        notes: "Prefers French-speaking agent.",
        status: "pending_confirmation",
      },
    ],
  },
  {
    id: "ag-northstar-canada",
    ownerName: "Hannah Kowalski",
    ownerEmail: "hannah@northstarhomes.example",
    publicWidgetToken: "cf_pub_ca_northstar_402",
    name: "NorthStar Urban Realty",
    country: "Canada",
    city: "Toronto",
    region: "Ontario",
    postalCode: "M5V 2T6",
    streetAddress: "250 Spadina Ave, Suite 300",
    timeZone: "America/Toronto (EST/EDT)",
    currency: "CAD",
    primaryLanguage: "English",
    supportedLanguages: ["English", "French", "Spanish"],
    phone: "+1 416 555 0183",
    hours: "Mon–Sat: 9:00 AM – 7:00 PM EST",
    website: "https://northstarhomes.example",
    description: "Residential condo, townhome, and relocation real estate brokerage serving Toronto and the Greater Toronto Area.",
    viewingPolicy: "Showing requests are pending until a licensed realtor confirms time slots and building access.",
    enquiryPolicy: "Buyer and renter enquiries are captured 24/7; listing availability is verified by our brokerage team.",
    aiInstructions: "Answer in English, French, or Spanish as requested. Quote prices in CAD. Never claim a showing is confirmed before agent approval.",
    brandColor: "#1E3A8A",
    planId: "business_plus",
    subscriptionStatus: "active",
    messagesUsed: 1120,
    listings: [
      {
        id: "lst-201",
        title: "King West 2-Bed + Den Condo",
        listingType: "Sale",
        price: 789000,
        currency: "CAD",
        billingNote: "asking price",
        city: "Toronto",
        region: "Ontario",
        country: "Canada",
        postalCode: "M5V 2T6",
        neighborhood: "King West",
        available: true,
        summary: "Corner unit, balcony, 1 underground parking spot, near transit.",
      },
      {
        id: "lst-202",
        title: "Relocation Buyer Consultation",
        listingType: "Valuation/Advisory",
        price: 0,
        currency: "CAD",
        billingNote: "complimentary intake",
        city: "Toronto",
        region: "Ontario",
        country: "Canada",
        postalCode: "M5V 2T6",
        neighborhood: "GTA",
        available: true,
        summary: "Neighborhood guide and mortgage/showing checklist for incoming movers.",
      },
    ],
    faqs: [
      {
        id: "faq-ca-1",
        question: "Do you assist newcomers relocating to Toronto from abroad?",
        answer: "Yes, we work with international buyers and renters relocating to Toronto and can coordinate virtual or in-person tours once scheduled with an agent.",
      },
    ],
    leads: [
      {
        id: "ld-ca-1",
        name: "Mateo Silva",
        phone: "+34 612 555 019",
        email: "mateo.silva@example.es",
        country: "Spain",
        language: "Spanish",
        interest: "King West 2-Bed + Den Condo",
        notes: "Relocating to Toronto in Q1; requested Spanish-friendly follow-up.",
      },
    ],
    conversations: [
      {
        id: "conv-ca-1",
        visitorName: "Mateo Silva",
        language: "Spanish",
        status: "ai_active",
        updatedAt: "19 mins ago",
        messages: [
          { sender: "customer", text: "¿Cuál es el precio del condominio en King West y puedo pedir una visita?" },
          { sender: "ai", text: "¡Hola! El condominio de 2 habitaciones + den en King West, Toronto tiene un precio solicitado de CA$789,000 CAD. Puedes enviar una solicitud de visita y nuestro equipo confirmará la disponibilidad." },
        ],
      },
    ],
    viewingRequests: [
      {
        id: "vr-601",
        leadName: "Mateo Silva",
        phone: "+34 612 555 019",
        email: "mateo.silva@example.es",
        country: "Spain",
        propertyOrService: "King West 2-Bed + Den Condo",
        preferredDate: "2026-12-21",
        preferredTime: "2:00 PM EST",
        notes: "Relocating from Madrid; prefers Spanish response.",
        status: "pending_confirmation",
      },
    ],
  },
];

const MARKETING_FAQS = [
  {
    q: "Can real estate companies in Africa, Europe, the Middle East, Asia, and the Americas all use CLIENTFLOW AI?",
    a: "Yes. Registration, property listings, international phone numbers, time zones, currencies, and customer enquiries are global—with no single-country restriction.",
  },
  {
    q: "How does multi-currency and multi-language support work?",
    a: "Each agency selects its preferred currency (such as XAF, NGN, GHS, ZAR, USD, CAD, GBP, EUR, AED, or AUD) and supported languages (such as English, French, Spanish, Portuguese, and Arabic). Property prices display in the agency's chosen currency, and the AI replies in the visitor's selected language using only that agency's approved data.",
  },
  {
    q: "Does the AI ever confirm a viewing or mark a payment/order as completed automatically?",
    a: "No. Viewing, consultation, and enquiry requests are stored as pending requests until a staff member reviews and confirms or declines them.",
  },
  {
    q: "How does CLIENTFLOW AI handle billing and subscriptions?",
    a: "Plans include STARTER ($39/mo), PROFESSIONAL ($79/mo), and BUSINESS PLUS ($149/mo). Super Admins can edit plan prices/limits and manually activate or suspend accounts, with webhook readiness for verified Selar payment events.",
  },
];

function BrandMark({ darkBg = false }) {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-sky-400 flex items-center justify-center shadow-sm shrink-0">
        <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
          <path d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1v-9.5z" strokeLinejoin="round" />
          <circle cx="12" cy="11" r="2" />
        </svg>
      </div>
      <div>
        <div className={`font-extrabold tracking-tight text-base leading-none ${darkBg ? "text-white" : "text-slate-900"}`}>
          CLIENTFLOW <span className="text-blue-600">AI</span>
        </div>
        <div className={`text-[11px] mt-0.5 ${darkBg ? "text-sky-200" : "text-slate-500"}`}>
          Your 24/7 AI Business Assistant.
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [plans, setPlans] = useState(INITIAL_PLANS);
  const [agencies, setAgencies] = useState(INITIAL_AGENCIES);
  const [currentUser, setCurrentUser] = useState(null);
  const [view, setView] = useState("marketing");
  const [authTab, setAuthTab] = useState("login");
  const [ownerTab, setOwnerTab] = useState("overview");
  const [adminTab, setAdminTab] = useState("agencies");
  const [openFaq, setOpenFaq] = useState(0);
  const [toast, setToast] = useState(null);

  const [signupForm, setSignupForm] = useState({
    agencyName: "",
    ownerName: "",
    email: "",
    password: "",
    country: "Cameroon",
    currency: "XAF",
    primaryLanguage: "French",
    website: "",
    planId: "professional",
  });
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [onboardingStep, setOnboardingStep] = useState(1);
  const [onboardingAgencyId, setOnboardingAgencyId] = useState(null);

  const [widgetAgencyId, setWidgetAgencyId] = useState(INITIAL_AGENCIES[0].id);
  const [widgetLang, setWidgetLang] = useState("French");
  const [widgetMode, setWidgetMode] = useState("chat");
  const [widgetInput, setWidgetInput] = useState("");
  const [widgetMessages, setWidgetMessages] = useState([
    {
      sender: "ai",
      text: "Bonjour ! Bienvenue chez Bonapriso Horizon Real Estate. Posez vos questions sur nos biens en XAF, nos horaires ou demandez une visite.",
    },
  ]);
  const [viewingForm, setViewingForm] = useState({
    leadName: "",
    phone: "",
    email: "",
    country: "Cameroon",
    propertyOrService: "",
    preferredDate: "",
    preferredTime: "",
    notes: "",
  });

  const [listingDraft, setListingDraft] = useState({
    title: "",
    listingType: "Sale",
    price: "",
    currency: "XAF",
    billingNote: "asking price",
    city: "",
    region: "",
    country: "",
    postalCode: "",
    neighborhood: "",
    summary: "",
  });
  const [faqDraft, setFaqDraft] = useState({ question: "", answer: "" });
  const [contactDraft, setContactDraft] = useState({ name: "", email: "", message: "" });

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const activeAgency = useMemo(() => {
    const targetId = currentUser?.agencyId || onboardingAgencyId || widgetAgencyId;
    return agencies.find((a) => a.id === targetId) || agencies[0];
  }, [agencies, currentUser, onboardingAgencyId, widgetAgencyId]);

  const updateAgency = (agencyId, updater) => {
    setAgencies((prev) => prev.map((a) => (a.id === agencyId ? updater(a) : a)));
  };

  const handleSelectWidgetAgency = (id) => {
    setWidgetAgencyId(id);
    const ag = agencies.find((a) => a.id === id);
    if (!ag) return;
    const defaultLang = ag.supportedLanguages?.[0] || ag.primaryLanguage || "English";
    setWidgetLang(defaultLang);
    setListingDraft((prev) => ({ ...prev, currency: ag.currency, country: ag.country, city: ag.city }));
    setViewingForm((prev) => ({
      ...prev,
      country: ag.country,
      propertyOrService: ag.listings?.[0]?.title || "",
    }));
    setWidgetMessages([
      {
        sender: "ai",
        text:
          defaultLang === "French"
            ? `Bonjour ! Bienvenue chez ${ag.name} (${ag.city}, ${ag.country}). Comment puis-je vous aider ?`
            : defaultLang === "Spanish"
            ? `¡Hola! Bienvenido a ${ag.name} (${ag.city}, ${ag.country}). ¿Cómo puedo ayudarte?`
            : `Hello! Welcome to ${ag.name} (${ag.city}, ${ag.country}). How can I help you today?`,
      },
    ]);
  };

  const buildAiResponse = (ag, userText, lang) => {
    if (ag.subscriptionStatus !== "active") {
      return `This assistant is currently ${ag.subscriptionStatus.replace("_", " ")}. Please contact the agency or platform administrator.`;
    }
    const q = userText.toLowerCase();
    const wantsHuman =
      q.includes("human") ||
      q.includes("agent") ||
      q.includes("humain") ||
      q.includes("conseiller") ||
      q.includes("agente") ||
      q.includes("speak");

    if (wantsHuman) {
      if (lang === "French") {
        return `J'ai signalé cette discussion pour un transfert vers un conseiller humain de ${ag.name} (${ag.phone}).`;
      }
      if (lang === "Spanish") {
        return `He marcado esta conversación para transferencia a un asesor humano de ${ag.name} (${ag.phone}).`;
      }
      return `I have flagged this conversation for human handover so a team member at ${ag.name} (${ag.phone}) can follow up.`;
    }

    const matchedFaq = ag.faqs.find((f) =>
      f.question
        .toLowerCase()
        .split(/\s+/)
        .some((w) => w.length > 4 && q.includes(w))
    );
    if (matchedFaq) {
      return matchedFaq.answer;
    }

    if (
      q.includes("price") ||
      q.includes("prix") ||
      q.includes("precio") ||
      q.includes("cost") ||
      q.includes("loyer") ||
      q.includes("listing") ||
      q.includes("property") ||
      q.includes("bien")
    ) {
      if (!ag.listings.length) {
        return lang === "French"
          ? `Aucun bien n'est encore publié pour ${ag.name}. Je peux transmettre votre demande à un agent.`
          : `No properties are published yet for ${ag.name}. I can pass your enquiry to an agent.`;
      }
      const list = ag.listings
        .map(
          (l) =>
            `${l.title} (${l.listingType}, ${l.city}): ${formatMoney(l.price, l.currency || ag.currency)} [${
              l.available ? "Available" : "Unavailable"
            }]`
        )
        .join(" · ");
      if (lang === "French") {
        return `Voici nos annonces approuvées chez ${ag.name} : ${list}.`;
      }
      if (lang === "Spanish") {
        return `Estas son las propiedades aprobadas en ${ag.name}: ${list}.`;
      }
      return `Here are the approved listings for ${ag.name}: ${list}.`;
    }

    if (q.includes("hour") || q.includes("heure") || q.includes("hora") || q.includes("open")) {
      return `${ag.name} (${ag.timeZone}): ${ag.hours}.`;
    }

    if (q.includes("where") || q.includes("location") || q.includes("address") || q.includes("adresse") || q.includes("ubicacion")) {
      return `${ag.name} — ${ag.streetAddress}, ${ag.city}, ${ag.region} ${ag.postalCode}, ${ag.country}.`;
    }

    if (lang === "French") {
      return `Je ne dispose pas de cette information vérifiée dans la base de ${ag.name}. Souhaitez-vous que je transfère votre question à un conseiller humain ?`;
    }
    if (lang === "Spanish") {
      return `No tengo ese dato verificado en la información de ${ag.name}. ¿Deseas que transfiera tu consulta a un asesor humano?`;
    }
    return `I don't have that exact detail verified in ${ag.name}'s approved records. Would you like me to transfer your enquiry to a human team member?`;
  };

  const handleWidgetSend = (e) => {
    e.preventDefault();
    const text = widgetInput.trim();
    if (!text) return;
    const ag = activeAgency;
    const reply = buildAiResponse(ag, text, widgetLang);
    const isHandover =
      reply.toLowerCase().includes("human handover") ||
      reply.toLowerCase().includes("transfert vers un conseiller") ||
      reply.toLowerCase().includes("asesor humano");

    setWidgetMessages((prev) => [...prev, { sender: "customer", text }, { sender: "ai", text: reply }]);
    setWidgetInput("");

    updateAgency(ag.id, (b) => {
      const firstConv = b.conversations[0];
      const nextMsgs = [...(firstConv?.messages || []), { sender: "customer", text }, { sender: "ai", text: reply }];
      const nextConvs = firstConv
        ? [
            {
              ...firstConv,
              language: widgetLang,
              messages: nextMsgs,
              status: isHandover ? "human_handover" : firstConv.status,
              updatedAt: "Just now",
            },
            ...b.conversations.slice(1),
          ]
        : [
            {
              id: `conv-${Date.now()}`,
              visitorName: "Global Visitor",
              language: widgetLang,
              status: isHandover ? "human_handover" : "ai_active",
              updatedAt: "Just now",
              messages: nextMsgs,
            },
          ];

      return {
        ...b,
        messagesUsed: b.messagesUsed + 1,
        conversations: nextConvs,
      };
    });
  };

  const handleViewingSubmit = (e) => {
    e.preventDefault();
    const ag = activeAgency;
    const reqItem = {
      id: `vr-${Date.now().toString().slice(-4)}`,
      leadName: viewingForm.leadName.trim(),
      phone: viewingForm.phone.trim(),
      email: viewingForm.email.trim(),
      country: viewingForm.country || ag.country,
      propertyOrService: viewingForm.propertyOrService || ag.listings[0]?.title || "Property Enquiry",
      preferredDate: viewingForm.preferredDate,
      preferredTime: viewingForm.preferredTime,
      notes: viewingForm.notes.trim(),
      status: "pending_confirmation",
    };

    updateAgency(ag.id, (b) => ({
      ...b,
      viewingRequests: [reqItem, ...b.viewingRequests],
      leads: b.leads.some((l) => l.email.toLowerCase() === reqItem.email.toLowerCase())
        ? b.leads
        : [
            {
              id: `ld-${Date.now()}`,
              name: reqItem.leadName,
              phone: reqItem.phone,
              email: reqItem.email,
              country: reqItem.country,
              language: widgetLang,
              interest: reqItem.propertyOrService,
              notes: `Requested viewing: ${reqItem.preferredDate} ${reqItem.preferredTime}`,
            },
            ...b.leads,
          ],
    }));

    setWidgetMessages((prev) => [
      ...prev,
      {
        sender: "ai",
        text: `Request received for ${reqItem.leadName} (${reqItem.propertyOrService} on ${reqItem.preferredDate} at ${reqItem.preferredTime}). Status is Pending Confirmation until a team member confirms.`,
      },
    ]);

    setViewingForm({
      leadName: "",
      phone: "",
      email: "",
      country: ag.country,
      propertyOrService: ag.listings[0]?.title || "",
      preferredDate: "",
      preferredTime: "",
      notes: "",
    });
    setWidgetMode("chat");
    showToast("Viewing/enquiry request sent (Pending Confirmation).");
  };

  const handleSignup = (e) => {
    e.preventDefault();
    if (!signupForm.agencyName.trim() || !signupForm.ownerName.trim() || !signupForm.email.trim() || signupForm.password.length < 6) {
      showToast("Please fill all required fields (password min 6 characters).");
      return;
    }
    const newId = `ag-${Date.now()}`;
    const created = {
      id: newId,
      ownerName: signupForm.ownerName.trim(),
      ownerEmail: signupForm.email.trim().toLowerCase(),
      publicWidgetToken: `cf_pub_${Math.random().toString(36).slice(2, 10)}`,
      name: signupForm.agencyName.trim(),
      country: signupForm.country,
      city: "",
      region: "",
      postalCode: "",
      streetAddress: "",
      timeZone: TIMEZONES[0],
      currency: signupForm.currency,
      primaryLanguage: signupForm.primaryLanguage,
      supportedLanguages: Array.from(new Set([signupForm.primaryLanguage, "English"])),
      phone: "",
      hours: "Mon–Fri: 9:00 AM – 6:00 PM",
      website: signupForm.website.trim(),
      description: "",
      viewingPolicy: "Viewings are pending until confirmed by an agent.",
      enquiryPolicy: "All enquiries are reviewed by our team.",
      aiInstructions: "Only use approved agency listings, prices, and policies. Offer human handover when unsure.",
      brandColor: "#2563EB",
      planId: signupForm.planId,
      subscriptionStatus: "pending_activation",
      messagesUsed: 0,
      listings: [],
      faqs: [],
      leads: [],
      conversations: [],
      viewingRequests: [],
    };
    setAgencies((prev) => [created, ...prev]);
    setOnboardingAgencyId(newId);
    setWidgetAgencyId(newId);
    setOnboardingStep(1);
    setView("onboarding");
    showToast("Agency account created! Complete onboarding.");
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const em = loginEmail.trim().toLowerCase();
    if (em === "admin@clientflow.ai") {
      setCurrentUser({ role: "super_admin" });
      setView("admin_dashboard");
      showToast("Signed in as Super Admin.");
      return;
    }
    const match = agencies.find((a) => a.ownerEmail.toLowerCase() === em);
    if (match) {
      setCurrentUser({ role: "agency_owner", agencyId: match.id });
      setWidgetAgencyId(match.id);
      setView("owner_dashboard");
      showToast(`Signed in to ${match.name}.`);
      return;
    }
    showToast("Account not found. Try a demo button or register a new agency.");
  };

  const demoSignIn = (role, agencyId = null) => {
    if (role === "super_admin") {
      setCurrentUser({ role: "super_admin" });
      setView("admin_dashboard");
      showToast("Opened Super Admin Dashboard.");
    } else {
      const target = agencies.find((a) => a.id === agencyId) || agencies[0];
      setCurrentUser({ role: "agency_owner", agencyId: target.id });
      handleSelectWidgetAgency(target.id);
      setView("owner_dashboard");
      showToast(`Opened ${target.name} Dashboard.`);
    }
  };

  const signOut = () => {
    setCurrentUser(null);
    setView("marketing");
    showToast("Signed out.");
  };

  const activeMrr = useMemo(() => {
    return agencies.reduce((acc, ag) => {
      if (ag.subscriptionStatus !== "active") return acc;
      const plan = plans.find((p) => p.id === ag.planId);
      return acc + (plan ? Number(plan.priceMonthly) : 0);
    }, 0);
  }, [agencies, plans]);

  const totalPlatformMessages = useMemo(() => {
    return agencies.reduce((acc, ag) => acc + ag.messagesUsed, 0);
  }, [agencies]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-950 text-white text-xs sm:text-sm px-4 py-3 rounded-xl shadow-xl border border-sky-400/40 max-w-sm">
          {toast}
        </div>
      )}

      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <button type="button" onClick={() => setView("marketing")} className="text-left">
            <BrandMark />
          </button>

          {view === "marketing" && (
            <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600">
              <a href="#global-support" className="hover:text-blue-600">Global Markets</a>
              <a href="#features" className="hover:text-blue-600">Features</a>
              <a href="#how-it-works" className="hover:text-blue-600">How It Works</a>
              <a href="#pricing" className="hover:text-blue-600">Pricing</a>
              <a href="#faq" className="hover:text-blue-600">FAQ</a>
              <a href="#contact" className="hover:text-blue-600">Contact</a>
            </nav>
          )}

          <div className="flex items-center gap-2">
            {currentUser?.role === "agency_owner" && (
              <button
                type="button"
                onClick={() => setView("owner_dashboard")}
                className="px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-blue-50 text-blue-700 hover:bg-blue-100"
              >
                Agency Dashboard
              </button>
            )}
            {currentUser?.role === "super_admin" && (
              <button
                type="button"
                onClick={() => setView("admin_dashboard")}
                className="px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-slate-900 text-white hover:bg-slate-800"
              >
                Super Admin
              </button>
            )}
            {!currentUser ? (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setAuthTab("login");
                    setView("auth");
                  }}
                  className="px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-100"
                >
                  Log In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthTab("signup");
                    setView("auth");
                  }}
                  className="px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-xs"
                >
                  Get Your AI Assistant
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={signOut}
                className="px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold border border-slate-300 text-slate-700 hover:bg-slate-100"
              >
                Sign Out
              </button>
            )}
          </div>
        </div>
      </header>

      {view === "marketing" && (
        <main className="flex-1">
          <section className="bg-gradient-to-br from-slate-950 via-blue-950 to-blue-900 text-white py-14 lg:py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-sky-400/30 text-sky-200 text-xs font-semibold">
                  <span>Global Real Estate AI · USA, Canada, UK & Europe, Africa, Asia, Australia & Middle East</span>
                </div>
                <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                  Your 24/7 AI Business Assistant for Real Estate Worldwide
                </h1>
                <p className="text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
                  <strong>CLIENTFLOW AI</strong> powers property enquiries, multi-currency listings (<code>XAF</code>, <code>NGN</code>, <code>GHS</code>, <code>ZAR</code>, <code>USD</code>, <code>CAD</code>, <code>GBP</code>, <code>EUR</code>, <code>AED</code>, <code>AUD</code>), multi-language chat, international leads, and viewing requests for real estate companies everywhere.
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setAuthTab("signup");
                      setView("auth");
                    }}
                    className="px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm shadow-lg"
                  >
                    Get Your AI Assistant
                  </button>
                  <button
                    type="button"
                    onClick={() => demoSignIn("agency_owner", "ag-bonapriso-realty")}
                    className="px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-sm"
                  >
                    Cameroon Agency Demo (XAF · FR/EN)
                  </button>
                  <button
                    type="button"
                    onClick={() => demoSignIn("agency_owner", "ag-northstar-canada")}
                    className="px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-sm"
                  >
                    Canada Agency Demo (CAD)
                  </button>
                  <button
                    type="button"
                    onClick={() => demoSignIn("super_admin")}
                    className="px-4 py-3.5 rounded-xl bg-slate-900/80 hover:bg-slate-900 border border-slate-700 text-slate-200 text-xs sm:text-sm font-medium"
                  >
                    Super Admin
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="bg-white text-slate-900 rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
                  <div className="bg-slate-950 text-white p-4 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <div className="text-[11px] uppercase tracking-wider text-sky-400 font-bold">Global Widget Sandbox</div>
                        <div className="text-sm font-bold">{activeAgency.name}</div>
                      </div>
                      <span className="text-xs px-2.5 py-1 rounded-full bg-blue-600/30 border border-sky-400/30 text-sky-200 font-semibold">
                        {activeAgency.currency}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <select
                        aria-label="Choose real estate agency"
                        value={widgetAgencyId}
                        onChange={(e) => handleSelectWidgetAgency(e.target.value)}
                        className="bg-slate-800 text-white rounded-lg px-2.5 py-1.5 border border-slate-700"
                      >
                        {agencies.map((a) => (
                          <option key={a.id} value={a.id}>
                            {a.name} ({a.country})
                          </option>
                        ))}
                      </select>
                      <select
                        aria-label="Choose visitor language"
                        value={widgetLang}
                        onChange={(e) => setWidgetLang(e.target.value)}
                        className="bg-slate-800 text-white rounded-lg px-2.5 py-1.5 border border-slate-700"
                      >
                        {LANGUAGES.map((l) => (
                          <option key={l} value={l}>
                            Language: {l}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="flex border-b border-slate-200 text-xs font-semibold bg-slate-50">
                    <button
                      type="button"
                      onClick={() => setWidgetMode("chat")}
                      className={`flex-1 py-2.5 ${widgetMode === "chat" ? "text-blue-600 border-b-2 border-blue-600 bg-white" : "text-slate-600"}`}
                    >
                      AI Property Chat
                    </button>
                    <button
                      type="button"
                      onClick={() => setWidgetMode("viewing")}
                      className={`flex-1 py-2.5 ${widgetMode === "viewing" ? "text-blue-600 border-b-2 border-blue-600 bg-white" : "text-slate-600"}`}
                    >
                      Request Viewing / Enquiry
                    </button>
                  </div>

                  {widgetMode === "chat" ? (
                    <div className="p-4 space-y-3">
                      <div className="h-56 overflow-y-auto space-y-2.5 pr-1">
                        {widgetMessages.map((m, i) => (
                          <div
                            key={i}
                            className={`text-xs sm:text-sm p-3 rounded-xl max-w-[88%] leading-relaxed ${
                              m.sender === "customer"
                                ? "ml-auto bg-blue-600 text-white"
                                : "bg-slate-100 text-slate-800 border border-slate-200"
                            }`}
                          >
                            {m.text}
                          </div>
                        ))}
                      </div>
                      <form onSubmit={handleWidgetSend} className="flex gap-2">
                        <input
                          type="text"
                          value={widgetInput}
                          onChange={(e) => setWidgetInput(e.target.value)}
                          placeholder="Ask about listings, currency prices, or human agent..."
                          className="flex-1 text-xs sm:text-sm border border-slate-300 rounded-xl px-3 py-2"
                        />
                        <button type="submit" className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold">
                          Send
                        </button>
                      </form>
                    </div>
                  ) : (
                    <form onSubmit={handleViewingSubmit} className="p-4 space-y-2 text-xs">
                      <div className="font-semibold text-slate-700">Submit Viewing or Consultation Request</div>
                      <input
                        required
                        type="text"
                        placeholder="Visitor / Buyer / Renter full name *"
                        value={viewingForm.leadName}
                        onChange={(e) => setViewingForm({ ...viewingForm, leadName: e.target.value })}
                        className="w-full border border-slate-300 rounded-lg px-3 py-2"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          required
                          type="text"
                          placeholder="Phone with code (e.g. +237... / +1...)"
                          value={viewingForm.phone}
                          onChange={(e) => setViewingForm({ ...viewingForm, phone: e.target.value })}
                          className="border border-slate-300 rounded-lg px-2.5 py-2"
                        />
                        <input
                          required
                          type="email"
                          placeholder="Email address *"
                          value={viewingForm.email}
                          onChange={(e) => setViewingForm({ ...viewingForm, email: e.target.value })}
                          className="border border-slate-300 rounded-lg px-2.5 py-2"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <select
                          value={viewingForm.country}
                          onChange={(e) => setViewingForm({ ...viewingForm, country: e.target.value })}
                          className="border border-slate-300 rounded-lg px-2.5 py-2"
                        >
                          {COUNTRIES.map((c) => (
                            <option key={c} value={c}>{c}</option>
                          ))}
                        </select>
                        <select
                          value={viewingForm.propertyOrService}
                          onChange={(e) => setViewingForm({ ...viewingForm, propertyOrService: e.target.value })}
                          className="border border-slate-300 rounded-lg px-2.5 py-2"
                        >
                          {activeAgency.listings.map((l) => (
                            <option key={l.id} value={l.title}>{l.title}</option>
                          ))}
                          <option value="General Property Enquiry">General Property Enquiry</option>
                        </select>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          required
                          type="date"
                          value={viewingForm.preferredDate}
                          onChange={(e) => setViewingForm({ ...viewingForm, preferredDate: e.target.value })}
                          className="border border-slate-300 rounded-lg px-2.5 py-2"
                        />
                        <input
                          required
                          type="text"
                          placeholder="Preferred time (e.g. 2:00 PM)"
                          value={viewingForm.preferredTime}
                          onChange={(e) => setViewingForm({ ...viewingForm, preferredTime: e.target.value })}
                          className="border border-slate-300 rounded-lg px-2.5 py-2"
                        />
                      </div>
                      <input
                        type="text"
                        placeholder="Notes or questions"
                        value={viewingForm.notes}
                        onChange={(e) => setViewingForm({ ...viewingForm, notes: e.target.value })}
                        className="w-full border border-slate-300 rounded-lg px-3 py-2"
                      />
                      <button type="submit" className="w-full py-2.5 rounded-lg bg-blue-600 text-white font-semibold">
                        Submit Request (Pending Confirmation)
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </section>

          <section id="global-support" className="py-14 bg-white border-b border-slate-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-blue-600">Borderless Real Estate SaaS</div>
                <h2 className="text-3xl font-bold text-slate-950 mt-1">Built for Real Estate Markets Worldwide</h2>
                <p className="text-sm text-slate-600 mt-2 max-w-3xl">
                  No single-country restrictions on registration, property listings, currencies, languages, or buyer/renter enquiries.
                </p>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                {[
                  { region: "United States & Canada", detail: "USD & CAD pricing, North American addresses, phone codes (+1), and time zones." },
                  { region: "UK, Europe & Middle East", detail: "GBP, EUR, AED & more; English, French, Spanish, Portuguese, Arabic, and international formats." },
                  { region: "Africa (Cameroon, Nigeria, Ghana, SA)", detail: "XAF, NGN, GHS, ZAR & more; French, English, and international numbers (+237, +234, +233, +27)." },
                  { region: "Asia, Australia & Global Buyers", detail: "AUD & international currencies; global investors and relocators enquire from anywhere." },
                ].map((r, i) => (
                  <div key={i} className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="font-bold text-slate-900">{r.region}</div>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{r.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="features" className="py-16 max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: "Per-Agency Currency & Pricing", desc: "Enter property and advisory prices in your agency's chosen currency without forcing USD conversions." },
                { title: "Multi-Language AI Responses", desc: "Communicate with global prospects in English, French, Spanish, Portuguese, Arabic, and more." },
                { title: "Strict Tenant Isolation & Guardrails", desc: "Each agency has isolated data and an AI grounded strictly in approved listings, hours, and policies." },
              ].map((f, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200">
                  <h3 className="font-bold text-lg text-slate-900">{f.title}</h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="how-it-works" className="py-14 bg-white border-y border-slate-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 grid md:grid-cols-3 gap-6">
              {[
                { step: "Step 1", title: "Register & Set Locale", desc: "Choose any country, currency, primary/supported languages, time zone, hours, and international address." },
                { step: "Step 2", title: "Publish Listings & FAQs", desc: "Add properties for sale or rental, advisory services, approved prices, and viewing policies." },
                { step: "Step 3", title: "Embed Widget & Confirm Leads", desc: "Deploy your agency widget snippet and review viewing requests, chats, and leads in your dashboard." },
              ].map((s, i) => (
                <div key={i} className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="text-xs font-bold text-blue-600 uppercase">{s.step}</div>
                  <h3 className="font-bold text-slate-900 mt-1">{s.title}</h3>
                  <p className="text-sm text-slate-600 mt-1.5">{s.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="pricing" className="py-16 bg-slate-950 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="text-center max-w-2xl mx-auto mb-10">
                <div className="text-xs font-bold uppercase tracking-wider text-sky-400">Subscription Plans</div>
                <h2 className="text-3xl font-bold mt-1">Simple Plans for Real Estate Teams</h2>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                {plans.map((p) => (
                  <div
                    key={p.id}
                    className={`rounded-2xl p-6 flex flex-col justify-between ${
                      p.popular ? "bg-blue-600 ring-2 ring-sky-300" : "bg-slate-900 border border-slate-800"
                    }`}
                  >
                    <div>
                      <div className="text-xs font-bold uppercase opacity-80">{p.badge}</div>
                      <h3 className="text-xl font-bold mt-2">{p.name}</h3>
                      <div className="mt-2 flex items-baseline gap-1">
                        <span className="text-4xl font-extrabold">${p.priceMonthly}</span>
                        <span className="text-sm opacity-80">/month</span>
                      </div>
                      <p className="text-xs opacity-90 mt-2">{p.description}</p>
                      <ul className="mt-4 space-y-2 text-sm">
                        {p.features.map((feat, idx) => (
                          <li key={idx}>✓ {feat}</li>
                        ))}
                      </ul>
                    </div>
                    {p.checkoutUrl ? (
                      <a
                        href={p.checkoutUrl}
                        target="_top"
                        rel="noopener noreferrer"
                        className={`mt-6 block text-center w-full py-2.5 rounded-xl text-sm font-semibold ${
                          p.popular ? "bg-white text-blue-700" : "bg-blue-600 hover:bg-blue-500 text-white"
                        }`}
                      >
                        Subscribe
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setSignupForm((prev) => ({ ...prev, planId: p.id }));
                          setAuthTab("signup");
                          setView("auth");
                        }}
                        className={`mt-6 w-full py-2.5 rounded-xl text-sm font-semibold ${
                          p.popular ? "bg-white text-blue-700" : "bg-blue-600 text-white"
                        }`}
                      >
                        Get Your AI Assistant
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="faq" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 space-y-3">
              <h2 className="text-2xl font-bold text-slate-950 mb-3">Frequently Asked Questions</h2>
              {MARKETING_FAQS.map((item, idx) => (
                <div key={idx} className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                    className="w-full px-5 py-4 text-left font-semibold text-sm flex items-center justify-between"
                  >
                    <span>{item.q}</span>
                    <span className="text-blue-600 font-bold ml-3">{openFaq === idx ? "−" : "+"}</span>
                  </button>
                  {openFaq === idx && (
                    <div className="px-5 pb-4 text-sm text-slate-600 border-t border-slate-100 pt-3">{item.a}</div>
                  )}
                </div>
              ))}
            </div>

            <div id="contact" className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200 h-fit">
              <h3 className="text-xl font-bold text-slate-950">Contact CLIENTFLOW AI</h3>
              <p className="text-xs text-slate-600 mt-1">
                California, USA · Email:{" "}
                <a href="mailto:clientflowa8@gmail.com" className="text-blue-600 underline font-medium">
                  clientflowa8@gmail.com
                </a>
              </p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  showToast(`Enquiry recorded for clientflowa8@gmail.com (${contactDraft.name || "visitor"}).`);
                  setContactDraft({ name: "", email: "", message: "" });
                }}
                className="mt-4 space-y-3 text-sm"
              >
                <input
                  required
                  type="text"
                  placeholder="Your name"
                  value={contactDraft.name}
                  onChange={(e) => setContactDraft({ ...contactDraft, name: e.target.value })}
                  className="w-full border border-slate-300 rounded-xl px-3.5 py-2"
                />
                <input
                  required
                  type="email"
                  placeholder="Your email"
                  value={contactDraft.email}
                  onChange={(e) => setContactDraft({ ...contactDraft, email: e.target.value })}
                  className="w-full border border-slate-300 rounded-xl px-3.5 py-2"
                />
                <textarea
                  required
                  rows={3}
                  placeholder="How can we help your real estate business?"
                  value={contactDraft.message}
                  onChange={(e) => setContactDraft({ ...contactDraft, message: e.target.value })}
                  className="w-full border border-slate-300 rounded-xl px-3.5 py-2"
                />
                <button type="submit" className="w-full py-2.5 rounded-xl bg-blue-600 text-white font-semibold">
                  Send Message
                </button>
              </form>
            </div>
          </section>
        </main>
      )}

      {view === "auth" && (
        <div className="flex-1 py-10 px-4 max-w-xl mx-auto w-full">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
            <div className="flex gap-2 mb-6 bg-slate-100 p-1 rounded-xl">
              <button
                type="button"
                onClick={() => setAuthTab("login")}
                className={`flex-1 py-2 rounded-lg text-sm font-semibold ${
                  authTab === "login" ? "bg-white text-slate-950 shadow-2xs" : "text-slate-600"
                }`}
              >
                Log In
              </button>
              <button
                type="button"
                onClick={() => setAuthTab("signup")}
                className={`flex-1 py-2 rounded-lg text-sm font-semibold ${
                  authTab === "signup" ? "bg-white text-slate-950 shadow-2xs" : "text-slate-600"
                }`}
              >
                Register Agency
              </button>
            </div>

            {authTab === "login" ? (
              <form onSubmit={handleLogin} className="space-y-4">
                <h2 className="text-2xl font-bold text-slate-950">Sign In</h2>
                <input
                  required
                  type="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="armand@bonaprisorealty.example or admin@clientflow.ai"
                  className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm"
                />
                <input
                  required
                  type="password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Password"
                  className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm"
                />
                <button type="submit" className="w-full py-3 rounded-xl bg-blue-600 text-white font-semibold text-sm">
                  Sign In
                </button>
                <div className="pt-3 border-t border-slate-200 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => demoSignIn("agency_owner", "ag-bonapriso-realty")}
                    className="px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 text-xs font-semibold"
                  >
                    Cameroon Demo (XAF)
                  </button>
                  <button
                    type="button"
                    onClick={() => demoSignIn("agency_owner", "ag-northstar-canada")}
                    className="px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 text-xs font-semibold"
                  >
                    Canada Demo (CAD)
                  </button>
                  <button
                    type="button"
                    onClick={() => demoSignIn("super_admin")}
                    className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-semibold"
                  >
                    Super Admin
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleSignup} className="space-y-3 text-sm">
                <h2 className="text-2xl font-bold text-slate-950">Register Real Estate Company</h2>
                <input
                  required
                  type="text"
                  placeholder="Agency / Brokerage Name *"
                  value={signupForm.agencyName}
                  onChange={(e) => setSignupForm({ ...signupForm, agencyName: e.target.value })}
                  className="w-full border border-slate-300 rounded-xl px-3.5 py-2"
                />
                <div className="grid sm:grid-cols-2 gap-3">
                  <input
                    required
                    type="text"
                    placeholder="Owner / Agent Name *"
                    value={signupForm.ownerName}
                    onChange={(e) => setSignupForm({ ...signupForm, ownerName: e.target.value })}
                    className="border border-slate-300 rounded-xl px-3.5 py-2"
                  />
                  <input
                    required
                    type="email"
                    placeholder="Work Email *"
                    value={signupForm.email}
                    onChange={(e) => setSignupForm({ ...signupForm, email: e.target.value })}
                    className="border border-slate-300 rounded-xl px-3.5 py-2"
                  />
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  <input
                    required
                    type="password"
                    placeholder="Password (min 6 chars) *"
                    value={signupForm.password}
                    onChange={(e) => setSignupForm({ ...signupForm, password: e.target.value })}
                    className="border border-slate-300 rounded-xl px-3.5 py-2"
                  />
                  <select
                    value={signupForm.country}
                    onChange={(e) => setSignupForm({ ...signupForm, country: e.target.value })}
                    className="border border-slate-300 rounded-xl px-3.5 py-2"
                  >
                    {COUNTRIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Preferred Currency</label>
                    <select
                      value={signupForm.currency}
                      onChange={(e) => setSignupForm({ ...signupForm, currency: e.target.value })}
                      className="w-full border border-slate-300 rounded-xl px-3 py-2"
                    >
                      {CURRENCIES.map((cur) => (
                        <option key={cur.code} value={cur.code}>
                          {cur.code} — {cur.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Primary Language</label>
                    <select
                      value={signupForm.primaryLanguage}
                      onChange={(e) => setSignupForm({ ...signupForm, primaryLanguage: e.target.value })}
                      className="w-full border border-slate-300 rounded-xl px-3 py-2"
                    >
                      {LANGUAGES.map((l) => (
                        <option key={l} value={l}>{l}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <input
                  type="url"
                  placeholder="Website URL (optional)"
                  value={signupForm.website}
                  onChange={(e) => setSignupForm({ ...signupForm, website: e.target.value })}
                  className="w-full border border-slate-300 rounded-xl px-3.5 py-2"
                />
                {signupForm.planId === "starter" && (
                  <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 text-xs text-slate-700 space-y-1">
                    <div className="font-semibold text-blue-900">Selected Plan: STARTER ($39/month)</div>
                    <div>
                      After submitting your agency details, you can proceed to Selar checkout to complete your subscription. Account activation remains managed by Super Admin.
                    </div>
                  </div>
                )}
                <button type="submit" className="w-full py-3 rounded-xl bg-blue-600 text-white font-semibold mt-2">
                  Continue to Guided Onboarding
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {view === "onboarding" && (
        <div className="flex-1 py-10 px-4 max-w-2xl mx-auto w-full">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-5">
            <div className="text-xs font-bold uppercase text-blue-600">
              Onboarding Step {onboardingStep} of 2 · {activeAgency.name}
            </div>
            {onboardingStep === 1 ? (
              <div className="space-y-3.5 text-sm">
                <h2 className="text-xl font-bold">International Address, Time Zone & Hours</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="City"
                    value={activeAgency.city}
                    onChange={(e) => updateAgency(activeAgency.id, (b) => ({ ...b, city: e.target.value }))}
                    className="border border-slate-300 rounded-xl px-3 py-2"
                  />
                  <input
                    type="text"
                    placeholder="Region / State / Province"
                    value={activeAgency.region}
                    onChange={(e) => updateAgency(activeAgency.id, (b) => ({ ...b, region: e.target.value }))}
                    className="border border-slate-300 rounded-xl px-3 py-2"
                  />
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Postal / ZIP Code"
                    value={activeAgency.postalCode}
                    onChange={(e) => updateAgency(activeAgency.id, (b) => ({ ...b, postalCode: e.target.value }))}
                    className="border border-slate-300 rounded-xl px-3 py-2"
                  />
                  <input
                    type="text"
                    placeholder="Phone with country code (e.g. +237...)"
                    value={activeAgency.phone}
                    onChange={(e) => updateAgency(activeAgency.id, (b) => ({ ...b, phone: e.target.value }))}
                    className="border border-slate-300 rounded-xl px-3 py-2"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Street / neighborhood address"
                  value={activeAgency.streetAddress}
                  onChange={(e) => updateAgency(activeAgency.id, (b) => ({ ...b, streetAddress: e.target.value }))}
                  className="w-full border border-slate-300 rounded-xl px-3 py-2"
                />
                <div className="grid sm:grid-cols-2 gap-3">
                  <select
                    value={activeAgency.timeZone}
                    onChange={(e) => updateAgency(activeAgency.id, (b) => ({ ...b, timeZone: e.target.value }))}
                    className="border border-slate-300 rounded-xl px-3 py-2"
                  >
                    {TIMEZONES.map((tz) => (
                      <option key={tz} value={tz}>{tz}</option>
                    ))}
                  </select>
                  <input
                    type="text"
                    placeholder="Opening hours"
                    value={activeAgency.hours}
                    onChange={(e) => updateAgency(activeAgency.id, (b) => ({ ...b, hours: e.target.value }))}
                    className="border border-slate-300 rounded-xl px-3 py-2"
                  />
                </div>
                <div className="flex justify-end pt-2">
                  <button
                    type="button"
                    onClick={() => setOnboardingStep(2)}
                    className="px-5 py-2.5 rounded-xl bg-blue-600 text-white font-semibold"
                  >
                    Next: Viewing Policy & AI Rules
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-3.5 text-sm">
                <h2 className="text-xl font-bold">Viewing Policy & AI Guardrails</h2>
                <textarea
                  rows={2}
                  placeholder="Viewing & booking policy"
                  value={activeAgency.viewingPolicy}
                  onChange={(e) => updateAgency(activeAgency.id, (b) => ({ ...b, viewingPolicy: e.target.value }))}
                  className="w-full border border-slate-300 rounded-xl px-3 py-2"
                />
                <textarea
                  rows={3}
                  placeholder="Custom AI instructions"
                  value={activeAgency.aiInstructions}
                  onChange={(e) => updateAgency(activeAgency.id, (b) => ({ ...b, aiInstructions: e.target.value }))}
                  className="w-full border border-slate-300 rounded-xl px-3 py-2"
                />
                {activeAgency.planId === "starter" && (
                  <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 space-y-2.5">
                    <div className="font-bold text-slate-900 text-sm">Complete Starter Plan Purchase on Selar</div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Your agency details are saved. Click below to complete your Starter Plan checkout on Selar. Once your payment is received, our Super Admin team will activate your account.
                    </p>
                    <a
                      href="https://selar.com/52yq20j52k"
                      target="_top"
                      rel="noopener noreferrer"
                      className="block text-center w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-xs"
                    >
                      Proceed to Selar Checkout
                    </a>
                  </div>
                )}
                <div className="flex justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => setOnboardingStep(1)}
                    className="px-4 py-2.5 rounded-xl border border-slate-300 font-semibold"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCurrentUser({ role: "agency_owner", agencyId: activeAgency.id });
                      setView("owner_dashboard");
                      setOwnerTab("overview");
                      showToast("Agency workspace ready!");
                    }}
                    className="px-6 py-2.5 rounded-xl bg-blue-600 text-white font-semibold"
                  >
                    Open Agency Dashboard
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {view === "owner_dashboard" && (
        <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-200 pb-5">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-bold text-slate-950">{activeAgency.name}</h1>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 font-semibold">
                  {activeAgency.city ? `${activeAgency.city}, ` : ""}{activeAgency.country} · {activeAgency.currency}
                </span>
                <span
                  className={`text-xs px-2.5 py-0.5 rounded-full font-semibold ${
                    activeAgency.subscriptionStatus === "active"
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-amber-100 text-amber-800"
                  }`}
                >
                  {activeAgency.subscriptionStatus.replace("_", " ")}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Languages: {activeAgency.supportedLanguages.join(", ")} · Time Zone: {activeAgency.timeZone} · Token: <code>{activeAgency.publicWidgetToken}</code>
              </p>
            </div>
            {activeAgency.subscriptionStatus !== "active" && activeAgency.planId === "starter" && (
              <a
                href="https://selar.com/52yq20j52k"
                target="_top"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold text-center shrink-0"
              >
                Complete Starter Checkout on Selar
              </a>
            )}
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1">
            {[
              { id: "overview", label: "Overview" },
              { id: "listings_faq", label: `Listings & FAQs (${activeAgency.listings.length})` },
              { id: "viewings", label: `Viewing & Enquiry Requests (${activeAgency.viewingRequests.length})` },
              { id: "conversations", label: `Conversations (${activeAgency.conversations.length})` },
              { id: "leads", label: `Leads & Customers (${activeAgency.leads.length})` },
              { id: "settings", label: "Locale, Currency & AI Settings" },
              { id: "widget", label: "Chat Widget & Embed" },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setOwnerTab(t.id)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap ${
                  ownerTab === t.id ? "bg-blue-600 text-white" : "bg-white text-slate-700 border border-slate-200"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {ownerTab === "overview" && (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-slate-200">
                <div className="text-xs text-slate-500">AI Messages Used</div>
                <div className="text-3xl font-extrabold mt-1">{activeAgency.messagesUsed}</div>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200">
                <div className="text-xs text-slate-500">Conversations</div>
                <div className="text-3xl font-extrabold mt-1">{activeAgency.conversations.length}</div>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200">
                <div className="text-xs text-slate-500">Viewing / Enquiry Requests</div>
                <div className="text-3xl font-extrabold mt-1">{activeAgency.viewingRequests.length}</div>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200">
                <div className="text-xs text-slate-500">International Leads</div>
                <div className="text-3xl font-extrabold mt-1">{activeAgency.leads.length}</div>
              </div>
            </div>
          )}

          {ownerTab === "listings_faq" && (
            <div className="grid lg:grid-cols-2 gap-6">
              <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-4">
                <h3 className="font-bold text-lg">Property Listings & Advisory Services</h3>
                <div className="space-y-2.5">
                  {activeAgency.listings.map((lst) => (
                    <div key={lst.id} className="p-3.5 rounded-xl border border-slate-200 text-sm space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-slate-900">{lst.title}</span>
                        <span className="text-xs font-bold text-blue-700">
                          {formatMoney(lst.price, lst.currency || activeAgency.currency)}
                        </span>
                      </div>
                      <div className="text-xs text-slate-500">
                        {lst.listingType} · {lst.neighborhood ? `${lst.neighborhood}, ` : ""}{lst.city}, {lst.country} {lst.postalCode}
                      </div>
                      <div className="text-xs text-slate-600">{lst.summary}</div>
                    </div>
                  ))}
                </div>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!listingDraft.title.trim()) return;
                    updateAgency(activeAgency.id, (b) => ({
                      ...b,
                      listings: [
                        {
                          id: `lst-${Date.now()}`,
                          title: listingDraft.title.trim(),
                          listingType: listingDraft.listingType,
                          price: Number(listingDraft.price) || 0,
                          currency: listingDraft.currency || b.currency,
                          billingNote: listingDraft.billingNote,
                          city: listingDraft.city || b.city,
                          region: listingDraft.region || b.region,
                          country: listingDraft.country || b.country,
                          postalCode: listingDraft.postalCode,
                          neighborhood: listingDraft.neighborhood,
                          available: true,
                          summary: listingDraft.summary.trim(),
                        },
                        ...b.listings,
                      ],
                    }));
                    setListingDraft({
                      title: "",
                      listingType: "Sale",
                      price: "",
                      currency: activeAgency.currency,
                      billingNote: "asking price",
                      city: activeAgency.city,
                      region: activeAgency.region,
                      country: activeAgency.country,
                      postalCode: "",
                      neighborhood: "",
                      summary: "",
                    });
                    showToast("Listing added to isolated agency catalog.");
                  }}
                  className="space-y-2 pt-3 border-t border-slate-100 text-xs"
                >
                  <input
                    required
                    type="text"
                    placeholder="Property or service title *"
                    value={listingDraft.title}
                    onChange={(e) => setListingDraft({ ...listingDraft, title: e.target.value })}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2"
                  />
                  <div className="grid grid-cols-3 gap-2">
                    <select
                      value={listingDraft.listingType}
                      onChange={(e) => setListingDraft({ ...listingDraft, listingType: e.target.value })}
                      className="border border-slate-300 rounded-lg px-2 py-2"
                    >
                      <option value="Sale">Sale</option>
                      <option value="Rental">Rental</option>
                      <option value="Valuation/Advisory">Valuation/Advisory</option>
                    </select>
                    <input
                      required
                      type="number"
                      placeholder="Price *"
                      value={listingDraft.price}
                      onChange={(e) => setListingDraft({ ...listingDraft, price: e.target.value })}
                      className="border border-slate-300 rounded-lg px-2.5 py-2"
                    />
                    <select
                      value={listingDraft.currency}
                      onChange={(e) => setListingDraft({ ...listingDraft, currency: e.target.value })}
                      className="border border-slate-300 rounded-lg px-2 py-2"
                    >
                      {CURRENCIES.map((c) => (
                        <option key={c.code} value={c.code}>{c.code}</option>
                      ))}
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="City"
                      value={listingDraft.city}
                      onChange={(e) => setListingDraft({ ...listingDraft, city: e.target.value })}
                      className="border border-slate-300 rounded-lg px-2.5 py-2"
                    />
                    <input
                      type="text"
                      placeholder="Neighborhood / Postal Code"
                      value={listingDraft.neighborhood}
                      onChange={(e) => setListingDraft({ ...listingDraft, neighborhood: e.target.value })}
                      className="border border-slate-300 rounded-lg px-2.5 py-2"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Property features / notes"
                    value={listingDraft.summary}
                    onChange={(e) => setListingDraft({ ...listingDraft, summary: e.target.value })}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2"
                  />
                  <button type="submit" className="px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold">
                    + Add Listing
                  </button>
                </form>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-4">
                <h3 className="font-bold text-lg">Agency FAQs</h3>
                <div className="space-y-2">
                  {activeAgency.faqs.map((f) => (
                    <div key={f.id} className="p-3 rounded-xl border border-slate-200 text-sm">
                      <div className="font-semibold">Q: {f.question}</div>
                      <div className="text-xs text-slate-600 mt-1">A: {f.answer}</div>
                    </div>
                  ))}
                </div>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!faqDraft.question.trim() || !faqDraft.answer.trim()) return;
                    updateAgency(activeAgency.id, (b) => ({
                      ...b,
                      faqs: [...b.faqs, { id: `faq-${Date.now()}`, question: faqDraft.question.trim(), answer: faqDraft.answer.trim() }],
                    }));
                    setFaqDraft({ question: "", answer: "" });
                    showToast("FAQ added.");
                  }}
                  className="space-y-2 pt-3 border-t border-slate-100 text-xs"
                >
                  <input
                    required
                    type="text"
                    placeholder="Question"
                    value={faqDraft.question}
                    onChange={(e) => setFaqDraft({ ...faqDraft, question: e.target.value })}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2"
                  />
                  <textarea
                    required
                    rows={2}
                    placeholder="Approved answer"
                    value={faqDraft.answer}
                    onChange={(e) => setFaqDraft({ ...faqDraft, answer: e.target.value })}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2"
                  />
                  <button type="submit" className="px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold">
                    + Add FAQ
                  </button>
                </form>
              </div>
            </div>
          )}

          {ownerTab === "viewings" && (
            <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-4">
              <h3 className="font-bold text-lg">Viewing, Consultation & Enquiry Requests</h3>
              {activeAgency.viewingRequests.length === 0 ? (
                <p className="text-sm text-slate-500">No viewing requests yet.</p>
              ) : (
                <div className="space-y-3">
                  {activeAgency.viewingRequests.map((vr) => (
                    <div key={vr.id} className="p-4 rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm">
                      <div className="space-y-1">
                        <div className="font-bold text-slate-900">
                          {vr.leadName} <span className="text-xs font-normal text-slate-500">({vr.country})</span>
                        </div>
                        <div className="text-xs text-slate-600">
                          {vr.phone} · {vr.email}
                        </div>
                        <div className="text-xs font-medium text-slate-800">
                          {vr.propertyOrService} — {vr.preferredDate} at {vr.preferredTime}
                        </div>
                        {vr.notes && <div className="text-xs text-slate-500 italic">{vr.notes}</div>}
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-xs px-2.5 py-1 rounded-full bg-slate-100 font-semibold">
                          {vr.status.replace("_", " ")}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateAgency(activeAgency.id, (b) => ({
                              ...b,
                              viewingRequests: b.viewingRequests.map((x) =>
                                x.id === vr.id ? { ...x, status: "confirmed" } : x
                              ),
                            }))
                          }
                          className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold"
                        >
                          Confirm
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            updateAgency(activeAgency.id, (b) => ({
                              ...b,
                              viewingRequests: b.viewingRequests.map((x) =>
                                x.id === vr.id ? { ...x, status: "declined" } : x
                              ),
                            }))
                          }
                          className="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-semibold"
                        >
                          Decline
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {ownerTab === "conversations" && (
            <div className="space-y-4">
              {activeAgency.conversations.map((c) => (
                <div key={c.id} className="bg-white p-5 rounded-2xl border border-slate-200 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="font-bold text-sm">
                      {c.visitorName} <span className="text-xs font-normal text-slate-500">· Lang: {c.language} · {c.updatedAt}</span>
                    </div>
                    <span
                      className={`text-xs px-2.5 py-1 rounded-full font-semibold ${
                        c.status === "human_handover" ? "bg-amber-100 text-amber-800" : "bg-blue-50 text-blue-700"
                      }`}
                    >
                      {c.status.replace("_", " ")}
                    </span>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-xl space-y-1.5 text-xs sm:text-sm">
                    {c.messages.map((m, i) => (
                      <div key={i}>
                        <strong className="uppercase text-[11px] text-blue-700 mr-2">{m.sender}:</strong>
                        <span>{m.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {ownerTab === "leads" && (
            <div className="bg-white p-5 rounded-2xl border border-slate-200 overflow-x-auto">
              <h3 className="font-bold text-lg mb-3">International Leads & Customers</h3>
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs text-slate-500">
                    <th className="py-2 pr-4">Lead</th>
                    <th className="py-2 pr-4">Country & Phone</th>
                    <th className="py-2 pr-4">Interest</th>
                    <th className="py-2">Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {activeAgency.leads.map((ld) => (
                    <tr key={ld.id} className="border-b border-slate-100">
                      <td className="py-3 pr-4 font-semibold">{ld.name}</td>
                      <td className="py-3 pr-4 text-xs text-slate-600">
                        {ld.country} · {ld.phone} · {ld.email}
                      </td>
                      <td className="py-3 pr-4 text-xs">{ld.interest}</td>
                      <td className="py-3 text-xs text-slate-600">{ld.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {ownerTab === "settings" && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 max-w-3xl space-y-4 text-sm">
              <h3 className="font-bold text-lg">Local Agency Settings, Currency & Languages</h3>
              <div className="grid sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Country</label>
                  <select
                    value={activeAgency.country}
                    onChange={(e) => updateAgency(activeAgency.id, (b) => ({ ...b, country: e.target.value }))}
                    className="w-full border border-slate-300 rounded-xl px-3 py-2"
                  >
                    {COUNTRIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Currency</label>
                  <select
                    value={activeAgency.currency}
                    onChange={(e) => updateAgency(activeAgency.id, (b) => ({ ...b, currency: e.target.value }))}
                    className="w-full border border-slate-300 rounded-xl px-3 py-2"
                  >
                    {CURRENCIES.map((c) => (
                      <option key={c.code} value={c.code}>{c.code}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Time Zone</label>
                  <select
                    value={activeAgency.timeZone}
                    onChange={(e) => updateAgency(activeAgency.id, (b) => ({ ...b, timeZone: e.target.value }))}
                    className="w-full border border-slate-300 rounded-xl px-3 py-2"
                  >
                    {TIMEZONES.map((tz) => (
                      <option key={tz} value={tz}>{tz}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="City"
                  value={activeAgency.city}
                  onChange={(e) => updateAgency(activeAgency.id, (b) => ({ ...b, city: e.target.value }))}
                  className="border border-slate-300 rounded-xl px-3 py-2"
                />
                <input
                  type="text"
                  placeholder="Region / State / Postal Code"
                  value={activeAgency.region}
                  onChange={(e) => updateAgency(activeAgency.id, (b) => ({ ...b, region: e.target.value }))}
                  className="border border-slate-300 rounded-xl px-3 py-2"
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="International phone"
                  value={activeAgency.phone}
                  onChange={(e) => updateAgency(activeAgency.id, (b) => ({ ...b, phone: e.target.value }))}
                  className="border border-slate-300 rounded-xl px-3 py-2"
                />
                <input
                  type="text"
                  placeholder="Opening hours"
                  value={activeAgency.hours}
                  onChange={(e) => updateAgency(activeAgency.id, (b) => ({ ...b, hours: e.target.value }))}
                  className="border border-slate-300 rounded-xl px-3 py-2"
                />
              </div>
              <div>
                <div className="text-xs font-semibold mb-1.5">Supported Assistant Languages</div>
                <div className="flex flex-wrap gap-2">
                  {LANGUAGES.map((lang) => {
                    const active = activeAgency.supportedLanguages.includes(lang);
                    return (
                      <button
                        key={lang}
                        type="button"
                        onClick={() =>
                          updateAgency(activeAgency.id, (b) => ({
                            ...b,
                            supportedLanguages: active
                              ? b.supportedLanguages.filter((x) => x !== lang)
                              : [...b.supportedLanguages, lang],
                          }))
                        }
                        className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                          active ? "bg-blue-600 text-white border-blue-600" : "bg-white text-slate-700 border-slate-300"
                        }`}
                      >
                        {lang}
                      </button>
                    );
                  })}
                </div>
              </div>
              <button
                type="button"
                onClick={() => showToast("Agency settings saved.")}
                className="px-5 py-2.5 rounded-xl bg-blue-600 text-white font-semibold"
              >
                Save Settings
              </button>
            </div>
          )}

          {ownerTab === "widget" && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
              <h3 className="font-bold text-lg">Embeddable Website Widget Snippet</h3>
              <p className="text-xs text-slate-600">
                Uses your public widget token only; private AI and database keys stay server-side.
              </p>
              <pre className="bg-slate-950 text-sky-200 p-4 rounded-xl text-xs overflow-x-auto">
{`<script
  src="https://clientflow-ai.example/widget.js"
  data-widget-token="${activeAgency.publicWidgetToken}"
  data-agency-name="${activeAgency.name}"
  async>
</script>`}
              </pre>
              <button
                type="button"
                onClick={() => showToast("Widget embed snippet copied.")}
                className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-semibold"
              >
                Copy Embed Snippet
              </button>
            </div>
          )}
        </div>
      )}

      {view === "admin_dashboard" && (
        <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
            <div>
              <div className="text-xs font-bold uppercase text-blue-600">Super Admin</div>
              <h1 className="text-2xl font-bold text-slate-950">CLIENTFLOW AI Global Platform Admin</h1>
            </div>
            <div className="flex gap-2">
              {[
                { id: "agencies", label: "Agencies & Status" },
                { id: "plans", label: "Plans & Pricing" },
                { id: "architecture", label: "Selar & Security" },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setAdminTab(t.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold ${
                    adminTab === t.id ? "bg-slate-950 text-white" : "bg-white text-slate-700 border border-slate-200"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200">
              <div className="text-xs text-slate-500">Registered Agencies</div>
              <div className="text-3xl font-extrabold mt-1">{agencies.length}</div>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-slate-200">
              <div className="text-xs text-slate-500">Active Subscriptions</div>
              <div className="text-3xl font-extrabold mt-1">
                {agencies.filter((a) => a.subscriptionStatus === "active").length}
              </div>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-slate-200">
              <div className="text-xs text-slate-500">Active MRR (USD)</div>
              <div className="text-3xl font-extrabold text-blue-700 mt-1">${activeMrr}</div>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-slate-200">
              <div className="text-xs text-slate-500">Total AI Messages</div>
              <div className="text-3xl font-extrabold mt-1">{totalPlatformMessages}</div>
            </div>
          </div>

          {adminTab === "agencies" && (
            <div className="bg-white p-5 rounded-2xl border border-slate-200 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs text-slate-500">
                    <th className="py-2.5 pr-4">Agency</th>
                    <th className="py-2.5 pr-4">Country & Currency</th>
                    <th className="py-2.5 pr-4">Plan</th>
                    <th className="py-2.5 pr-4">Status</th>
                    <th className="py-2.5">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {agencies.map((ag) => (
                    <tr key={ag.id} className="border-b border-slate-100">
                      <td className="py-3 pr-4">
                        <div className="font-bold">{ag.name}</div>
                        <div className="text-xs text-slate-500">{ag.ownerName} · {ag.ownerEmail}</div>
                      </td>
                      <td className="py-3 pr-4 text-xs">
                        {ag.country} · <strong>{ag.currency}</strong>
                      </td>
                      <td className="py-3 pr-4 text-xs font-semibold uppercase">{ag.planId}</td>
                      <td className="py-3 pr-4">
                        <span
                          className={`text-xs px-2.5 py-1 rounded-full font-semibold ${
                            ag.subscriptionStatus === "active"
                              ? "bg-emerald-100 text-emerald-800"
                              : ag.subscriptionStatus === "suspended"
                              ? "bg-rose-100 text-rose-800"
                              : "bg-amber-100 text-amber-800"
                          }`}
                        >
                          {ag.subscriptionStatus.replace("_", " ")}
                        </span>
                      </td>
                      <td className="py-3 space-x-2">
                        <button
                          type="button"
                          onClick={() => {
                            updateAgency(ag.id, (b) => ({ ...b, subscriptionStatus: "active" }));
                            showToast(`Activated ${ag.name}.`);
                          }}
                          className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-xs font-semibold"
                        >
                          Activate
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            updateAgency(ag.id, (b) => ({ ...b, subscriptionStatus: "suspended" }));
                            showToast(`Suspended ${ag.name}.`);
                          }}
                          className="px-2.5 py-1 rounded-lg bg-rose-600 text-white text-xs font-semibold"
                        >
                          Suspend
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {adminTab === "plans" && (
            <div className="grid md:grid-cols-3 gap-5">
              {plans.map((p) => (
                <div key={p.id} className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3">
                  <div className="font-bold text-lg">{p.name}</div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Monthly Price (USD)</label>
                    <input
                      type="number"
                      value={p.priceMonthly}
                      onChange={(e) => {
                        const val = Number(e.target.value) || 0;
                        setPlans((prev) => prev.map((x) => (x.id === p.id ? { ...x, priceMonthly: val } : x)));
                      }}
                      className="w-full border border-slate-300 rounded-lg px-3 py-1.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Monthly Message Limit</label>
                    <input
                      type="number"
                      value={p.monthlyMessages}
                      onChange={(e) => {
                        const val = Number(e.target.value) || 0;
                        setPlans((prev) => prev.map((x) => (x.id === p.id ? { ...x, monthlyMessages: val } : x)));
                      }}
                      className="w-full border border-slate-300 rounded-lg px-3 py-1.5 text-sm"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => showToast(`Saved ${p.name}.`)}
                    className="w-full py-2 rounded-lg bg-blue-600 text-white text-xs font-semibold"
                  >
                    Save Plan
                  </button>
                </div>
              ))}
            </div>
          )}

          {adminTab === "architecture" && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-2 text-sm text-slate-700">
              <h3 className="font-bold text-lg text-slate-950">Selar Webhook & Security Readiness</h3>
              <p>
                Super Admins can activate or suspend subscriptions immediately, while verified Selar webhooks (<code>/api/webhooks/selar</code>) can automate plan activations once <code>SELAR_WEBHOOK_SECRET</code> is configured on the server.
              </p>
            </div>
          )}
        </div>
      )}

      <footer className="bg-slate-950 text-slate-300 py-8 border-t border-slate-800 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
          <BrandMark darkBg />
          <div className="space-y-0.5 sm:text-right">
            <div>CLIENTFLOW AI · California, USA · Global Real Estate Platform</div>
            <div>
              Contact:{" "}
              <a href="mailto:clientflowa8@gmail.com" className="text-sky-400 underline">
                clientflowa8@gmail.com
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

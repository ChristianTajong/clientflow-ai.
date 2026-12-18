import React, { useState, useEffect, useMemo, useCallback } from "react";
import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = import.meta.env?.VITE_SUPABASE_URL || "";
const SUPABASE_ANON_KEY = import.meta.env?.VITE_SUPABASE_ANON_KEY || "";
const IS_SUPABASE_CONFIGURED = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

const supabase = IS_SUPABASE_CONFIGURED
  ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;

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

const SELAR_LIFETIME_URL = "https://selar.com/6l7k458657";
const SELAR_STARTER_URL = SELAR_LIFETIME_URL;

const INITIAL_PLANS = [
  {
    id: "lifetime",
    name: "LIFETIME ACCESS",
    priceMonthly: 30,
    monthlyMessages: 10000,
    badge: "One-Time Payment",
    checkoutUrl: SELAR_LIFETIME_URL,
    description: "Get permanent access to CLIENTFLOW AI and build your business with a 24/7 AI assistant.",
    features: [
      "Limited-time launch offer: $30 one-time payment — no monthly subscription",
      "10,000 AI assistant messages",
      "AI assistant for multiple business types",
      "Products, services, listings and FAQs management",
      "Customer enquiries and lead management",
      "Conversation management and human handover",
      "Website chat widget and embed code",
      "Multi-language and multi-currency support",
      "Business dashboard and account access",
    ],
  },
];

function formatMoney(amount, currencyCode = "USD") {
  const num = Number(amount) || 0;
  const meta = CURRENCIES.find((c) => c.code === currencyCode);
  const symbol = meta ? meta.symbol : `${currencyCode} `;
  return `${symbol}${num.toLocaleString()} ${currencyCode}`;
}

const DEMO_AGENCIES = [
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
    ],
    faqs: [
      {
        id: "faq-cm-1",
        question: "Do you help diaspora buyers in Europe or North America inspect properties?",
        answer: "Yes! We coordinate scheduled physical tours with local family/representatives and share verified property details after a viewing request is confirmed by our team.",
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
];

const MARKETING_FAQS = [
  {
    q: "What types of businesses can use CLIENTFLOW AI?",
    a: "CLIENTFLOW AI supports real estate agencies, hotels, restaurants, cafés, salons, spas, retail shops, clinics, healthcare providers, travel agencies, car dealerships, and many other businesses.",
  },
  {
    q: "How does the AI assistant work?",
    a: "Each business gets its own AI assistant that helps answer customer questions, explain products and services, capture enquiries, and connect customers with staff.",
  },
  {
    q: "Does CLIENTFLOW AI support multiple currencies and languages?",
    a: "Yes. Businesses can configure their preferred currency, country, time zone, and supported languages. The assistant responds using the business's approved information.",
  },
  {
    q: "Can businesses manage their customers?",
    a: "Yes. Businesses can manage enquiries, leads, conversations, bookings, and customer requests through their own dashboard.",
  },
  {
    q: "Does the AI automatically confirm bookings or payments?",
    a: "No. Important bookings, appointments, orders, and payment-related decisions remain subject to staff review and confirmation.",
  },
  {
    q: "How much does CLIENTFLOW AI cost?",
    a: "CLIENTFLOW AI Lifetime Access is currently available for a limited-time promotional price of $30 USD, paid once. There is no monthly subscription.",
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

function mapDbAgency(row, extras = {}) {
  return {
    id: row.id,
    ownerId: row.owner_id,
    ownerName: row.owner_name || "",
    ownerEmail: row.owner_email || "",
    publicWidgetToken: row.public_widget_token || "",
    name: row.name || "",
    businessType: row.business_type || "real_estate",
    country: row.country || "Cameroon",
    city: row.city || "",
    region: row.region || "",
    postalCode: row.postal_code || "",
    streetAddress: row.street_address || "",
    timeZone: row.time_zone || TIMEZONES[0],
    currency: row.currency || "USD",
    primaryLanguage: row.primary_language || "English",
    supportedLanguages: Array.isArray(row.supported_languages) ? row.supported_languages : ["English"],
    phone: row.phone || "",
    hours: row.hours || "Mon–Fri: 9:00 AM – 6:00 PM",
    website: row.website || "",
    description: row.description || "",
    viewingPolicy: row.viewing_policy || "Viewings are pending until confirmed by an agent.",
    enquiryPolicy: row.enquiry_policy || "All enquiries are reviewed by our team.",
    aiInstructions: row.ai_instructions || "",
    brandColor: row.brand_color || "#2563EB",
    planId: row.plan_id || "lifetime",
    subscriptionStatus: row.subscription_status || "pending_activation",
    messagesUsed: Number(row.messages_used) || 0,
    createdAt: row.created_at,
    listings: extras.listings || [],
    faqs: extras.faqs || [],
    leads: extras.leads || [],
    conversations: extras.conversations || [],
    viewingRequests: extras.viewingRequests || [],
  };
}

export default function App() {
  const isPublicWidgetRoute = new URLSearchParams(window.location.search).has("widget");
  const [plans, setPlans] = useState(INITIAL_PLANS);
  const [agencies, setAgencies] = useState(IS_SUPABASE_CONFIGURED ? [] : DEMO_AGENCIES);
  const [publicSandboxAgencies, setPublicSandboxAgencies] = useState(IS_SUPABASE_CONFIGURED ? [] : DEMO_AGENCIES);
  const [currentUser, setCurrentUser] = useState(null);
  const [authInitializing, setAuthInitializing] = useState(IS_SUPABASE_CONFIGURED);
  const [authBusy, setAuthBusy] = useState(false);

  const [view, setView] = useState("marketing");
  const [authTab, setAuthTab] = useState("login");
  const [authError, setAuthError] = useState("");
  const [authNotice, setAuthNotice] = useState("");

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
    planId: "lifetime",
    businessType: "real_estate",
  });
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [resetEmail, setResetEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [onboardingStep, setOnboardingStep] = useState(1);
  const [onboardingAgencyId, setOnboardingAgencyId] = useState(null);

  const [widgetAgencyId, setWidgetAgencyId] = useState(IS_SUPABASE_CONFIGURED ? "" : DEMO_AGENCIES[0].id);
  const [widgetLang, setWidgetLang] = useState("English");
  const [widgetMode, setWidgetMode] = useState("chat");
  const [selectedPublicListingId, setSelectedPublicListingId] = useState(null);
  const [widgetInput, setWidgetInput] = useState("");
  const [widgetMessages, setWidgetMessages] = useState([
    {
      sender: "ai",
      text: "Hello! Welcome to CLIENTFLOW AI. Ask about products, services, pricing, opening hours, or make an enquiry.",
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
  const [listingPhotos, setListingPhotos] = useState([]);
  const [faqDraft, setFaqDraft] = useState({ question: "", answer: "" });
  const [contactDraft, setContactDraft] = useState({ name: "", email: "", message: "" });

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 4000);
  }, []);

  const loadPublicPlatformData = useCallback(async () => {
    if (!supabase) return;
    try {
      const { data: dbPlans } = await supabase
        .from("subscription_plans")
        .select("*")
        .eq("is_active", true)
        .order("price", { ascending: true });

      if (dbPlans && dbPlans.length > 0) {
        setPlans(
          dbPlans.map((p) => ({
            id: p.id,
            name: p.name,
            priceMonthly: p.id === "lifetime" || String(p.name || "").toLowerCase() === "lifetime access" ? 30 : Number(p.price),
            monthlyMessages: Number(p.message_limit),
            currency: p.currency || "USD",
            badge: p.badge || "One-Time Payment",
            popular: false,
            checkoutUrl: SELAR_LIFETIME_URL,
            description: p.description || "",
            features: Array.isArray(p.features) ? p.features : [],
          }))
        );
      }
const params = new URLSearchParams(window.location.search);
      const requestedWidgetToken = params.get("widget");

      if (requestedWidgetToken) {
        const { data: pubAgencies, error: pubError } = await supabase.rpc(
          "get_public_widget_agency",
          { p_widget_token: requestedWidgetToken }
        );

        if (pubError) throw pubError;

        // Supabase/PostgREST can wrap a JSON RPC result in an array,
        // a named function column, or a result property. Unwrap all
        // supported shapes until we reach the actual agency row(s).
        const unwrapPublicAgencyRows = (value) => {
          if (!value) return [];
          if (Array.isArray(value)) {
            return value.flatMap((item) => unwrapPublicAgencyRows(item));
          }
          if (typeof value !== "object") return [];
          if (value.id) return [value];
          if (Array.isArray(value.result) || (value.result && typeof value.result === "object")) {
            return unwrapPublicAgencyRows(value.result);
          }
          if (
            Array.isArray(value.get_public_widget_agency) ||
            (value.get_public_widget_agency && typeof value.get_public_widget_agency === "object")
          ) {
            return unwrapPublicAgencyRows(value.get_public_widget_agency);
          }
          return [];
        };
        const agencyRows = unwrapPublicAgencyRows(pubAgencies);

        if (agencyRows.length > 0) {
          const mapped = agencyRows.map((a) => ({
      id: a.id,
      publicWidgetToken: a.public_widget_token,
      name: a.name,
      businessType: a.business_type || "real_estate",
      country: a.country,
      city: a.city || "",
      region: a.region || "",
      postalCode: a.postal_code || "",
      streetAddress: a.street_address || "",
      timeZone: a.time_zone || TIMEZONES[0],
      currency: a.currency || "USD",
      primaryLanguage: a.primary_language || "English",
      supportedLanguages: Array.isArray(a.supported_languages)
        ? a.supported_languages
        : ["English"],
      phone: a.phone || "",
      hours: a.hours || "",
      subscriptionStatus: a.subscription_status || "active",
      listings: (Array.isArray(a.listings) ? a.listings : []).map((l, listingIndex) => ({
        ...l,
        id: l.id || l.listing_id || l.title || `listing-${listingIndex}`,
        title: l.title || l.name || "Untitled offer",
        listingType: l.listing_type || l.listingType || a.business_type || "Product / Service",
        price: Number(l.price ?? 0),
        currency: l.currency || a.currency || "USD",
        city: l.city || l.location || a.city || "",
        region: l.region || a.region || "",
        country: l.country || a.country || "",
        summary: l.summary || l.description || "",
        available: l.available === undefined || l.available === null
          ? true
          : l.available === true || String(l.available).toLowerCase() === "true",
        isPublished: l.is_published === false || l.published === false ? false : true,
        photoUrls: Array.isArray(l.photo_urls)
          ? l.photo_urls
          : Array.isArray(l.photoUrls)
            ? l.photoUrls
            : Array.isArray(l.images)
              ? l.images.map((photo) => typeof photo === "string" ? photo : photo?.url).filter(Boolean)
              : [],
        billingNote: l.billing_note || l.billingNote || "",
        neighborhood: l.neighborhood || "",
      })),
      faqs: Array.isArray(a.faqs) ? a.faqs : [],
    }));

          setPublicSandboxAgencies(mapped);
          setWidgetAgencyId(mapped[0].id);
        } else {
          console.warn("CLIENTFLOW AI public widget RPC returned no agency rows:", pubAgencies);
          setPublicSandboxAgencies([]);
        }
      }
    } catch (err) {
      console.error("CLIENTFLOW AI public widget data could not be loaded:", err);
      setPublicSandboxAgencies([]);
    }
  }, []);

  const loadAuthenticatedWorkspace = useCallback(async (authUser) => {
    if (!supabase || !authUser) return;

    const { data: profile, error: profErr } = await supabase
      .from("profiles")
      .select("id, email, full_name, role")
      .eq("id", authUser.id)
      .maybeSingle();

    if (profErr) {
      setAuthError("Unable to load account profile. Ensure the Supabase SQL migration has been run.");
      setAuthInitializing(false);
      return;
    }

    const role = profile?.role || "agency_owner";

    if (role === "super_admin") {
      const { data: allAgencies, error: agErr } = await supabase
        .from("agencies")
        .select("*")
        .order("created_at", { ascending: false });

      if (agErr) {
        setAuthError(agErr.message);
        setAuthInitializing(false);
        return;
      }

      const mappedAll = (allAgencies || []).map((row) => mapDbAgency(row));
      setAgencies(mappedAll);
      setCurrentUser({
        id: authUser.id,
        email: authUser.email,
        role: "super_admin",
        agencyId: null,
      });
      setView("admin_dashboard");
      setAuthInitializing(false);
      return;
    }

    const { data: myAgencyRow, error: myAgErr } = await supabase
      .from("agencies")
      .select("*")
      .eq("owner_id", authUser.id)
      .maybeSingle();

    if (myAgErr || !myAgencyRow) {
      setCurrentUser({
        id: authUser.id,
        email: authUser.email,
        role: "agency_owner",
        agencyId: null,
      });
      setAuthInitializing(false);
      return;
    }

    const [listingsRes, faqsRes, leadsRes, convsRes, viewingsRes] = await Promise.all([
      supabase.from("property_listings").select("*").eq("agency_id", myAgencyRow.id).order("created_at", { ascending: false }),
      supabase.from("agency_faqs").select("*").eq("agency_id", myAgencyRow.id).order("created_at", { ascending: false }),
      supabase.from("leads").select("*").eq("agency_id", myAgencyRow.id).order("created_at", { ascending: false }),
      supabase.from("conversations").select("*").eq("agency_id", myAgencyRow.id).order("updated_at", { ascending: false }),
      supabase.from("viewing_requests").select("*").eq("agency_id", myAgencyRow.id).order("created_at", { ascending: false }),
    ]);

    const fullAgency = mapDbAgency(myAgencyRow, {
      listings: (listingsRes.data || []).map((l) => ({
        id: l.id,
        title: l.title,
        listingType: l.listing_type,
        price: Number(l.price),
        currency: l.currency,
        billingNote: l.billing_note || "",
        city: l.city || "",
        region: l.region || "",
        country: l.country || "",
        postalCode: l.postal_code || "",
        neighborhood: l.neighborhood || "",
        available: Boolean(l.available),
        summary: l.summary || "",
        photoUrls: Array.isArray(l.photo_urls) ? l.photo_urls : [],
      })),
      faqs: (faqsRes.data || []).map((f) => ({
        id: f.id,
        question: f.question,
        answer: f.answer,
      })),
      leads: (leadsRes.data || []).map((ld) => ({
        id: ld.id,
        name: ld.name,
        phone: ld.phone || "",
        email: ld.email || "",
        country: ld.country || "",
        language: ld.language || "English",
        interest: ld.interest || "",
        notes: ld.notes || "",
      })),
      conversations: (convsRes.data || []).map((c) => ({
        id: c.id,
        visitorName: c.visitor_name || "Website Visitor",
        language: c.language || "English",
        status: c.status || "ai_active",
        updatedAt: c.updated_at ? new Date(c.updated_at).toLocaleString() : "Recent",
        messages: Array.isArray(c.messages) ? c.messages : [],
      })),
      viewingRequests: (viewingsRes.data || []).map((vr) => ({
        id: vr.id,
        leadName: vr.lead_name,
        phone: vr.phone || "",
        email: vr.email || "",
        country: vr.country || "",
        propertyOrService: vr.property_or_service || "",
        preferredDate: vr.preferred_date || "",
        preferredTime: vr.preferred_time || "",
        notes: vr.notes || "",
        status: vr.status || "pending_confirmation",
      })),
    });

    setAgencies([fullAgency]);
    setOnboardingAgencyId(fullAgency.id);
    setWidgetAgencyId(fullAgency.id);
    setListingDraft((prev) => ({
      ...prev,
      currency: fullAgency.currency,
      country: fullAgency.country,
      city: fullAgency.city,
    }));
    setCurrentUser({
      id: authUser.id,
      email: authUser.email,
      role: "agency_owner",
      agencyId: fullAgency.id,
    });
    setView("owner_dashboard");
    setAuthInitializing(false);
  }, []);

  useEffect(() => {
    if (!supabase) {
      setAuthInitializing(false);
      return;
    }

    let mounted = true;
    loadPublicPlatformData();

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!mounted) return;
      if (session?.user) {
        loadAuthenticatedWorkspace(session.user);
      } else {
        setAuthInitializing(false);
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (!mounted) return;
      if (event === "PASSWORD_RECOVERY") {
        setAuthTab("update_password");
        setView("auth");
        setAuthInitializing(false);
        return;
      }
      if (session?.user) {
        loadAuthenticatedWorkspace(session.user);
      } else if (event === "SIGNED_OUT") {
        setCurrentUser(null);
        setAgencies([]);
        setView("marketing");
        setAuthInitializing(false);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [loadAuthenticatedWorkspace, loadPublicPlatformData]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sharedToken = params.get("widget");
    if (!sharedToken) return;
    const pool = IS_SUPABASE_CONFIGURED ? publicSandboxAgencies : agencies;
    const found = pool.find((a) => a.publicWidgetToken === sharedToken);
    if (found) {
      setWidgetAgencyId(found.id);
      setWidgetLang(found.supportedLanguages?.[0] || found.primaryLanguage || "English");
    }
  }, [publicSandboxAgencies, agencies]);

  const activeAgency = useMemo(() => {
    if (!isPublicWidgetRoute && currentUser?.agencyId) {
      return agencies.find((a) => a.id === currentUser.agencyId) || agencies[0] || null;
    }
    if (!isPublicWidgetRoute && onboardingAgencyId) {
      return agencies.find((a) => a.id === onboardingAgencyId) || null;
    }
    const sandboxList = IS_SUPABASE_CONFIGURED ? publicSandboxAgencies : agencies;
    return sandboxList.find((a) => a.id === widgetAgencyId) || sandboxList[0] || null;
  }, [agencies, publicSandboxAgencies, currentUser, onboardingAgencyId, widgetAgencyId, isPublicWidgetRoute]);

  const sandboxPool = IS_SUPABASE_CONFIGURED ? publicSandboxAgencies : agencies;

  const updateAgency = async (agencyId, updater, dbPatch = null) => {
    setAgencies((prev) => prev.map((a) => (a.id === agencyId ? updater(a) : a)));
    if (supabase && dbPatch) {
      const { error } = await supabase.from("agencies").update(dbPatch).eq("id", agencyId);
      if (error) {
        showToast(`Save error: ${error.message}`);
      }
    }
  };

  const handleSelectWidgetAgency = (id) => {
    setWidgetAgencyId(id);
    const ag = sandboxPool.find((a) => a.id === id);
    if (!ag) return;
    const defaultLang = ag.supportedLanguages?.[0] || ag.primaryLanguage || "English";
    setWidgetLang(defaultLang);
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
            ? `Bonjour ! Bienvenue chez ${ag.name} (${ag.city || ag.country}). Comment puis-je vous aider ?`
            : defaultLang === "Spanish"
            ? `¡Hola! Bienvenido a ${ag.name} (${ag.city || ag.country}). ¿Cómo puedo ayudarte?`
            : `Hello! Welcome to ${ag.name} (${ag.city || ag.country}). How can I help you today?`,
      },
    ]);
  };

  const buildAiResponse = (ag, userText, lang) => {
    if (!ag) return "No agency selected.";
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
        return `J'ai signalé cette discussion pour un transfert vers un conseiller humain de ${ag.name} (${ag.phone || ag.ownerEmail || "équipe"}).`;
      }
      if (lang === "Spanish") {
        return `He marcado esta conversación para transferencia a un asesor humano de ${ag.name} (${ag.phone || "equipo"}).`;
      }
      return `I have flagged this conversation for human handover so a team member at ${ag.name} (${ag.phone || "agency team"}) can follow up.`;
    }

    const matchedFaq = (ag.faqs || []).find((f) =>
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
      q.includes("product") ||
      q.includes("service") ||
      q.includes("menu") ||
      q.includes("room") ||
      q.includes("bien")
    ) {
      if (!ag.listings || !ag.listings.length) {
        return lang === "French"
          ? `Aucune offre n'est encore publiée pour ${ag.name}. Je peux transmettre votre demande à un membre de l'équipe.`
          : `No products, services, or listings are published yet for ${ag.name}. I can pass your enquiry to a team member.`;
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
        return `Voici les offres approuvées chez ${ag.name} : ${list}.`;
      }
      if (lang === "Spanish") {
        return `Estas son las ofertas aprobadas de ${ag.name}: ${list}.`;
      }
      return `Here are the approved products, services, and listings for ${ag.name}: ${list}.`;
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

  const handleWidgetSend = async (e) => {
    e.preventDefault();
    const text = widgetInput.trim();
    if (!text || !activeAgency) return;

    const ag = activeAgency;
    setWidgetInput("");

    // Use the secure Supabase Edge Function for live Gemini responses.
    // The service-role-only database functions are never called from the browser.
    if (supabase && ag.publicWidgetToken) {
      let visitorToken = "";
      try {
        const storageKey = `clientflow_visitor_${ag.publicWidgetToken}`;
        visitorToken = window.localStorage.getItem(storageKey) || "";
        if (!visitorToken) {
          visitorToken = window.crypto?.randomUUID?.() ||
            `visitor_${Date.now()}_${Math.random().toString(36).slice(2)}`;
          window.localStorage.setItem(storageKey, visitorToken);
        }
      } catch {
        visitorToken = `visitor_${Date.now()}_${Math.random().toString(36).slice(2)}`;
      }

      try {
        const { data, error } = await supabase.functions.invoke(
          "clientflow-ai-assistant",
          {
            body: {
              widgetToken: ag.publicWidgetToken,
              message: text,
              language: widgetLang,
              visitorToken,
            },
          }
        );

        if (error) throw error;
        if (!data || typeof data.reply !== "string" || !data.reply.trim()) {
          throw new Error(data?.error || "The AI assistant did not return a reply.");
        }

        const reply = data.reply.trim();
        setWidgetMessages((prev) => [
          ...prev,
          { sender: "customer", text },
          { sender: "ai", text: reply },
        ]);

        // Refresh the signed-in agency dashboard from the database.
        if (currentUser?.agencyId === ag.id) {
          const [{ data: refreshedConvs }, { data: refreshedAgency }] = await Promise.all([
            supabase
              .from("conversations")
              .select("*")
              .eq("agency_id", ag.id)
              .order("updated_at", { ascending: false }),
            supabase
              .from("agencies")
              .select("messages_used")
              .eq("id", ag.id)
              .maybeSingle(),
          ]);

          updateAgency(ag.id, (b) => ({
            ...b,
            messagesUsed: Number(refreshedAgency?.messages_used ?? b.messagesUsed),
            conversations: refreshedConvs
              ? refreshedConvs.map((c) => ({
                  id: c.id,
                  visitorName: c.visitor_name || "Website Visitor",
                  language: c.language || "English",
                  status: c.status || "ai_active",
                  updatedAt: c.updated_at
                    ? new Date(c.updated_at).toLocaleString()
                    : "Just now",
                  messages: Array.isArray(c.messages) ? c.messages : [],
                }))
              : b.conversations,
          }));
        }
        return;
      } catch (err) {
        console.error("CLIENTFLOW AI assistant error:", err);
        // Keep the widget usable if the network or Edge Function is temporarily unavailable.
        // This local fallback is not counted as a server-processed AI message.
        const fallbackReply = buildAiResponse(ag, text, widgetLang);
        setWidgetMessages((prev) => [
          ...prev,
          { sender: "customer", text },
          { sender: "ai", text: fallbackReply },
        ]);
        return;
      }
    }

    // Local demo/sandbox mode when Supabase is not configured.
    const reply = buildAiResponse(ag, text, widgetLang);
    const isHandover =
      reply.toLowerCase().includes("human handover") ||
      reply.toLowerCase().includes("transfert vers un conseiller") ||
      reply.toLowerCase().includes("asesor humano");

    setWidgetMessages((prev) => [
      ...prev,
      { sender: "customer", text },
      { sender: "ai", text: reply },
    ]);

    updateAgency(ag.id, (b) => {
      const firstConv = b.conversations?.[0];
      const nextMsgs = [
        ...(firstConv?.messages || []),
        { sender: "customer", text },
        { sender: "ai", text: reply },
      ];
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

  const handleViewingSubmit = async (e) => {
    e.preventDefault();
    if (!activeAgency) return;
    const ag = activeAgency;
    const reqItem = {
      id: `vr-${Date.now().toString().slice(-4)}`,
      leadName: viewingForm.leadName.trim(),
      phone: viewingForm.phone.trim(),
      email: viewingForm.email.trim(),
      country: viewingForm.country || ag.country,
      propertyOrService: viewingForm.propertyOrService || ag.listings?.[0]?.title || "Property Enquiry",
      preferredDate: viewingForm.preferredDate,
      preferredTime: viewingForm.preferredTime,
      notes: viewingForm.notes.trim(),
      status: "pending_confirmation",
    };

    if (supabase && ag.publicWidgetToken) {
      const { error } = await supabase.rpc("submit_public_viewing_request", {
        p_widget_token: ag.publicWidgetToken,
        p_lead_name: reqItem.leadName,
        p_phone: reqItem.phone,
        p_email: reqItem.email,
        p_country: reqItem.country,
        p_language: widgetLang,
        p_property_or_service: reqItem.propertyOrService,
        p_preferred_date: reqItem.preferredDate,
        p_preferred_time: reqItem.preferredTime,
        p_notes: reqItem.notes,
      });
      if (error) {
        showToast(`Could not submit viewing request: ${error.message}`);
        return;
      }
      if (currentUser?.agencyId === ag.id) {
        const [{ data: vrs }, { data: lds }] = await Promise.all([
          supabase.from("viewing_requests").select("*").eq("agency_id", ag.id).order("created_at", { ascending: false }),
          supabase.from("leads").select("*").eq("agency_id", ag.id).order("created_at", { ascending: false }),
        ]);
        updateAgency(ag.id, (b) => ({
          ...b,
          viewingRequests: (vrs || []).map((vr) => ({
            id: vr.id,
            leadName: vr.lead_name,
            phone: vr.phone || "",
            email: vr.email || "",
            country: vr.country || "",
            propertyOrService: vr.property_or_service || "",
            preferredDate: vr.preferred_date || "",
            preferredTime: vr.preferred_time || "",
            notes: vr.notes || "",
            status: vr.status || "pending_confirmation",
          })),
          leads: (lds || []).map((ld) => ({
            id: ld.id,
            name: ld.name,
            phone: ld.phone || "",
            email: ld.email || "",
            country: ld.country || "",
            language: ld.language || "English",
            interest: ld.interest || "",
            notes: ld.notes || "",
          })),
        }));
      }
    } else {
      updateAgency(ag.id, (b) => ({
        ...b,
        viewingRequests: [reqItem, ...(b.viewingRequests || [])],
        leads: (b.leads || []).some((l) => l.email.toLowerCase() === reqItem.email.toLowerCase())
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
              ...(b.leads || []),
            ],
      }));
    }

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
      propertyOrService: ag.listings?.[0]?.title || "",
      preferredDate: "",
      preferredTime: "",
      notes: "",
    });
    setWidgetMode("chat");
    showToast("Viewing/enquiry request saved (Pending Confirmation).");
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setAuthError("");
    setAuthNotice("");

    const agencyName = signupForm.agencyName.trim();
    const ownerName = signupForm.ownerName.trim();
    const email = signupForm.email.trim().toLowerCase();
    const password = signupForm.password;

    if (!agencyName || !ownerName || !email || password.length < 8) {
      setAuthError("Please fill all required fields and use a password of at least 8 characters.");
      return;
    }

    if (!supabase) {
      setAuthError("Supabase environment variables (VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY) are not configured yet.");
      return;
    }

    setAuthBusy(true);
    try {
      const widgetToken = `cf_pub_${crypto.randomUUID().replace(/-/g, "").slice(0, 16)}`;

      const { data: signUpData, error: signUpErr } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: window.location.origin,
          data: {
            full_name: ownerName,
            role: "agency_owner",
            business_type: signupForm.businessType,
            agency_name: agencyName,
            country: signupForm.country,
            currency: signupForm.currency,
            primary_language: signupForm.primaryLanguage,
            website: signupForm.website.trim(),
            plan_id: signupForm.planId,
            public_widget_token: widgetToken,
          },
        },
      });

      if (signUpErr) {
        setAuthError(signUpErr.message);
        setAuthBusy(false);
        return;
      }

      if (!signUpData.session) {
        setAuthNotice(
          "Registration saved! Please check your email inbox to confirm your email address, then log in with your email and password."
        );
        setAuthTab("login");
        setLoginEmail(email);
        setAuthBusy(false);
        return;
      }

      const userId = signUpData.user.id;
      const { data: existingAg } = await supabase
        .from("agencies")
        .select("*")
        .eq("owner_id", userId)
        .maybeSingle();

      let agencyRow = existingAg;
      if (!agencyRow) {
        const { data: insertedAg, error: insErr } = await supabase
          .from("agencies")
          .insert({
            owner_id: userId,
            owner_name: ownerName,
            owner_email: email,
            public_widget_token: widgetToken,
            name: agencyName,
            business_type: signupForm.businessType,
            country: signupForm.country,
            time_zone: TIMEZONES[0],
            currency: signupForm.currency,
            primary_language: signupForm.primaryLanguage,
            supported_languages: Array.from(new Set([signupForm.primaryLanguage, "English"])),
            website: signupForm.website.trim(),
            plan_id: signupForm.planId,
            subscription_status: "pending_activation",
          })
          .select("*")
          .single();

        if (insErr) {
          setAuthError(`Account created, but agency setup failed: ${insErr.message}`);
          setAuthBusy(false);
          return;
        }
        agencyRow = insertedAg;
      }

      const mapped = mapDbAgency(agencyRow);
      setAgencies([mapped]);
      setOnboardingAgencyId(mapped.id);
      setWidgetAgencyId(mapped.id);
      setCurrentUser({
        id: userId,
        email,
        role: "agency_owner",
        agencyId: mapped.id,
      });
      setOnboardingStep(1);
      setView("onboarding");
      showToast("Agency account permanently saved! Complete onboarding.");
    } catch (err) {
      setAuthError(err?.message || "Unexpected error during registration.");
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError("");
    setAuthNotice("");

    const email = loginEmail.trim().toLowerCase();
    const password = loginPassword;

    if (!email || !password) {
      setAuthError("Please enter both your email address and password.");
      return;
    }

    if (!supabase) {
      setAuthError("Supabase is not configured yet. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in Vercel.");
      return;
    }

    setAuthBusy(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        setAuthError(error.message || "Invalid email or password.");
        setAuthBusy(false);
        return;
      }

      setLoginPassword("");
      await loadAuthenticatedWorkspace(data.user);
      showToast("Signed in securely.");
    } catch (err) {
      setAuthError(err?.message || "Unable to sign in.");
    } finally {
      setAuthBusy(false);
    }
  };

  const handlePasswordResetRequest = async (e) => {
    e.preventDefault();
    setAuthError("");
    setAuthNotice("");
    const email = resetEmail.trim().toLowerCase();
    if (!email) {
      setAuthError("Please enter your account email address.");
      return;
    }
    if (!supabase) {
      setAuthError("Supabase is not configured yet.");
      return;
    }
    setAuthBusy(true);
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: window.location.origin,
      });
      if (error) {
        setAuthError(error.message);
      } else {
        setAuthNotice("Password reset link sent! Check your email inbox to choose a new password.");
      }
    } finally {
      setAuthBusy(false);
    }
  };

  const handleUpdateRecoveredPassword = async (e) => {
    e.preventDefault();
    setAuthError("");
    setAuthNotice("");
    if (newPassword.length < 8) {
      setAuthError("New password must be at least 8 characters.");
      return;
    }
    if (!supabase) return;
    setAuthBusy(true);
    try {
      const { error } = await supabase.auth.updateUser({ password: newPassword });
      if (error) {
        setAuthError(error.message);
      } else {
        setNewPassword("");
        showToast("Password updated successfully!");
        const { data } = await supabase.auth.getUser();
        if (data?.user) {
          await loadAuthenticatedWorkspace(data.user);
        } else {
          setAuthTab("login");
        }
      }
    } finally {
      setAuthBusy(false);
    }
  };

  const demoSignIn = (role, agencyId = null) => {
    if (IS_SUPABASE_CONFIGURED) {
      setAuthTab("login");
      setView("auth");
      showToast("Live Supabase authentication is active. Please sign in with your email and password.");
      return;
    }
    if (role === "super_admin") {
      setCurrentUser({ id: "demo-admin", email: "admin@demo.local", role: "super_admin", agencyId: null });
      setView("admin_dashboard");
      showToast("Opened Sandbox Super Admin Preview.");
    } else {
      const target = agencies.find((a) => a.id === agencyId) || agencies[0];
      setCurrentUser({ id: "demo-owner", email: target.ownerEmail, role: "agency_owner", agencyId: target.id });
      handleSelectWidgetAgency(target.id);
      setView("owner_dashboard");
      showToast(`Opened Sandbox ${target.name} Preview.`);
    }
  };

  const signOut = async () => {
    if (supabase) {
      await supabase.auth.signOut();
    }
    setCurrentUser(null);
    setOnboardingAgencyId(null);
    if (IS_SUPABASE_CONFIGURED) {
      setAgencies([]);
    }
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

  if (authInitializing) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 text-center space-y-2 shadow-xs">
          <div className="font-bold text-slate-900">Restoring CLIENTFLOW AI Session...</div>
          <div className="text-xs text-slate-500">Verifying authenticated credentials with Supabase</div>
        </div>
      </div>
    );
  }

  if (isPublicWidgetRoute) {
    if (!activeAgency) {
      return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
            <div className="text-lg font-bold text-slate-900">Business catalogue unavailable</div>
            <p className="mt-2 text-sm text-slate-600">We couldn't load this business's public catalogue. Please check the link or contact the business.</p>
          </div>
        </div>
      );
    }

    const publicListings = (activeAgency.listings || []).filter(
      (listing) => listing.available !== false && listing.isPublished !== false
    );
    const selectedPublicListing = publicListings.find((listing) => String(listing.id) === String(selectedPublicListingId));

    return (
      <div className="min-h-screen bg-slate-50 text-slate-900">
        <header className="bg-slate-950 text-white shadow-sm">
          <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-sky-300">Official Business Catalogue</div>
              <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold">{activeAgency.name}</h1>
              <p className="mt-1 text-sm text-slate-300">{[activeAgency.city, activeAgency.region, activeAgency.country].filter(Boolean).join(", ")}</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded-full border border-sky-400/30 bg-blue-600/20 px-3 py-1.5 text-xs font-semibold text-sky-100">{activeAgency.currency || "USD"}</span>
              <select aria-label="Choose visitor language" value={widgetLang} onChange={(e) => setWidgetLang(e.target.value)} className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-xs text-white">
                {(activeAgency.supportedLanguages?.length ? activeAgency.supportedLanguages : LANGUAGES).map((language) => <option key={language} value={language}>{language}</option>)}
              </select>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-10">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-950">Explore our listings</h2>
              <p className="mt-1 text-sm text-slate-600">Browse our published products, services and offers. Select any item to see its details.</p>
            </div>
            <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700">{publicListings.length} available {publicListings.length === 1 ? "listing" : "listings"}</span>
          </div>

          {publicListings.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
              <div className="text-lg font-bold text-slate-800">No listings published yet</div>
              <p className="mt-2 text-sm text-slate-500">Please check back later or contact the business for assistance.</p>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {publicListings.map((listing) => (
                <article key={listing.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                  {listing.photoUrls?.length > 0 ? (
                    <div className="grid grid-cols-2 gap-1 bg-slate-100">
                      {listing.photoUrls.slice(0, 4).map((url, index) => (
                        <img key={`${listing.id}-photo-${index}`} src={url} alt={`${listing.title} photo ${index + 1}`} loading="lazy" className={`h-40 w-full object-cover ${index === 0 && listing.photoUrls.length === 1 ? "col-span-2" : ""}`} />
                      ))}
                    </div>
                  ) : (
                    <div className="flex h-40 items-center justify-center bg-slate-100 text-sm text-slate-500">No photo uploaded</div>
                  )}
                  <div className="space-y-2 p-4">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-bold text-slate-950">{listing.title}</h3>
                      <span className="shrink-0 rounded-full bg-slate-100 px-2 py-1 text-[10px] font-semibold text-slate-600">{listing.listingType}</span>
                    </div>
                    <div className="text-lg font-extrabold text-blue-700">{formatMoney(listing.price, listing.currency || activeAgency.currency)} {listing.billingNote ? <span className="text-xs font-medium text-slate-500">{listing.billingNote}</span> : null}</div>
                    {listing.summary && <p className="text-sm leading-relaxed text-slate-600">{listing.summary}</p>}
                    {(listing.neighborhood || listing.city || listing.region || listing.country) && <p className="text-xs text-slate-500">{[listing.neighborhood, listing.city, listing.region, listing.country].filter(Boolean).join(", ")}</p>}
                    <div className="flex gap-2 pt-1">
                      <button type="button" onClick={() => setSelectedPublicListingId(selectedPublicListingId === listing.id ? null : listing.id)} className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50">{selectedPublicListingId === listing.id ? "Hide details" : "View details"}</button>
                      <button type="button" onClick={() => { setViewingForm((previous) => ({ ...previous, country: activeAgency.country || previous.country, propertyOrService: listing.title })); setWidgetMode("viewing"); document.getElementById("public-customer-help")?.scrollIntoView({ behavior: "smooth", block: "start" }); }} className="flex-1 rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-700">Enquire</button>
                    </div>
                    {selectedPublicListing?.id === listing.id && (
                      <div className="mt-2 rounded-xl bg-slate-50 p-3 text-xs text-slate-700">
                        <div><strong>Type:</strong> {listing.listingType}</div>
                        <div><strong>Price:</strong> {formatMoney(listing.price, listing.currency || activeAgency.currency)} {listing.billingNote}</div>
                        <div><strong>Availability:</strong> Available</div>
                        {listing.summary && <p className="mt-2">{listing.summary}</p>}
                        {listing.photoUrls?.length > 0 && <div className="mt-2 grid grid-cols-2 gap-2">{listing.photoUrls.map((url, index) => <a key={`full-${listing.id}-${index}`} href={url} target="_blank" rel="noreferrer"><img src={url} alt={`${listing.title} full view ${index + 1}`} loading="lazy" className="h-28 w-full rounded-lg object-cover" /></a>)}</div>}
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}

          <section id="public-customer-help" className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-wrap border-b border-slate-200 bg-slate-50">
              <button type="button" onClick={() => setWidgetMode("chat")} className={`flex-1 px-4 py-3 text-sm font-bold ${widgetMode === "chat" ? "border-b-2 border-blue-600 bg-white text-blue-700" : "text-slate-600"}`}>Ask the AI assistant</button>
              <button type="button" onClick={() => setWidgetMode("viewing")} className={`flex-1 px-4 py-3 text-sm font-bold ${widgetMode === "viewing" ? "border-b-2 border-blue-600 bg-white text-blue-700" : "text-slate-600"}`}>Send an enquiry</button>
            </div>
            {widgetMode === "chat" ? (
              <div className="space-y-3 p-4 sm:p-6">
                <p className="text-sm text-slate-600">Need help choosing, comparing listings or finding a detail? Ask the assistant.</p>
                <div className="max-h-72 space-y-2 overflow-y-auto rounded-xl bg-slate-50 p-3">
                  {widgetMessages.map((message, index) => <div key={index} className={`max-w-[88%] whitespace-pre-wrap rounded-xl p-3 text-sm ${message.sender === "customer" ? "ml-auto bg-blue-600 text-white" : "border border-slate-200 bg-white text-slate-800"}`}>{message.text}</div>)}
                </div>
                <form onSubmit={handleWidgetSend} className="flex gap-2">
                  <input type="text" value={widgetInput} onChange={(e) => setWidgetInput(e.target.value)} placeholder="Ask about a product, service, price or listing..." className="min-w-0 flex-1 rounded-xl border border-slate-300 px-3 py-3 text-sm" />
                  <button type="submit" className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700">Send</button>
                </form>
              </div>
            ) : (
              <form onSubmit={handleViewingSubmit} className="grid gap-3 p-4 text-sm sm:grid-cols-2 sm:p-6">
                <div className="sm:col-span-2 text-sm text-slate-600">Request a viewing, appointment or consultation. Your request remains pending until the business team confirms it.</div>
                <input required type="text" placeholder="Your full name *" value={viewingForm.leadName} onChange={(e) => setViewingForm({ ...viewingForm, leadName: e.target.value })} className="rounded-lg border border-slate-300 px-3 py-2.5" />
                <input required type="tel" placeholder="Phone number *" value={viewingForm.phone} onChange={(e) => setViewingForm({ ...viewingForm, phone: e.target.value })} className="rounded-lg border border-slate-300 px-3 py-2.5" />
                <input required type="email" placeholder="Email address *" value={viewingForm.email} onChange={(e) => setViewingForm({ ...viewingForm, email: e.target.value })} className="rounded-lg border border-slate-300 px-3 py-2.5" />
                <select value={viewingForm.propertyOrService} onChange={(e) => setViewingForm({ ...viewingForm, propertyOrService: e.target.value })} className="rounded-lg border border-slate-300 px-3 py-2.5">
                  {publicListings.map((listing) => <option key={listing.id} value={listing.title}>{listing.title}</option>)}
                  <option value="General Enquiry">General enquiry</option>
                </select>
                <input required type="date" value={viewingForm.preferredDate} onChange={(e) => setViewingForm({ ...viewingForm, preferredDate: e.target.value })} className="rounded-lg border border-slate-300 px-3 py-2.5" />
                <input required type="text" placeholder="Preferred time * (e.g. 2:00 PM)" value={viewingForm.preferredTime} onChange={(e) => setViewingForm({ ...viewingForm, preferredTime: e.target.value })} className="rounded-lg border border-slate-300 px-3 py-2.5" />
                <textarea placeholder="What would you like to know?" value={viewingForm.notes} onChange={(e) => setViewingForm({ ...viewingForm, notes: e.target.value })} className="min-h-20 rounded-lg border border-slate-300 px-3 py-2.5 sm:col-span-2" />
                <button type="submit" className="rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white hover:bg-blue-700 sm:col-span-2">Submit request</button>
              </form>
            )}
          </section>
        </main>
        <footer className="border-t border-slate-200 bg-white px-4 py-5 text-center text-xs text-slate-500">Powered by CLIENTFLOW AI</footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-950 text-white text-xs sm:text-sm px-4 py-3 rounded-xl shadow-xl border border-sky-400/40 max-w-sm">
          {toast}
        </div>
      )}

      {!IS_SUPABASE_CONFIGURED && (
        <div className="bg-amber-50 border-b border-amber-200 px-4 py-2 text-center text-xs text-amber-900">
          <strong>Setup Required:</strong> Add <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> in your Vercel Project Environment Variables to enable live database &amp; persistent login.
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
                    setAuthError("");
                    setAuthNotice("");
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
                    setAuthError("");
                    setAuthNotice("");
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
                  <span>Global Business AI · USA, Canada, UK &amp; Europe, Africa, Asia, Australia &amp; Middle East</span>
                </div>
                <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                  Your 24/7 AI Business Assistant for Businesses Worldwide
                </h1>
                <p className="text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
                  <strong>CLIENTFLOW AI</strong> powers customer enquiries, products and services (<code>XAF</code>, <code>NGN</code>, <code>GHS</code>, <code>ZAR</code>, <code>USD</code>, <code>CAD</code>, <code>GBP</code>, <code>EUR</code>, <code>AED</code>, <code>AUD</code>), multi-language chat, international leads, and viewing requests for businesses worldwide.
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setAuthError("");
                      setAuthNotice("");
                      setAuthTab("signup");
                      setView("auth");
                    }}
                    className="px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm shadow-lg"
                  >
                    Get Your AI Assistant
                  </button>
                  {!IS_SUPABASE_CONFIGURED ? (
                    <>
                      <button
                        type="button"
                        onClick={() => demoSignIn("agency_owner", "ag-bonapriso-realty")}
                        className="px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-sm"
                      >
                        Cameroon Agency Demo (XAF · FR/EN)
                      </button>
                      <button
                        type="button"
                        onClick={() => demoSignIn("super_admin")}
                        className="px-4 py-3.5 rounded-xl bg-slate-900/80 hover:bg-slate-900 border border-slate-700 text-slate-200 text-xs sm:text-sm font-medium"
                      >
                        Super Admin
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setAuthError("");
                        setAuthNotice("");
                        setAuthTab("login");
                        setView("auth");
                      }}
                      className="px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-sm"
                    >
                      Client &amp; Admin Portal Login
                    </button>
                  )}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="bg-white text-slate-900 rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
                  <div className="bg-slate-950 text-white p-4 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <div className="text-[11px] uppercase tracking-wider text-sky-400 font-bold">Global Widget Sandbox</div>
                        <div className="text-sm font-bold">{activeAgency?.name || "CLIENTFLOW AI Assistant"}</div>
                      </div>
                      <span className="text-xs px-2.5 py-1 rounded-full bg-blue-600/30 border border-sky-400/30 text-sky-200 font-semibold">
                        {activeAgency?.currency || "USD"}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <select
                        aria-label="Choose business"
                        value={activeAgency?.id || ""}
                        onChange={(e) => handleSelectWidgetAgency(e.target.value)}
                        className="bg-slate-800 text-white rounded-lg px-2.5 py-1.5 border border-slate-700"
                      >
                        {sandboxPool.length === 0 ? (
                          <option value="">No active public agencies yet</option>
                        ) : (
                          sandboxPool.map((a) => (
                            <option key={a.id} value={a.id}>
                              {a.name} ({a.country})
                            </option>
                          ))
                        )}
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
                          placeholder="Phone with code"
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
                          {(activeAgency?.listings || []).map((l) => (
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
                <div className="text-xs font-bold uppercase tracking-wider text-blue-600">Borderless Business AI</div>
                <h2 className="text-3xl font-bold text-slate-950 mt-1">Built for Businesses Worldwide</h2>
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
                { title: "Per-Agency Currency & Pricing", desc: "Enter product, service, or property prices in your business's chosen currency without forcing USD conversions." },
                { title: "Multi-Language AI Responses", desc: "Communicate with global prospects in English, French, Spanish, Portuguese, Arabic, and more." },
                { title: "Strict Tenant Isolation & Guardrails", desc: "Each agency has isolated data protected by PostgreSQL Row Level Security and grounded strictly in approved listings." },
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
                { step: "Step 2", title: "Subscribe & Activate", desc: "Complete your Starter checkout via Selar so Super Admin can verify payment and activate your agency." },
                { step: "Step 3", title: "Manage Listings & Leads", desc: "Log in anytime from any browser to manage products, services, listings, FAQs, bookings, enquiries, and customer chats." },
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
                <div className="text-xs font-bold uppercase tracking-wider text-sky-400">Lifetime Access</div>
                <h2 className="text-3xl font-bold mt-1">One-Time Lifetime Access for Every Business</h2>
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
                        {p.id === "lifetime" && (
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-[10px] uppercase tracking-wide opacity-70">Regular price</span>
                            <span className="text-lg text-slate-400 line-through">$100</span>
                            <span className="text-[10px] font-extrabold uppercase tracking-wide bg-emerald-400 text-slate-950 px-2 py-1 rounded-full">70% OFF</span>
                          </div>
                        )}
                        <span className="text-4xl font-extrabold">${p.priceMonthly}</span>
                        <span className="text-sm opacity-80">one-time</span>
                        {p.id === "lifetime" && <div className="text-xs font-semibold text-emerald-300 mt-1">Limited-time launch promotion</div>}
                      </div>
                      <p className="text-xs opacity-90 mt-2">{p.description}</p>
                      <ul className="mt-4 space-y-2 text-sm">
                        {p.features.map((feat, idx) => (
                          <li key={idx}>✓ {feat}</li>
                        ))}
                      </ul>
                    </div>
                    {p.id === "lifetime" ? (
                      <a
                        href={SELAR_LIFETIME_URL}
                        target="_top"
                        rel="noopener noreferrer"
                        className={`mt-6 block text-center w-full py-2.5 rounded-xl text-sm font-semibold ${
                          p.popular ? "bg-white text-blue-700" : "bg-blue-600 hover:bg-blue-500 text-white"
                        }`}
                      >
                        Get Lifetime Access
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setSignupForm((prev) => ({ ...prev, planId: p.id }));
                          setAuthError("");
                          setAuthNotice("");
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
                  placeholder="How can we help your business?"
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
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
            {authTab !== "update_password" && (
              <div className="flex gap-2 bg-slate-100 p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => {
                    setAuthError("");
                    setAuthNotice("");
                    setAuthTab("login");
                  }}
                  className={`flex-1 py-2 rounded-lg text-sm font-semibold ${
                    authTab === "login" ? "bg-white text-slate-950 shadow-2xs" : "text-slate-600"
                  }`}
                >
                  Log In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthError("");
                    setAuthNotice("");
                    setAuthTab("signup");
                  }}
                  className={`flex-1 py-2 rounded-lg text-sm font-semibold ${
                    authTab === "signup" ? "bg-white text-slate-950 shadow-2xs" : "text-slate-600"
                  }`}
                >
                  Register Agency
                </button>
              </div>
            )}

            {authError && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 font-medium">
                {authError}
              </div>
            )}
            {authNotice && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-medium">
                {authNotice}
              </div>
            )}

            {authTab === "login" && (
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <h2 className="text-2xl font-bold text-slate-950">Sign In</h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Sign in with your registered email and password to access your agency dashboard or Super Admin portal.
                  </p>
                </div>
                <input
                  required
                  type="email"
                  autoComplete="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="Registered work email"
                  className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm"
                />
                <input
                  required
                  type="password"
                  autoComplete="current-password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Password"
                  className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm"
                />
                <div className="flex items-center justify-between text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      setResetEmail(loginEmail);
                      setAuthError("");
                      setAuthNotice("");
                      setAuthTab("reset");
                    }}
                    className="text-blue-600 hover:underline font-medium"
                  >
                    Forgot password? Reset here
                  </button>
                </div>
                <button
                  type="submit"
                  disabled={authBusy}
                  className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold text-sm"
                >
                  {authBusy ? "Signing In..." : "Sign In"}
                </button>
              </form>
            )}

            {authTab === "reset" && (
              <form onSubmit={handlePasswordResetRequest} className="space-y-4">
                <div>
                  <h2 className="text-2xl font-bold text-slate-950">Reset Password</h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Enter your registered email address and we will send you a secure password recovery link.
                  </p>
                </div>
                <input
                  required
                  type="email"
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  placeholder="Registered email address"
                  className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm"
                />
                <button
                  type="submit"
                  disabled={authBusy}
                  className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold text-sm"
                >
                  {authBusy ? "Sending Link..." : "Send Password Reset Link"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthError("");
                    setAuthNotice("");
                    setAuthTab("login");
                  }}
                  className="w-full py-2 text-xs font-semibold text-slate-600 hover:text-slate-900"
                >
                  ← Back to Log In
                </button>
              </form>
            )}

            {authTab === "update_password" && (
              <form onSubmit={handleUpdateRecoveredPassword} className="space-y-4">
                <div>
                  <h2 className="text-2xl font-bold text-slate-950">Set New Password</h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Choose a strong new password (minimum 8 characters) for your CLIENTFLOW AI account.
                  </p>
                </div>
                <input
                  required
                  type="password"
                  minLength={8}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="New password (min 8 chars)"
                  className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm"
                />
                <button
                  type="submit"
                  disabled={authBusy}
                  className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold text-sm"
                >
                  {authBusy ? "Updating Password..." : "Save New Password"}
                </button>
              </form>
            )}

            {authTab === "signup" && (
              <form onSubmit={handleSignup} className="space-y-3 text-sm">
                <h2 className="text-2xl font-bold text-slate-950">Register Your Business</h2>
                <input
                  required
                  type="text"
                  placeholder="Business Name *"
                  value={signupForm.agencyName}
                  onChange={(e) => setSignupForm({ ...signupForm, agencyName: e.target.value })}
                  className="w-full border border-slate-300 rounded-xl px-3.5 py-2"
                />
                <select
                  required
                  value={signupForm.businessType}
                  onChange={(e) => setSignupForm({ ...signupForm, businessType: e.target.value })}
                  className="w-full border border-slate-300 rounded-xl px-3.5 py-2"
                >
                  <option value="real_estate">Real Estate</option>
                  <option value="hotel">Hotels &amp; Hospitality</option>
                  <option value="restaurant">Restaurants &amp; Cafés</option>
                  <option value="salon">Salons &amp; Spas</option>
                  <option value="retail">Retail &amp; Shops</option>
                  <option value="healthcare">Clinics &amp; Healthcare</option>
                  <option value="travel">Travel Agencies</option>
                  <option value="automotive">Car Dealerships</option>
                  <option value="other">Other Businesses</option>
                </select>
                <div className="grid sm:grid-cols-2 gap-3">
                  <input
                    required
                    type="text"
                    placeholder="Owner / Business Manager Name *"
                    value={signupForm.ownerName}
                    onChange={(e) => setSignupForm({ ...signupForm, ownerName: e.target.value })}
                    className="border border-slate-300 rounded-xl px-3.5 py-2"
                  />
                  <input
                    required
                    type="email"
                    autoComplete="email"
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
                    minLength={8}
                    autoComplete="new-password"
                    placeholder="Password (min 8 chars) *"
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
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Subscription Plan</label>
                  <select
                    value={signupForm.planId}
                    onChange={(e) => setSignupForm({ ...signupForm, planId: e.target.value })}
                    className="w-full border border-slate-300 rounded-xl px-3 py-2"
                  >
                    {plans.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} — ${p.priceMonthly} one-time
                      </option>
                    ))}
                  </select>
                </div>
                <input
                  type="url"
                  placeholder="Website URL (optional)"
                  value={signupForm.website}
                  onChange={(e) => setSignupForm({ ...signupForm, website: e.target.value })}
                  className="w-full border border-slate-300 rounded-xl px-3.5 py-2"
                />
                {signupForm.planId === "lifetime" && (
                  <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 text-xs text-slate-700 space-y-1">
                    <div className="font-semibold text-blue-900">Selected Plan: LIFETIME ACCESS ($30 one-time — launch promotion)</div>
                    <div>
                      Your business details will be saved permanently with <strong>pending_activation</strong> status. Complete your one-time Lifetime Access payment on Selar so Super Admin can verify and activate your account.
                    </div>
                  </div>
                )}
                <button
                  type="submit"
                  disabled={authBusy}
                  className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold mt-2"
                >
                  {authBusy ? "Creating Account..." : "Create Account & Continue"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {view === "onboarding" && activeAgency && (
        <div className="flex-1 py-10 px-4 max-w-2xl mx-auto w-full">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-5">
            <div className="text-xs font-bold uppercase text-blue-600">
              Onboarding Step {onboardingStep} of 2 · {activeAgency.name}
            </div>
            {onboardingStep === 1 ? (
              <div className="space-y-3.5 text-sm">
                <h2 className="text-xl font-bold">International Address, Time Zone &amp; Hours</h2>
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
                    placeholder="Phone with country code"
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
                    onClick={async () => {
                      await updateAgency(activeAgency.id, (b) => b, {
                        city: activeAgency.city,
                        region: activeAgency.region,
                        postal_code: activeAgency.postalCode,
                        phone: activeAgency.phone,
                        street_address: activeAgency.streetAddress,
                        time_zone: activeAgency.timeZone,
                        hours: activeAgency.hours,
                      });
                      setOnboardingStep(2);
                    }}
                    className="px-5 py-2.5 rounded-xl bg-blue-600 text-white font-semibold"
                  >
                    Save &amp; Next: Viewing Policy &amp; AI Rules
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-3.5 text-sm">
                <h2 className="text-xl font-bold">Viewing Policy &amp; AI Guardrails</h2>
                <textarea
                  rows={2}
                  placeholder="Viewing &amp; booking policy"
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
                {activeAgency.planId === "lifetime" && (
                  <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 space-y-2.5">
                    <div className="font-bold text-slate-900 text-sm">Complete Starter Plan Purchase on Selar</div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Your agency details are saved permanently. Click below to complete your Starter Plan checkout on Selar. Once payment is verified, Super Admin will activate your account.
                    </p>
                    <a
                      href={SELAR_LIFETIME_URL}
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
                    onClick={async () => {
                      await updateAgency(activeAgency.id, (b) => b, {
                        viewing_policy: activeAgency.viewingPolicy,
                        ai_instructions: activeAgency.aiInstructions,
                      });
                      setView("owner_dashboard");
                      setOwnerTab("overview");
                      showToast("Onboarding details saved.");
                    }}
                    className="px-6 py-2.5 rounded-xl bg-blue-600 text-white font-semibold"
                  >
                    Continue to Account Status
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {view === "owner_dashboard" && currentUser?.role === "agency_owner" && activeAgency && (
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
                      : activeAgency.subscriptionStatus === "suspended"
                      ? "bg-rose-100 text-rose-800"
                      : "bg-amber-100 text-amber-800"
                  }`}
                >
                  {activeAgency.subscriptionStatus.replace("_", " ")}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Signed in as {currentUser.email} · Languages: {activeAgency.supportedLanguages.join(", ")} · Token: <code>{activeAgency.publicWidgetToken}</code>
              </p>
            </div>
            {activeAgency.subscriptionStatus !== "active" && activeAgency.planId === "lifetime" && (
              <a
                href={SELAR_LIFETIME_URL}
                target="_top"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold text-center shrink-0"
              >
                Complete Starter Checkout on Selar
              </a>
            )}
          </div>

          {activeAgency.subscriptionStatus !== "active" ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 max-w-2xl mx-auto space-y-4 text-center shadow-xs">
              <div
                className={`inline-flex px-3 py-1 rounded-full text-xs font-bold uppercase ${
                  activeAgency.subscriptionStatus === "suspended"
                    ? "bg-rose-100 text-rose-800"
                    : "bg-amber-100 text-amber-800"
                }`}
              >
                Status: {activeAgency.subscriptionStatus.replace("_", " ")}
              </div>
              <h2 className="text-2xl font-bold text-slate-950">
                {activeAgency.subscriptionStatus === "suspended"
                  ? "Your Agency Account Is Currently Suspended"
                  : "Your Agency Account Is Awaiting Super Admin Activation"}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                {activeAgency.subscriptionStatus === "suspended"
                  ? "Protected dashboard tools, listings, and AI assistant services are temporarily paused. None of your saved business data has been deleted. Contact support or your platform administrator to reactivate your account."
                  : "Your registration and agency profile are permanently saved. Complete your subscription payment via Selar below. Once Super Admin verifies payment and activates your account, your full dashboard, listings, and AI widget will unlock automatically."}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                {activeAgency.subscriptionStatus === "pending_activation" && (
                  <a
                    href={SELAR_LIFETIME_URL}
                    target="_top"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold"
                  >
                    Complete Payment on Selar
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setOnboardingStep(1);
                    setView("onboarding");
                  }}
                  className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-50"
                >
                  Review Agency Profile
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    if (supabase) {
                      const { data } = await supabase.auth.getUser();
                      if (data?.user) await loadAuthenticatedWorkspace(data.user);
                      showToast("Checked latest activation status.");
                    }
                  }}
                  className="px-4 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold"
                >
                  Refresh Activation Status
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="flex gap-2 overflow-x-auto pb-1">
                {[
                  { id: "overview", label: "Overview" },
                  { id: "listings_faq", label: `Products, Services & FAQs (${activeAgency.listings.length})` },
                  { id: "viewings", label: `Bookings & Enquiries (${activeAgency.viewingRequests.length})` },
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
                    <h3 className="font-bold text-lg">Products, Services &amp; Listings</h3>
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
                          <div className="text-xs text-slate-600">{lst.summary}</div>{lst.photoUrls?.length > 0 && (
  <div className="grid grid-cols-2 gap-2 mt-2">
    {lst.photoUrls.map((url, index) => (
      <img
        key={index}
        src={url}
        alt={`${lst.title} photo ${index + 1}`}
        className="w-full h-32 object-cover rounded-lg"
      />
    ))}
  </div>
)}
                        </div>
                      ))}
                    </div>
                    <form
                      onSubmit={async (e) => {
                        e.preventDefault();
                        if (!listingDraft.title.trim()) return;

                        const payload = {
                          agency_id: activeAgency.id,
                          title: listingDraft.title.trim(),
                          listing_type:
                            activeAgency.businessType === "real_estate"
                              ? listingDraft.listingType
                              : ["Product", "Service", "Package", "Menu Item", "Room", "Appointment", "Other"].includes(listingDraft.listingType)
                                ? listingDraft.listingType
                                : "Product",
                          price: Number(listingDraft.price) || 0,
                          currency: listingDraft.currency || activeAgency.currency,
                          billing_note: listingDraft.billingNote,
                          city: listingDraft.city || activeAgency.city,
                          region: listingDraft.region || activeAgency.region,
                          country: listingDraft.country || activeAgency.country,
                          postal_code: listingDraft.postalCode,
                          neighborhood: listingDraft.neighborhood,
                          available: true,
                          summary: listingDraft.summary.trim(),
                          photo_urls: [],
                        };

                        let newId = `lst-${Date.now()}`;
                        const uploadedPaths = [];
                        let photoUrls = [];

                        if (supabase) {
                          const { data: inserted, error: insertError } = await supabase
                            .from("property_listings")
                            .insert(payload)
                            .select("id")
                            .single();

                          if (insertError) {
                            showToast(`Failed to save listing: ${insertError.message}`);
                            return;
                          }
                          newId = inserted.id;

                          if (listingPhotos.length > 0) {
                            const orderedPhotos = [
                              ...listingPhotos.filter((photo) => photo.isMain),
                              ...listingPhotos.filter((photo) => !photo.isMain),
                            ];

                            for (let i = 0; i < orderedPhotos.length; i += 1) {
                              const photo = orderedPhotos[i];
                              const extension = photo.file.name.split(".").pop()?.toLowerCase() || "jpg";
                              const filePath = `${currentUser.id}/${newId}/${Date.now()}-${i}.${extension}`;
                              const { error: uploadError } = await supabase.storage
                                .from("listing-photos")
                                .upload(filePath, photo.file, {
                                  cacheControl: "3600",
                                  upsert: false,
                                  contentType: photo.file.type,
                                });

                              if (uploadError) {
                                if (uploadedPaths.length > 0) {
                                  await supabase.storage.from("listing-photos").remove(uploadedPaths);
                                }
                                await supabase.from("property_listings").delete().eq("id", newId);
                                showToast(`Photo upload failed: ${uploadError.message}`);
                                return;
                              }

                              uploadedPaths.push(filePath);
                              const { data: publicData } = supabase.storage
                                .from("listing-photos")
                                .getPublicUrl(filePath);
                              photoUrls.push(publicData.publicUrl);
                            }

                            const { error: photoSaveError } = await supabase
                              .from("property_listings")
                              .update({ photo_urls: photoUrls })
                              .eq("id", newId);

                            if (photoSaveError) {
                              await supabase.storage.from("listing-photos").remove(uploadedPaths);
                              await supabase.from("property_listings").delete().eq("id", newId);
                              showToast(`Could not save listing photos: ${photoSaveError.message}`);
                              return;
                            }
                          }
                        } else {
                          photoUrls = listingPhotos
                            .slice()
                            .sort((a, b) => Number(b.isMain) - Number(a.isMain))
                            .map((photo) => photo.preview);
                        }

                        updateAgency(activeAgency.id, (b) => ({
                          ...b,
                          listings: [
                            {
                              id: newId,
                              title: payload.title,
                              listingType: payload.listing_type,
                              price: payload.price,
                              currency: payload.currency,
                              billingNote: payload.billing_note,
                              city: payload.city,
                              region: payload.region,
                              country: payload.country,
                              postalCode: payload.postal_code,
                              neighborhood: payload.neighborhood,
                              available: true,
                              summary: payload.summary,
                              photoUrls,
                            },
                            ...b.listings,
                          ],
                        }));

                        listingPhotos.forEach((photo) => URL.revokeObjectURL(photo.preview));
                        setListingPhotos([]);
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
                        showToast("Listing and photos saved successfully.");
                      }}
                      className="space-y-2 pt-3 border-t border-slate-100 text-xs"
                    >
                      <input
                        required
                        type="text"
                        placeholder="Product, service, or listing name *"
                        value={listingDraft.title}
                        onChange={(e) => setListingDraft({ ...listingDraft, title: e.target.value })}
                        className="w-full border border-slate-300 rounded-lg px-3 py-2"
                      />
                      <div className="grid grid-cols-3 gap-2">
                        <select
                          value={
                            activeAgency.businessType === "real_estate" ||
                            ["Product", "Service", "Package", "Menu Item", "Room", "Appointment", "Other"].includes(listingDraft.listingType)
                              ? listingDraft.listingType
                              : "Product"
                          }
                          onChange={(e) => setListingDraft({ ...listingDraft, listingType: e.target.value })}
                          className="border border-slate-300 rounded-lg px-2 py-2"
                        >
                          <option value="Sale">Sale</option>
                          <option value="Rental">Rental</option>
                          <option value="Valuation/Advisory">Valuation / Advisory</option>
                          <option value="Product">Product</option>
                          <option value="Service">Service</option>
                          <option value="Package">Package</option>
                          <option value="Menu Item">Menu Item</option>
                          <option value="Room">Room</option>
                          <option value="Appointment">Appointment</option>
                          <option value="Other">Other</option>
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
                    
<div className="space-y-3 rounded-xl border border-slate-200 p-3">
  <label className="block font-semibold text-slate-700">
    Property Photos (up to 8 · JPG, PNG or WEBP · max 5MB each)
  </label>

  <input
    type="file"
    accept="image/jpeg,image/png,image/webp"
    multiple
    onChange={(e) => {
      const chosenFiles = Array.from(e.target.files || []);
      const availableSlots = Math.max(0, 8 - listingPhotos.length);

      const acceptedFiles = chosenFiles.filter((file) => {
        if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
          showToast(`${file.name}: use JPG, PNG or WEBP.`);
          return false;
        }
        if (file.size > 5 * 1024 * 1024) {
          showToast(`${file.name}: maximum size is 5MB.`);
          return false;
        }
        return true;
      }).slice(0, availableSlots);

      if (chosenFiles.length > availableSlots) {
        showToast("A listing can have up to 8 photos.");
      }

      setListingPhotos((prev) => [
        ...prev,
        ...acceptedFiles.map((file, index) => ({
          file,
          preview: URL.createObjectURL(file),
          isMain: prev.length === 0 && index === 0,
        })),
      ]);

      e.target.value = "";
    }}
    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2"
  />

  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
    {listingPhotos.map((photo, index) => (
      <div key={`${photo.file.name}-${index}`} className="rounded-lg border p-2 space-y-2">
        <img
          src={photo.preview}
          alt={`Property photo ${index + 1}`}
          className="w-full h-28 object-cover rounded-lg"
        />

        {photo.isMain && (
          <p className="text-xs font-bold text-green-700">Main photo</p>
        )}

        <button
          type="button"
          onClick={() => {
            setListingPhotos((prev) =>
              prev.map((item, i) => ({
                ...item,
                isMain: i === index,
              }))
            );
          }}
          className="w-full text-xs rounded-lg bg-blue-50 text-blue-700 p-2"
        >
          Set as main
        </button>

        <button
          type="button"
          onClick={() => {
            URL.revokeObjectURL(photo.preview);
            setListingPhotos((prev) => {
              const remaining = prev.filter((_, i) => i !== index);
              if (photo.isMain && remaining.length > 0) {
                remaining[0].isMain = true;
              }
              return remaining;
            });
          }}
          className="w-full text-xs rounded-lg bg-red-50 text-red-700 p-2"
        >
          Remove
        </button>
      </div>
    ))}
  </div>
</div>

                      <button
                        type="submit"
                        className="w-full rounded-lg bg-blue-600 px-4 py-3 font-bold text-white hover:bg-blue-700"
                      >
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
                      onSubmit={async (e) => {
                        e.preventDefault();
                        if (!faqDraft.question.trim() || !faqDraft.answer.trim()) return;
                        const qText = faqDraft.question.trim();
                        const aText = faqDraft.answer.trim();
                        let newFaqId = `faq-${Date.now()}`;
                        if (supabase) {
                          const { data, error } = await supabase
                            .from("agency_faqs")
                            .insert({ agency_id: activeAgency.id, question: qText, answer: aText })
                            .select("id")
                            .single();
                          if (error) {
                            showToast(`Failed to save FAQ: ${error.message}`);
                            return;
                          }
                          newFaqId = data.id;
                        }
                        updateAgency(activeAgency.id, (b) => ({
                          ...b,
                          faqs: [...b.faqs, { id: newFaqId, question: qText, answer: aText }],
                        }));
                        setFaqDraft({ question: "", answer: "" });
                        showToast("FAQ saved permanently.");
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
                  <h3 className="font-bold text-lg">Bookings, Appointments &amp; Enquiry Requests</h3>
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
                              onClick={async () => {
                                if (supabase) {
                                  await supabase.from("viewing_requests").update({ status: "confirmed" }).eq("id", vr.id);
                                }
                                updateAgency(activeAgency.id, (b) => ({
                                  ...b,
                                  viewingRequests: b.viewingRequests.map((x) =>
                                    x.id === vr.id ? { ...x, status: "confirmed" } : x
                                  ),
                                }));
                                showToast("Viewing confirmed.");
                              }}
                              className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold"
                            >
                              Confirm
                            </button>
                            <button
                              type="button"
                              onClick={async () => {
                                if (supabase) {
                                  await supabase.from("viewing_requests").update({ status: "declined" }).eq("id", vr.id);
                                }
                                updateAgency(activeAgency.id, (b) => ({
                                  ...b,
                                  viewingRequests: b.viewingRequests.map((x) =>
                                    x.id === vr.id ? { ...x, status: "declined" } : x
                                  ),
                                }));
                                showToast("Viewing declined.");
                              }}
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
                  {activeAgency.conversations.length === 0 ? (
                    <div className="bg-white p-6 rounded-2xl border border-slate-200 text-sm text-slate-500">
                      No conversations recorded yet.
                    </div>
                  ) : (
                    activeAgency.conversations.map((c) => (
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
                    ))
                  )}
                </div>
              )}

              {ownerTab === "leads" && (
                <div className="bg-white p-5 rounded-2xl border border-slate-200 overflow-x-auto">
                  <h3 className="font-bold text-lg mb-3">International Leads &amp; Customers</h3>
                  {activeAgency.leads.length === 0 ? (
                    <p className="text-sm text-slate-500">No leads captured yet.</p>
                  ) : (
                    <table className="w-full text-left text-sm">
                      <thead>
                        <tr className="border-b border-slate-200 text-xs text-slate-500">
                          <th className="py-2 pr-4">Lead</th>
                          <th className="py-2 pr-4">Country &amp; Phone</th>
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
                  )}
                </div>
              )}

              {ownerTab === "settings" && (
                <div className="bg-white p-6 rounded-2xl border border-slate-200 max-w-3xl space-y-4 text-sm">
                  <h3 className="font-bold text-lg">Local Agency Settings, Currency &amp; Languages</h3>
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
                    onClick={async () => {
                      await updateAgency(activeAgency.id, (b) => b, {
                        country: activeAgency.country,
                        currency: activeAgency.currency,
                        time_zone: activeAgency.timeZone,
                        city: activeAgency.city,
                        region: activeAgency.region,
                        phone: activeAgency.phone,
                        hours: activeAgency.hours,
                        supported_languages: activeAgency.supportedLanguages,
                      });
                      showToast("Agency settings saved permanently.");
                    }}
                    className="px-5 py-2.5 rounded-xl bg-blue-600 text-white font-semibold"
                  >
                    Save Settings
                  </button>
                </div>
              )}

              {ownerTab === "widget" && (
                <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
                  <h3 className="font-bold text-lg">Public Chatbot Link &amp; Website Embed</h3>
                  <p className="text-xs text-slate-600">
                    Share your direct chatbot link or embed snippet using your public widget token. Private database and auth keys stay protected.
                  </p>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono break-all">
                    {`${window.location.origin}/?widget=${activeAgency.publicWidgetToken}`}
                  </div>
                  <pre className="bg-slate-950 text-sky-200 p-4 rounded-xl text-xs overflow-x-auto">
{`<script
  src="${window.location.origin}/widget.js"
  data-widget-token="${activeAgency.publicWidgetToken}"
  data-agency-name="${activeAgency.name}"
  async>
</script>`}
                  </pre>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(`${window.location.origin}/?widget=${activeAgency.publicWidgetToken}`);
                      showToast("Public chatbot sharing link copied.");
                    }}
                    className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-semibold"
                  >
                    Copy Sharing Link
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {view === "admin_dashboard" && currentUser?.role === "super_admin" && (
        <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
            <div>
              <div className="text-xs font-bold uppercase text-blue-600">Authenticated Super Admin ({currentUser.email})</div>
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
              <div className="text-xs text-slate-500">Pending Activation</div>
              <div className="text-3xl font-extrabold text-amber-600 mt-1">
                {agencies.filter((a) => a.subscriptionStatus === "pending_activation").length}
              </div>
            </div>
          </div>

          {adminTab === "agencies" && (
            <div className="bg-white p-5 rounded-2xl border border-slate-200 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs text-slate-500">
                    <th className="py-2.5 pr-4">Agency &amp; Owner</th>
                    <th className="py-2.5 pr-4">Country &amp; Currency</th>
                    <th className="py-2.5 pr-4">Plan</th>
                    <th className="py-2.5 pr-4">Status</th>
                    <th className="py-2.5">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {agencies.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-6 text-center text-xs text-slate-500">
                        No registered agencies found yet.
                      </td>
                    </tr>
                  ) : (
                    agencies.map((ag) => (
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
                          {ag.subscriptionStatus !== "active" && (
                            <button
                              type="button"
                              onClick={async () => {
                                await updateAgency(
                                  ag.id,
                                  (b) => ({ ...b, subscriptionStatus: "active" }),
                                  { subscription_status: "active" }
                                );
                                showToast(`Activated ${ag.name} in Supabase.`);
                              }}
                              className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-xs font-semibold"
                            >
                              {ag.subscriptionStatus === "suspended" ? "Reactivate" : "Activate"}
                            </button>
                          )}
                          {ag.subscriptionStatus !== "suspended" && (
                            <button
                              type="button"
                              onClick={async () => {
                                await updateAgency(
                                  ag.id,
                                  (b) => ({ ...b, subscriptionStatus: "suspended" }),
                                  { subscription_status: "suspended" }
                                );
                                showToast(`Suspended ${ag.name} (data preserved).`);
                              }}
                              className="px-2.5 py-1 rounded-lg bg-rose-600 text-white text-xs font-semibold"
                            >
                              Suspend
                            </button>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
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
                    <label className="block text-xs font-semibold text-slate-600 mb-1">One-Time Price (USD)</label>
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
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Lifetime Message Allowance</label>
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
                    onClick={async () => {
                      if (supabase) {
                        const { error } = await supabase
                          .from("subscription_plans")
                          .update({
                            price: p.priceMonthly,
                            currency: "USD",
                            message_limit: p.monthlyMessages,
                          })
                          .eq("id", p.id);
                        if (error) {
                          showToast(`Error saving plan: ${error.message}`);
                          return;
                        }
                      }
                      showToast(`Saved ${p.name} permanently.`);
                    }}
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
              <h3 className="font-bold text-lg text-slate-950">Selar Payment Verification &amp; RLS Security</h3>
              <p>
                Customers complete the one-time Lifetime Access payment on Selar (<code>{SELAR_LIFETIME_URL}</code>). Super Admin verifies payment and activates the business account, protected by Supabase Row Level Security.
              </p>
            </div>
          )}
        </div>
      )}

      <footer className="bg-slate-950 text-slate-300 py-8 border-t border-slate-800 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
          <BrandMark darkBg />
          <div className="space-y-0.5 sm:text-right">
            <div>CLIENTFLOW AI · California, USA · Global Business Platform</div>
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

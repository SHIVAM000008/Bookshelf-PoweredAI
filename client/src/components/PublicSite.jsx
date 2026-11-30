import { useEffect, useState } from "react";
import "./PublicSite.css";

const features = [
  { icon: "▤", title: "A bookshelf that stays yours", description: "Keep your reading collection in one organized space. Add books, revisit titles, and manage your library as it grows." },
  { icon: "⌕", title: "Discover your next read", description: "Explore book information and new titles without jumping between scattered reading lists." },
  { icon: "✧", title: "Smarter recommendations", description: "Explore reading suggestions through recommendation features built into your Bookshelf workspace." },
  { icon: "◇", title: "An AI research companion", description: "Ask questions about books, authors, themes, and topics with the integrated research assistant." },
];

const steps = [
  { number: "01", title: "Create your space", description: "Sign up and open your personal reading workspace." },
  { number: "02", title: "Build your collection", description: "Add the books you own, love, or want to explore." },
  { number: "03", title: "Discover more", description: "Use recommendations and AI-assisted research to guide your next chapter." },
];

const policies = {
  terms: {
    eyebrow: "THE FINE PRINT",
    title: "Terms & Conditions",
    intro: "These terms explain the basic rules for using Bookshelf PoweredAI. Please read them before creating an account or using the service.",
    sections: [
      ["1. About the service", "Bookshelf PoweredAI is a digital reading workspace offering personal bookshelf management, book discovery, recommendations, and AI-assisted research features. Available features may change as the project develops."],
      ["2. Your account", "You are responsible for supplying accurate registration information, protecting your account credentials, and using the service only through your own authorized access. Notify the project operator if you believe your account has been compromised."],
      ["3. Acceptable use", "Do not attempt unauthorized access, interfere with the platform, abuse its APIs, upload unlawful material, or use the service to violate another person's rights."],
      ["4. Book data and third parties", "Book details and cover information may come from third-party catalog providers. Their availability and accuracy are not guaranteed. Rights to third-party books, cover images, and descriptions remain with their respective owners."],
      ["5. AI-generated content", "AI responses and recommendations may contain inaccuracies, omissions, or outdated information. They are intended for exploration and research support, not as guaranteed factual or professional advice. Verify important information independently."],
      ["6. Availability and changes", "We may update features, temporarily interrupt service for maintenance, and introduce reasonable measures to protect reliability or prevent misuse. Continuous availability is not guaranteed."],
      ["7. Intellectual property", "The platform's original code, interface, and branding are subject to applicable intellectual-property rights. These terms do not grant ownership of the service or third-party content."],
      ["8. Limitation of responsibility", "The service is offered on an as-available basis to the extent permitted by applicable law. Nothing in these terms excludes rights or remedies that cannot legally be excluded."],
      ["9. Updates and questions", "These terms may be updated as the service evolves. Material changes should be communicated appropriately. For questions, use the project contact link below until a dedicated support channel is published."],
    ],
  },
  refunds: {
    eyebrow: "BILLING INFORMATION",
    title: "Refund & Cancellation Policy",
    intro: "Clear information about payments, refunds, and cancellations for the current Bookshelf PoweredAI offering.",
    sections: [
      ["1. Current payment status", "The currently reviewed public application does not contain an integrated checkout, subscription, or paid-plan purchase flow. This page does not advertise or authorize a payment."],
      ["2. Free access", "When a feature is offered without a charge, there is no purchase price to refund. You may stop using the service at any time."],
      ["3. Future paid services", "If paid plans or transactions are introduced, the applicable price, renewal terms, cancellation process, eligibility rules, refund conditions, and support contact must be disclosed before payment. This policy will be updated before any paid launch."],
      ["4. Unexpected charges", "If you believe a charge was incorrectly associated with Bookshelf PoweredAI, retain the payment details, contact your payment provider, and reach the project operator through the contact channel below. Do not publicly share payment credentials."],
      ["5. Account access", "Stopping use of the application does not automatically delete stored account information. Any future account-deletion or data-export process should be described in the Privacy Policy and within account settings when available."],
    ],
  },
  privacy: {
    eyebrow: "YOUR INFORMATION",
    title: "Privacy Policy",
    intro: "A plain-language overview of data involved in using the Bookshelf PoweredAI application.",
    sections: [
      ["1. Information used by the service", "The application uses account information such as name and email address, authentication data, books you add or manage, and content you submit to research-assistant features."],
      ["2. Why that information is used", "Account information supports registration and login; bookshelf records support your collection; research prompts support assistant responses; and technical information may support security, troubleshooting, and service reliability."],
      ["3. Infrastructure and external services", "The application uses server-side storage and may use external book-data and AI service providers. Information needed to fulfill a request may be sent to those providers. Provider-specific practices and processing locations should be verified before public launch."],
      ["4. Security", "The application includes authenticated access, but no online service can promise absolute security. Use a unique password and do not submit sensitive information to the research assistant."],
      ["5. Retention and deletion", "Exact data-retention periods and a verified user-request deletion process have not yet been documented in the reviewed code. These details must be finalized before this draft is treated as a complete public privacy notice."],
      ["6. Your questions", "For privacy questions or data requests, use the project contact link below until a verified privacy-support address is available."],
    ],
  },
};

function BookMark({ compact = false }) {
  return (
    <span className={`public-mark ${compact ? "public-mark-small" : ""}`} aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 7.5C9.5 5.7 6.3 5.2 3 6v12c3.3-.8 6.5-.3 9 1.5" />
        <path d="M12 7.5C14.5 5.7 17.7 5.2 21 6v12c-3.3-.8-6.5-.3-9 1.5" />
        <path d="M12 7.5v12" />
      </svg>
    </span>
  );
}

function Brand() {
  return (
    <a className="public-brand" href="#/" aria-label="Bookshelf PoweredAI home">
      <BookMark compact />
      <span className="public-brand-text"><strong>Bookshelf</strong><small>POWERED AI</small></span>
    </a>
  );
}

function ThemeButton({ theme, onToggle }) {
  return (
    <button type="button" className="public-theme-button" onClick={onToggle} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`} title="Toggle appearance">
      <span aria-hidden="true">{theme === "dark" ? "☼" : "☾"}</span>
    </button>
  );
}

function Preview() {
  const mockBooks = [
    { title: "The Midnight Library", author: "Matt Haig", klass: "one", letter: "M" },
    { title: "Atomic Habits", author: "James Clear", klass: "two", letter: "A" },
    { title: "Deep Work", author: "Cal Newport", klass: "three", letter: "D" },
  ];
  return (
    <div className="public-preview" aria-label="Illustration of the reading workspace">
      <div className="preview-titlebar"><span className="preview-window-dots"><i /><i /><i /></span><span>YOUR READING SPACE</span><span className="preview-star">✧</span></div>
      <div className="preview-main">
        <aside className="preview-sidebar"><div className="preview-side-brand">▣</div><span className="preview-side-active">⌂</span><span>▤</span><span>⌕</span><span>✧</span></aside>
        <div className="preview-content"><div className="preview-greeting"><div><span className="preview-kicker">GOOD TO SEE YOU</span><h3>Your library, your story.</h3><p>A little progress, one page at a time.</p></div><span className="preview-greeting-icon">✧</span></div>
          <div className="preview-stats"><div><strong>03</strong><span>On your shelf</span></div><div><strong>∞</strong><span>More to explore</span></div></div>
          <div className="preview-row-title"><strong>From your bookshelf</strong><span>VIEW ALL ↗</span></div>
          <div className="preview-books">{mockBooks.map((book) => <div className="preview-book" key={book.title}><div className={`preview-cover ${book.klass}`}><span>{book.letter}</span><i /></div><strong>{book.title}</strong><small>{book.author}</small></div>)}</div>
        </div>
      </div>
      <div className="preview-float"><span>✧</span><div><strong>A curious mind never stops.</strong><small>Find your next great read.</small></div></div>
    </div>
  );
}

function Home() {
  return (
    <>
      <section className="public-hero public-wrap">
        <div className="public-hero-copy"><span className="public-eyebrow"><span className="public-eyebrow-dot" /> YOUR READING JOURNEY, REIMAGINED</span>
          <h1>A better home for <em>every book</em> and every idea.</h1>
          <p>Build your personal bookshelf, discover stories worth reading, and explore new ideas with an AI-powered reading companion. All in one thoughtful space.</p>
          <div className="public-hero-actions"><a className="public-button public-button-primary" href="#/app">Start your bookshelf <span aria-hidden="true">↗</span></a><a className="public-button public-button-outline" href="#features">Explore features <span aria-hidden="true">↓</span></a></div>
          <div className="public-hero-footnote"><span className="public-tick">✓</span> Made for curious readers <span className="public-dot-divider">•</span> Built to keep reading simple</div>
        </div>
        <Preview />
      </section>
      <section className="public-marquee" aria-label="Reading values"><div className="public-wrap">READ WITH PURPOSE <span>✧</span> DISCOVER WITH CURIOSITY <span>✧</span> KEEP EVERY STORY CLOSE</div></section>
      <section className="public-section public-wrap" id="features"><div className="public-section-heading"><div><span className="public-eyebrow">THOUGHTFULLY BUILT FOR READERS</span><h2>Everything your reading life needs, <em>in one place.</em></h2></div><p>Less time organizing tabs and lists. More time finding books you love and ideas that stay with you.</p></div><div className="public-features">{features.map((feature, index) => <article className="public-feature" key={feature.title}><div className="public-feature-icon">{feature.icon}</div><span className="public-feature-number">0{index + 1}</span><h3>{feature.title}</h3><p>{feature.description}</p><span className="public-feature-line" /></article>)}</div></section>
      <section className="public-statement"><div className="public-wrap public-statement-inner"><span className="public-eyebrow">BEYOND A LIST OF BOOKS</span><h2>Your reading life deserves a space as thoughtful as the stories you love.</h2><p>One home for your collection. More ways to discover. A smarter way to explore.</p><a href="#/app" className="public-button public-button-light">Create your reading space <span aria-hidden="true">↗</span></a></div></section>
      <section className="public-section public-wrap" id="how-it-works"><div className="public-section-heading"><div><span className="public-eyebrow">SIMPLE FROM THE FIRST PAGE</span><h2>Three steps to a <em>richer reading habit.</em></h2></div></div><div className="public-steps">{steps.map((step) => <article key={step.number}><span>{step.number}</span><h3>{step.title}</h3><p>{step.description}</p></article>)}</div></section>
      <section className="public-bottom-cta public-wrap"><div><span className="public-eyebrow">YOUR NEXT CHAPTER STARTS HERE</span><h2>Make room for <em>more great reads.</em></h2><p>Build a bookshelf you'll love coming back to.</p></div><a className="public-button public-button-primary" href="#/app">Get started <span aria-hidden="true">↗</span></a></section>
    </>
  );
}

function LegalPage({ kind }) {
  const policy = policies[kind];
  return (
    <main className="public-legal public-wrap"><a className="public-back" href="#/">← Back to home</a><span className="public-eyebrow">{policy.eyebrow}</span><h1>{policy.title}</h1><p className="public-legal-intro">{policy.intro}</p><p className="public-legal-updated">Draft updated: 30 November 2026 · Review before publication</p><div className="public-legal-body">{policy.sections.map(([title, description]) => <section key={title}><h2>{title}</h2><p>{description}</p></section>)}</div><div className="public-legal-contact"><h2>Need more information?</h2><p>See the project repository for the current development details. A verified business contact and finalized legal disclosures should be added before public launch.</p><a href="https://github.com/SHIVAM000008/Bookshelf-PoweredAI" target="_blank" rel="noopener noreferrer">Visit the project repository ↗</a></div></main>
  );
}

export default function PublicSite({ route = "" }) {
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem("bookshelf-theme") === "light" ? "light" : "dark"; } catch { return "dark"; }
  });
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("bookshelf-theme", theme); } catch { /* private mode */ }
  }, [theme]);
  useEffect(() => {
    setMenuOpen(false);
    if (route === "features" || route === "how-it-works") {
      document.getElementById(route)?.scrollIntoView({ block: "start" });
    } else {
      window.scrollTo(0, 0);
    }
  }, [route]);
  const legal = route === "terms" || route === "refund-policy" || route === "privacy-policy";
  const legalKind = route === "refund-policy" ? "refunds" : route === "privacy-policy" ? "privacy" : "terms";

  return <div className="public-site"><header className="public-header"><div className="public-wrap public-header-inner"><Brand /><nav className={`public-nav ${menuOpen ? "is-open" : ""}`} aria-label="Public navigation"><a href="#/" onClick={() => setMenuOpen(false)}>Home</a><a href="#features" onClick={() => setMenuOpen(false)}>Features</a><a href="#how-it-works" onClick={() => setMenuOpen(false)}>How it works</a></nav><div className="public-header-actions"><ThemeButton theme={theme} onToggle={() => setTheme((value) => value === "dark" ? "light" : "dark")} /><a className="public-header-login" href="#/app">Log in</a><a className="public-header-cta" href="#/app">Get started <span aria-hidden="true">↗</span></a><button className="public-mobile-toggle" aria-expanded={menuOpen} aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen((value) => !value)}>{menuOpen ? "✕" : "☰"}</button></div></div></header>
    {legal ? <LegalPage kind={legalKind} /> : <main><Home /></main>}
    <footer className="public-footer"><div className="public-wrap"><div className="public-footer-top"><div><Brand /><p>A thoughtful digital space for books, discoveries, and the ideas in between.</p></div><div className="public-footer-links"><div><strong>Explore</strong><a href="#/">Home</a><a href="#features">Features</a><a href="#/app">Your bookshelf</a></div><div><strong>Information</strong><a href="#/terms">Terms & Conditions</a><a href="#/refund-policy">Refund Policy</a><a href="#/privacy-policy">Privacy Policy</a></div><div><strong>Project</strong><a href="https://github.com/SHIVAM000008/Bookshelf-PoweredAI" target="_blank" rel="noopener noreferrer">GitHub repository ↗</a></div></div></div><div className="public-footer-bottom"><span>© {new Date().getFullYear()} Bookshelf PoweredAI. A reading workspace built for curiosity.</span><span>READ · REFLECT · DISCOVER</span></div></div></footer>
  </div>;
}

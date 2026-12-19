import { useEffect, useState, type MouseEvent, type ReactNode } from "react";

/* ------------------------------------------------------------------ */
/*  Photo : déposer src/assets/profile.jpg (ou .png / .webp / .jpeg)   */
/* ------------------------------------------------------------------ */
const photos = import.meta.glob("./assets/profile.{jpg,jpeg,png,webp}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;
const PHOTO: string | undefined = Object.values(photos)[0];

const NAME = "Robin Rouillard";
const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=Nantes%2C%20France";

/* Ouvre un lien externe de façon fiable (même dans un aperçu intégré / iframe) */
const openExternal = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
  e.preventDefault();
  const w = window.open(href, "_blank");
  if (w) {
    w.opener = null;
    return;
  }
  try {
    (window.top ?? window).location.href = href;
  } catch {
    window.location.href = href;
  }
};
const EMAIL = "robin.rouillard@outlook.fr";

/* ------------------------------ Icônes ----------------------------- */
const Svg = ({ children, className = "h-5 w-5" }: { children: ReactNode; className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {children}
  </svg>
);

const InstagramIcon = ({ className }: { className?: string }) => (
  <Svg className={className}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
  </Svg>
);

const SnapchatIcon = ({ className }: { className?: string }) => (
  <Svg className={className}>
    <path d="M12 3c-3 0-4.8 2.2-4.8 5v1.6c0 .5-.3.9-.8 1-.5.1-1.4.2-1.9.4-.4.2-.4.7 0 .9.7.3 1.4.4 1.5.9.1.5-.6 1.4-1.3 2.2-.6.7-1.4 1.1-2 1.3-.4.1-.4.6 0 .8.9.4 1.6.5 2.2.6.3.5.2 1.1.7 1.3.6.2 1.4-.2 2.3.1 1 .3 2 1.9 4.1 1.9s3.1-1.6 4.1-1.9c.9-.3 1.7.1 2.3-.1.5-.2.4-.8.7-1.3.6-.1 1.3-.2 2.2-.6.4-.2.4-.7 0-.8-.6-.2-1.4-.6-2-1.3-.7-.8-1.4-1.7-1.3-2.2.1-.5.8-.6 1.5-.9.4-.2.4-.7 0-.9-.5-.2-1.4-.3-1.9-.4-.5-.1-.8-.5-.8-1V8c0-2.800-1.800-5-4.800-5Z" />
  </Svg>
);

const MailIcon = ({ className }: { className?: string }) => (
  <Svg className={className}>
    <rect x="3" y="5" width="18" height="14" rx="3" />
    <path d="m4 7.5 8 6 8-6" />
  </Svg>
);

const PinIcon = ({ className }: { className?: string }) => (
  <Svg className={className}>
    <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" />
    <circle cx="12" cy="10" r="2.5" />
  </Svg>
);

const ArrowIcon = ({ className }: { className?: string }) => (
  <Svg className={className}>
    <path d="M7 17 17 7M8 7h9v9" />
  </Svg>
);

const CopyIcon = ({ className }: { className?: string }) => (
  <Svg className={className}>
    <rect x="9" y="9" width="11" height="11" rx="2.5" />
    <path d="M5 15V6.5A2.500 2.500 0 0 1 7.500 4H15" />
  </Svg>
);

const CheckIcon = ({ className }: { className?: string }) => (
  <Svg className={className}>
    <path d="m5 12.500 4.500 4.500L19 7.500" />
  </Svg>
);

/* ------------------------------ Données ---------------------------- */
const socials = [
  {
    label: "Instagram",
    handle: "@robin.rlld",
    href: "https://instagram.com/robin.rlld",
    Icon: InstagramIcon,
    external: true,
  },
  {
    label: "Snapchat",
    handle: "r_binrd",
    href: "https://www.snapchat.com/add/r_binrd",
    Icon: SnapchatIcon,
    external: true,
  },
  {
    label: "Mail",
    handle: EMAIL,
    href: `mailto:${EMAIL}`,
    Icon: MailIcon,
    external: false,
  },
];

/* ------------------------------ Fond ------------------------------- */
function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-matte" aria-hidden="true">
      {PHOTO ? (
        <img
          src={PHOTO}
          alt=""
          className="absolute inset-0 h-full w-full scale-125 object-cover opacity-60 blur-3xl saturate-125"
        />
      ) : (
        <>
          <div className="absolute -top-32 -left-24 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />
          <div className="absolute top-1/2 -right-32 h-96 w-96 rounded-full bg-smoke-2 blur-3xl" />
          <div className="absolute -bottom-32 left-1/4 h-80 w-80 rounded-full bg-accent/10 blur-3xl" />
        </>
      )}
      {/* voile noir mat → noir fumé */}
      <div className="absolute inset-0 bg-gradient-to-b from-matte/70 via-matte/85 to-matte" />
    </div>
  );
}

/* ------------------------------ Avatar ----------------------------- */
function Avatar() {
  return (
    <div className="rise relative" style={{ animationDelay: "0.05s" }}>
      <div className="absolute -inset-1.5 rounded-full bg-gradient-to-br from-accent via-accent-soft/40 to-transparent opacity-90 blur-[1px]" />
      <div className="relative h-36 w-36 overflow-hidden rounded-full border-4 border-matte bg-smoke sm:h-40 sm:w-40">
        {PHOTO ? (
          <img
            src={PHOTO}
            alt={`Portrait de ${NAME}`}
            className="h-full w-full object-cover"
            style={{ objectPosition: "50% 22%", transform: "scale(1.7)", transformOrigin: "50% 26%" }}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-smoke-2 to-smoke text-5xl font-semibold text-accent">
            R
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------ Mentions --------------------------- */
function LegalModal({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <div
      className="fade fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Mentions légales"
    >
      <div
        className="max-h-[85vh] w-full max-w-md overflow-y-auto rounded-t-3xl border border-white/10 bg-smoke p-6 pb-10 text-sm leading-relaxed text-white/70 sm:rounded-3xl sm:pb-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-white">Mentions légales</h2>
          <button
            onClick={onClose}
            className="rounded-full bg-white/10 px-3 py-1 text-xs text-white transition hover:bg-white/20"
          >
            Fermer
          </button>
        </div>
        <p className="mb-3">
          <span className="font-medium text-white">Éditeur du site :</span> {NAME}, particulier —{" "}
          <a className="text-accent underline-offset-2 hover:underline" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
        </p>
        <p className="mb-3">
          <span className="font-medium text-white">Hébergeur :</span> GitHub, Inc. — 88 Colin P. Kelly Jr. Street,
          San Francisco, CA 94107, États-Unis (GitHub Pages).
        </p>
        <p className="mb-3">
          <span className="font-medium text-white">Données personnelles :</span> ce site ne dépose aucun cookie, n'utilise
          aucun outil de mesure d'audience et ne collecte aucune donnée. Les liens mènent vers des services tiers
          (Instagram, Snapchat) soumis à leurs propres politiques.
        </p>
        <p>
          <span className="font-medium text-white">Droit d'accès :</span> pour toute demande, écris-moi à l'adresse
          ci-dessus.
        </p>
      </div>
    </div>
  );
}

/* ------------------------------ App -------------------------------- */
export default function App() {
  const [copied, setCopied] = useState(false);
  const [legal, setLegal] = useState(false);

  const copyMail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <div className="relative flex min-h-dvh justify-center">
      <Background />

      <main className="flex w-full max-w-md flex-col items-center px-5 pt-14 pb-8 sm:pt-20">
        <Avatar />

        <h1 className="rise mt-6 text-3xl font-semibold tracking-tight" style={{ animationDelay: "0.12s" }}>
          {NAME}
        </h1>

        <a
          href={MAPS_URL}
          target="_blank"
          rel="noopener"
          onClick={(e) => openExternal(e, MAPS_URL)}
          className="rise mt-3 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-smoke/70 px-3.5 py-1.5 text-sm text-white/70 backdrop-blur transition hover:border-accent/50 hover:text-white"
          style={{ animationDelay: "0.18s" }}
        >
          <PinIcon className="h-4 w-4 text-accent" />
          Nantes, France
        </a>

        {/* Rangée d'icônes (comme la maquette) */}
        <nav className="rise mt-7 flex items-center gap-4" style={{ animationDelay: "0.24s" }} aria-label="Réseaux">
          {socials.map(({ label, href, Icon, external }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              {...(external ? { target: "_blank", rel: "noopener", onClick: (e: MouseEvent<HTMLAnchorElement>) => openExternal(e, href) } : {})}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-smoke/70 text-white backdrop-blur transition hover:-translate-y-0.5 hover:border-accent hover:text-accent active:scale-95"
            >
              <Icon className="h-5 w-5" />
            </a>
          ))}
        </nav>

        {/* Gros boutons */}
        <section className="mt-9 flex w-full flex-col gap-3">
          {socials.map(({ label, handle, href, Icon, external }, i) => {
            const primary = i === 0;
            return (
              <a
                key={label}
                href={href}
                {...(external ? { target: "_blank", rel: "noopener", onClick: (e: MouseEvent<HTMLAnchorElement>) => openExternal(e, href) } : {})}
                style={{ animationDelay: `${0.3 + i * 0.07}s` }}
                className={
                  "rise group flex items-center gap-4 rounded-2xl px-4 py-3.5 transition active:scale-[0.98] " +
                  (primary
                    ? "bg-accent text-white shadow-lg shadow-accent/20 hover:bg-accent-soft"
                    : "border border-white/10 bg-smoke/80 text-white backdrop-blur hover:border-accent/60")
                }
              >
                <span
                  className={
                    "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl " +
                    (primary ? "bg-white/15" : "bg-smoke-2 text-accent")
                  }
                >
                  <Icon className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[15px] font-semibold leading-tight">{label}</span>
                  <span className={"block truncate text-sm " + (primary ? "text-white/80" : "text-white/55")}>
                    {handle}
                  </span>
                </span>
                <ArrowIcon
                  className={
                    "h-5 w-5 shrink-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 " +
                    (primary ? "text-white/80" : "text-white/40")
                  }
                />
              </a>
            );
          })}

          <button
            onClick={copyMail}
            style={{ animationDelay: "0.51s" }}
            className="rise mt-1 inline-flex items-center justify-center gap-2 self-center rounded-full px-4 py-2 text-sm text-white/60 transition hover:text-white"
          >
            {copied ? <CheckIcon className="h-4 w-4 text-accent" /> : <CopyIcon className="h-4 w-4" />}
            {copied ? "Adresse copiée !" : "Copier mon adresse mail"}
          </button>
        </section>

        <footer className="mt-auto pt-12 text-center text-xs text-white/35">
          <button onClick={() => setLegal(true)} className="underline-offset-4 transition hover:text-white/70 hover:underline">
            Mentions légales
          </button>
          <span className="mx-2">·</span>© {new Date().getFullYear()} {NAME}
        </footer>
      </main>

      {legal && <LegalModal onClose={() => setLegal(false)} />}
    </div>
  );
}

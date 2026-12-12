import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import {
  ArrowDown,
  BadgeCheck,
  CheckCircle2,
  ChevronDown,
  Mail,
  PenTool,
  Phone,
} from "lucide-react";
import { toast } from "sonner";

import { portfolioQuery } from "@/lib/portfolio-queries";
import { useLang } from "@/lib/i18n";
import { categoryLabel } from "@/lib/categories";
import { LangToggle } from "@/components/site/LangToggle";
import { useReveal } from "@/hooks/use-reveal";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(portfolioQuery()),
  head: () => ({
    meta: [
      { title: "Ghazaleh Fathi | Flutter Developer Portfolio" },
      {
        name: "description",
        content:
          "Portfolio of Ghazaleh Fathi — Flutter developer with 3 years of mobile app experience and a growing UI/UX design practice.",
      },
      { property: "og:title", content: "Ghazaleh Fathi | Flutter Developer Portfolio" },
      {
        property: "og:description",
        content:
          "Selected Flutter mobile app projects, skills and contact details of Ghazaleh Fathi.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const NAV = [
  { id: "about", fa: "درباره من", en: "About Me" },
  { id: "works", fa: "نمونه کارها", en: "Works" },
  { id: "skills", fa: "مهارت‌ها", en: "Skills" },
  { id: "contact", fa: "تماس", en: "Contact" },
] as const;

const scrollToWorks = () => {
  document.getElementById("works")?.scrollIntoView({ behavior: "smooth", block: "start" });
};

/** Latin words in the headline get the display face for typographic contrast. */
const LATIN_WORD = /^[A-Za-z][A-Za-z0-9&/.,'’-]*$/;
const isLatinWord = (word: string) => LATIN_WORD.test(word.replace(/^[«"' ]+|[»"' ]+$/g, ""));

/** Subtle serrated line drawn along the inner bottom edge of the hero card. */
const ZIGZAG_PATH = (() => {
  const step = 14;
  const teeth = 40;
  const points: string[] = [];
  for (let i = 0; i <= teeth; i += 1) points.push(`${i * step} ${i % 2 === 0 ? 9 : 2}`);
  return `M ${points.join(" L ")}`;
})();

type BadgeKind = "code" | "design" | "info";

/** Match the badge icon/colors to its (admin editable) text. */
function badgeKind(text: string): BadgeKind {
  if (/flutter|فلاتر/i.test(text)) return "code";
  if (/design|طراح|گرافیک|ui.?ux|\bui\b|\bux\b/i.test(text)) return "design";
  if (/تجربه|experience|توسعه|برنامه‌نویس|developer|code|کد|\bdev\b/i.test(text)) return "code";
  return "info";
}

function Index() {
  const { data } = useSuspenseQuery(portfolioQuery());
  const { t, isFa } = useLang();
  const s = data.settings;
  const [activeNav, setActiveNav] = useState<string>("about");
  const [filter, setFilter] = useState<string>("all");
  const [subtextOpen, setSubtextOpen] = useState(false);

  const categories = useMemo(
    () => Array.from(new Set(data.projects.map((p) => p.category))),
    [data.projects],
  );
  const projects = data.projects.filter((p) => filter === "all" || p.category === filter);
  const devSkills = data.skills.filter((k) => k.group_key === "dev");
  const designSkills = data.skills.filter((k) => k.group_key === "design");
  const aiSkills = data.skills.filter((k) => k.group_key === "ai");
  const defaultAiSkills =
    aiSkills.length > 0
      ? aiSkills.map((k) => t(k.label_fa, k.label_en))
      : ["ChatGPT", "Claude", "Cursor", "GitHub Copilot", "Midjourney"];
  const name = t(s?.name_fa, s?.name_en);
  const subtext = t(s?.subtext_fa, s?.subtext_en);
  const showSubtextToggle = subtext.length > (isFa ? 160 : 250);
  const worksReveal = useReveal<HTMLDivElement>();
  const skillsReveal = useReveal<HTMLDivElement>();
  const skillGroups = [
    {
      key: "dev",
      title: t(s?.skills_dev_title_fa, s?.skills_dev_title_en),
      items: devSkills.map((k) => t(k.label_fa, k.label_en)),
    },
    {
      key: "design",
      title: t(s?.skills_design_title_fa, s?.skills_design_title_en),
      items: designSkills.map((k) => t(k.label_fa, k.label_en)),
    },
    {
      key: "ai",
      title: isFa ? "ابزارها و هوش مصنوعی (AI)" : "AI Tools & Assistants",
      items: defaultAiSkills,
    },
  ].filter((group) => group.items.length > 0);

  return (
    <div className="flex min-h-screen flex-col items-center p-4 md:p-8">
      <div className="w-full space-y-6">
        {/* Header */}
        <header className="glass-bar sticky top-4 z-50 flex items-center justify-between rounded-full px-4 py-3 md:px-6">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-primary" />
              <span className="text-sm font-bold text-foreground md:text-base">{name}</span>
            </div>
            {s?.show_status && (
              <div className="flex items-center gap-1.5 rounded-full bg-success-soft px-3 py-1 text-xs font-semibold text-success-strong">
                <span className="h-2 w-2 animate-pulse rounded-full bg-success" />
                <span>{t(s.status_fa, s.status_en)}</span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            <nav className="hidden items-center gap-1 rounded-full bg-secondary p-1 text-xs font-medium text-muted-foreground md:flex">
              {NAV.map((n) => (
                <a
                  key={n.id}
                  href={`#${n.id}`}
                  onClick={() => setActiveNav(n.id)}
                  className={cn(
                    "rounded-full px-4 py-1.5 transition-all",
                    activeNav === n.id
                      ? "bg-card font-semibold text-foreground shadow-sm"
                      : "hover:text-foreground",
                  )}
                >
                  {isFa ? n.fa : n.en}
                </a>
              ))}
            </nav>
            <LangToggle />
          </div>
        </header>

        {/* Hero */}
        <main
          id="about"
          className="panel canvas-dots relative scroll-mt-24 overflow-hidden p-8 md:p-12"
        >
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <div className="relative shrink-0">
                {s?.avatar_url ? (
                  <img
                    src={s.avatar_url}
                    alt={name}
                    className="h-12 w-12 rounded-full object-cover ring-2 ring-border md:h-14 md:w-14"
                  />
                ) : (
                  <div className="h-12 w-12 rounded-full bg-secondary ring-2 ring-border md:h-14 md:w-14" />
                )}
                <span className="absolute bottom-0 start-0 rounded-full bg-card text-verified">
                  <BadgeCheck className="h-4 w-4 fill-verified text-card" />
                </span>
              </div>
              <div>
                <h2 className="text-base font-bold leading-tight text-foreground md:text-lg">
                  {name}
                </h2>
                <p className="mt-0.5 text-xs text-muted-foreground md:text-sm">
                  {t(s?.role_fa, s?.role_en)}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {t(s?.badge1_fa, s?.badge1_en) && <HeroBadge text={t(s?.badge1_fa, s?.badge1_en)} />}
              {t(s?.badge2_fa, s?.badge2_en) && <HeroBadge text={t(s?.badge2_fa, s?.badge2_en)} />}
            </div>
          </div>

          <Headline text={t(s?.headline_fa, s?.headline_en)} />

          <div>
            <p
              className={cn(
                "whitespace-pre-line text-sm leading-8 text-subtle-foreground md:text-base",
                !subtextOpen && "line-clamp-3",
              )}
            >
              {subtext}
            </p>
            {showSubtextToggle && (
              <div className="mt-3 flex justify-start">
                <button
                  type="button"
                  onClick={() => setSubtextOpen((v) => !v)}
                  className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-3.5 py-1.5 text-[11px] font-bold text-subtle transition-all hover:text-foreground hover:shadow-sm"
                >
                  {subtextOpen
                    ? isFa
                      ? "کمتر بخوانید"
                      : "Read less"
                    : isFa
                      ? "بیشتر بخوانید"
                      : "Read more"}
                  <ChevronDown
                    className={cn("h-3.5 w-3.5 transition-transform", subtextOpen && "rotate-180")}
                  />
                </button>
              </div>
            )}
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={scrollToWorks}
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-xs font-bold text-primary-foreground shadow-md transition-all hover:bg-primary/90 hover:shadow-lg md:text-sm"
            >
              {isFa ? "مشاهده نمونه کارها" : "View Projects"}
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </button>
            <button
              type="button"
              onClick={scrollToWorks}
              aria-label={isFa ? "اسکرول به بخش پروژه‌ها" : "Scroll to the projects section"}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition-all hover:scale-110 hover:bg-secondary"
            >
              <ArrowDown className="h-5 w-5 animate-bounce" />
            </button>
          </div>

          {/* Serrated decorative line along the inner bottom edge */}
          <svg
            aria-hidden="true"
            viewBox="0 0 560 11"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 bottom-1.5 h-2.5 w-full text-border"
          >
            <path
              d={ZIGZAG_PATH}
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </main>

        {/* Works */}
        <section id="works" className="panel scroll-mt-24 space-y-6 p-6 md:p-10">
          <div className="flex flex-col justify-between gap-4 border-b border-secondary pb-5 md:flex-row md:items-center">
            <div>
              <h3 className="text-xl font-bold text-foreground md:text-2xl">
                {t(s?.works_title_fa, s?.works_title_en)}
              </h3>
            </div>
            {categories.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                <FilterButton active={filter === "all"} onClick={() => setFilter("all")}>
                  {isFa ? "همه" : "All"}
                </FilterButton>
                {categories.map((c) => {
                  const label = categoryLabel(c);
                  return (
                    <FilterButton key={c} active={filter === c} onClick={() => setFilter(c)}>
                      {isFa ? label.fa : label.en}
                    </FilterButton>
                  );
                })}
              </div>
            )}
          </div>

          {projects.length === 0 ? (
            <p className="py-10 text-center text-sm text-muted-foreground">
              {isFa ? "هنوز پروژه‌ای اضافه نشده است." : "No projects yet."}
            </p>
          ) : (
            <div
              ref={worksReveal.ref}
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3"
            >
              {projects.map((p, i) => {
                const title = t(p.title_fa, p.title_en);
                const tag = t(p.tag_fa, p.tag_en);
                return (
                  <Link
                    key={p.id}
                    to="/projects/$id"
                    params={{ id: p.id }}
                    style={{ transitionDelay: `${i * 90}ms` }}
                    className={cn("group block reveal", worksReveal.shown && "reveal-in")}
                  >
                    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-secondary">
                      {p.cover_url && (
                        <img
                          src={p.cover_url}
                          alt={title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      )}
                      {tag && (
                        <span className="absolute start-2.5 top-2.5 rounded-full bg-card/85 px-2.5 py-1 text-[10px] font-bold text-foreground shadow-sm backdrop-blur-sm">
                          {tag}
                        </span>
                      )}
                    </div>
                    <div className="mt-3 flex items-center justify-between gap-3">
                      <h4 className="line-clamp-1 text-sm font-bold text-foreground transition-colors group-hover:text-info">
                        {title}
                      </h4>
                      <span
                        aria-hidden="true"
                        className="shrink-0 text-xs font-bold text-subtle transition-transform group-hover:-translate-x-1 ltr:group-hover:translate-x-1"
                      >
                        {isFa ? "←" : "→"}
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </section>

        {/* Skills */}
        <section id="skills" className="panel scroll-mt-24 p-8 md:p-12">
          <div className="border-b border-secondary pb-6">
            <h3 className="mb-1 text-2xl font-bold text-foreground md:text-3xl">
              {t(s?.skills_title_fa, s?.skills_title_en)}
            </h3>
            <p className="text-xs text-muted-foreground md:text-sm">
              {t(s?.skills_subtitle_fa, s?.skills_subtitle_en)}
            </p>
          </div>

          <div ref={skillsReveal.ref} className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
            {skillGroups.map((group, gi) => (
              <div
                key={group.key}
                style={{ transitionDelay: `${gi * 120}ms` }}
                className={cn("reveal", skillsReveal.shown && "reveal-in")}
              >
                <div className="mb-4 flex items-center gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-primary" />
                  <h4 className="text-sm font-bold text-foreground">{group.title}</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((label, i) => (
                    <span
                      key={i}
                      className="rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:bg-secondary hover:shadow-sm"
                    >
                      {label}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="panel scroll-mt-24 space-y-8 p-8 md:p-12">
          <div className="border-b border-secondary pb-6">
            <h3 className="mb-1 text-2xl font-bold text-foreground md:text-3xl">
              {t(s?.contact_title_fa, s?.contact_title_en)}
            </h3>
            <p className="text-xs text-muted-foreground md:text-sm">
              {t(s?.contact_subtitle_fa, s?.contact_subtitle_en)}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="space-y-4">
              {s?.email && (
                <ContactRow
                  href={`mailto:${s.email}`}
                  icon={<Mail className="h-4 w-4" />}
                  label={isFa ? "ایمیل مستقیم" : "Email Address"}
                  value={s.email}
                />
              )}
              {s?.phone && (
                <ContactRow
                  href={`tel:${s.phone}`}
                  icon={<Phone className="h-4 w-4" />}
                  label={isFa ? "شماره تماس" : "Phone Number"}
                  value={s.phone}
                />
              )}
            </div>

            <ContactForm email={s?.email ?? ""} />
          </div>
        </section>
      </div>
    </div>
  );
}

function Headline({ text }: { text: string }) {
  const words = text.trim().split(/\s+/).filter(Boolean);
  return (
    <h1 className="mb-5 text-balance text-3xl font-black leading-snug tracking-tight text-foreground md:text-5xl md:leading-tight">
      {words.map((word, i) => (
        <span key={`${word}-${i}`}>
          {isLatinWord(word) ? (
            <span className="display-latin mx-0.5 inline-block">{word}</span>
          ) : (
            word
          )}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </h1>
  );
}

function HeroBadge({ text }: { text: string }) {
  const kind = badgeKind(text);
  return (
    <div
      className={cn(
        "flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium",
        kind === "code" && "border-code-muted bg-code-soft text-code-strong",
        kind === "design" && "border-design/25 bg-design-soft text-design",
        kind === "info" && "border-info-muted bg-info-soft text-info-strong",
      )}
    >
      {kind === "code" ? (
        <span className="font-mono font-bold text-code">{"</>"}</span>
      ) : kind === "design" ? (
        <PenTool className="h-3.5 w-3.5" />
      ) : (
        <CheckCircle2 className="h-3.5 w-3.5 text-info" />
      )}
      <span>{text}</span>
    </div>
  );
}

function FilterButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all",
        active
          ? "bg-primary text-primary-foreground shadow-sm"
          : "bg-secondary text-muted-foreground hover:bg-border",
      )}
    >
      {children}
    </button>
  );
}

function ContactRow({
  href,
  icon,
  label,
  value,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <a
      href={href}
      className="tile flex items-center gap-4 rounded-2xl p-4 transition-all hover:bg-secondary"
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
        {icon}
      </div>
      <div>
        <span className="block text-xs text-subtle">{label}</span>
        <span className="text-sm font-bold text-foreground" dir="ltr">
          {value}
        </span>
      </div>
    </a>
  );
}

function ContactForm({ email }: { email: string }) {
  const { isFa } = useLang();
  const [name, setName] = useState("");
  const [from, setFrom] = useState("");
  const [message, setMessage] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    const subject = encodeURIComponent(isFa ? `پیام از طرف ${name}` : `Message from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${from})`);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    toast.success(isFa ? "برنامه ایمیل شما باز شد" : "Your email app was opened");
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <input
        required
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder={isFa ? "نام شما" : "Your Name"}
        className="field bg-muted"
      />
      <input
        required
        type="email"
        value={from}
        onChange={(e) => setFrom(e.target.value)}
        placeholder={isFa ? "ایمیل شما" : "Your Email"}
        className="field bg-muted"
      />
      <textarea
        required
        rows={3}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder={isFa ? "متن پیام..." : "Your Message..."}
        className="field bg-muted"
      />
      <button
        type="submit"
        className="w-full rounded-2xl bg-primary py-3 text-xs font-bold text-primary-foreground transition-all hover:bg-primary/90"
      >
        {isFa ? "ارسال پیام" : "Send Message"}
      </button>
    </form>
  );
}

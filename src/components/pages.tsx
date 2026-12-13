import {
  marketplaceUrl,
  releaseUrl,
  releaseDownloads,
  checksumsUrl,
} from "@/lib/release";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCheck,
  Download,
  Languages,
  FolderOpen,
  Monitor,
  ShieldCheck,
} from "lucide-react";
import { getMessages } from "@/lib/messages";
import { extensionRepo, type Locale } from "@/lib/site";
import { EditorPreview } from "./editor-preview";
import { buttonClass } from "./ui/button";

export function Home({ locale }: { locale: Locale }) {
  const m = getMessages(locale);
  const icons = [FolderOpen, CheckCheck, Languages];
  return (
    <>
      <section className="hero-stage">
        <div className="hero shell">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="tiny-dot" />
              {m.hero.badge}
            </div>
            <h1>
              {m.hero.line1}
              <br />
              <span>{m.hero.line2}</span>
            </h1>

            <div className="hero-actions">
              <Link className={buttonClass()} href={`/${locale}/download`}>
                {m.hero.primary}
                <ArrowUpRight size={17} />
              </Link>
              <a className="text-link" href="#workflow">
                {m.hero.secondary}
                <ArrowDown size={16} />
              </a>
            </div>
            <div className="hero-note">
              <span className="preview-dot" />
              {m.hero.note}
            </div>
          </div>
          <EditorPreview />
        </div>
      </section>
      <section className="section shell" id="features">
        <div className="section-heading">
          <div>
            <h2>{m.features.title}</h2>
          </div>
        </div>
        <div className="feature-grid">
          {m.features.items.filter((_, i) => [0, 2, 4].includes(i)).map((item, i) => {
            const Icon = icons[i];
            return (
              <article key={item.title}>
                
                <Icon className="feature-icon" size={28} strokeWidth={1.5} />
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            );
          })}
        </div>
      </section>
      <section className="workflow-section" id="workflow">
        <div className="shell workflow-grid">
          <div className="workflow-intro">
            
            <h2>{m.workflow.title}</h2>
          </div>
          <div className="steps">
            {m.workflow.steps.map((step, i) => (
              <article key={step.title}>
                <span className="step-index">0{i + 1}</span>
                <div>
                  <h3>{step.title}</h3>
                  
                </div>
              </article>
            ))}
            <p className="workflow-notice">
              <ShieldCheck size={17} />
              {m.workflow.notice}
            </p>
          </div>
        </div>
      </section>
      <section className="section shell faq">
        <h2>{m.faq.title}</h2>
        <div>
          {m.faq.items.map((item) => (
            <details key={item.q}>
              <summary>
                {item.q}
                <span aria-hidden="true">+</span>
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="shell">
        <div className="final-cta">
          
          <h2>{m.cta.title}</h2>
          
          <Link className={buttonClass("light")} href={`/${locale}/download`}>
            {m.cta.button}
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}

function PageHero({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro: string;
}) {
  return (
    <div className="page-hero">
      <div className="eyebrow">
        <span className="tiny-dot" />
        {eyebrow}
      </div>
      <h1>{title}</h1>
      <p>{intro}</p>
    </div>
  );
}
export function DownloadPage({ locale }: { locale: Locale }) {
  const t = getMessages(locale).download;
  return (
    <div className="shell inner-page download-page">
      <header className="download-heading">
        <span className="download-version">{t.status}</span>
        <h1>{t.title}</h1>
        <p>{t.intro}</p>
        <a className={buttonClass()} href={marketplaceUrl}>
          {t.marketplace}<ArrowUpRight size={16} />
        </a>
      </header>
      <section className="download-packages" aria-labelledby="packages-title">
        <h2 id="packages-title">{t.platforms}</h2>
        <div className="package-grid">
          {t.platformNames.map((name, index) => (
            <a key={name} href={releaseDownloads[index]} className="package-link">
              <Monitor size={21} /><span>{name}</span><Download size={17} />
            </a>
          ))}
        </div>
        <p className="download-help">{t.installHint}</p>
        <p className="fine-print">{t.platformNote}</p>
        <div className="download-resources">
          <a href={releaseUrl}>{t.release}</a>
          <a href={checksumsUrl}>{t.checksums}</a>
        </div>
      </section>
      <p className="download-requirements">{t.requirementsBody}</p>
    </div>
  );
}
export function ChangelogPage({ locale }: { locale: Locale }) {
  const t = getMessages(locale).changelog;
  return (
    <div className="shell inner-page">
      <PageHero {...t} />
      <article className="release-card">
        <aside>
          <span className="release-version">v{t.version}</span>
          <time dateTime="2026-10-25">{t.date}</time>
        </aside>
        <div>
          <ul>
            {t.items.map((item) => (
              <li key={item}>
                <Check size={17} />
                {item}
              </li>
            ))}
          </ul>
          <a
            className="text-link"
            href={`${extensionRepo}/blob/master/CHANGELOG.md`}
          >
            {t.link}
            <ArrowUpRight size={16} />
          </a>
        </div>
      </article>
    </div>
  );
}
export function PrivacyPage({ locale }: { locale: Locale }) {
  const t = getMessages(locale).privacy;
  return (
    <div className="shell inner-page">
      <PageHero {...t} />
      <div className="legal-content">
        {t.sections.map((s) => (
          <section key={s.title}>
            <h2>{s.title}</h2>
            <p>{s.body}</p>
          </section>
        ))}
        <a className="text-link" href={`${extensionRepo}/issues`}>
          {t.contact}
          <ArrowUpRight size={16} />
        </a>
      </div>
    </div>
  );
}

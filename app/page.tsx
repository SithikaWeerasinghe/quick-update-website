import Image from "next/image";
import brand from "./icon.svg";
import { features } from "../lib/content";
import { release } from "../lib/release";
import { site } from "../lib/site";

import { Navigation, Motion, Gallery, Roles } from "./experience";
import { Hero } from "./hero-preview";
import {
  ArrowUp,
  Pin,
  StickyNote,
  Images,
  Link,
  Sparkles,
  Layers,
  Keyboard,
  History,
  Eclipse,
  ChevronRight,
} from "lucide-react";
const icons = [
  Pin,
  StickyNote,
  Images,
  Link,
  Sparkles,
  Layers,
  Keyboard,
  History,
  Eclipse,
];

const approvedRelease = release.status === "approved" ? release : null;
const storagePath = "%APPDATA%\\quick-update-desktop";

const faq = [
  [
    "What is Quick Update?",
    "A lightweight desktop utility that turns meeting notes, screenshots and reference links into editable prompts for an external AI assistant.",
  ],
  [
    "Is it a browser extension?",
    "Quick Update is a standalone Windows desktop app.",
  ],
  [
    "Which operating systems are supported?",
    "Quick Update targets Windows x64. macOS, Linux and Windows on ARM are outside the supported platform.",
  ],
  [
    "Do I need an API key?",
    "Quick Update generates prompts locally without accounts, API credentials or a subscription. Your chosen AI assistant may have its own requirements.",
  ],
  [
    "How are screenshots transferred?",
    "Copy the labeled contact sheet to the Windows clipboard and paste it manually into an assistant that accepts images. Copy and paste each batch separately for larger collections.",
  ],
  [
    "Where is my captured information stored?",
    "The active session is saved locally in " +
      storagePath +
      " by default. Notes, links and prompt data are stored in current-session.json, with screenshots in the session-images folder.",
  ],
  [
    "How do I install Quick Update?",
    "Once the release is available, download the official Windows installer, verify its SHA-256 checksum, run it and open Quick Update from Start.",
  ],
  [
    "Does Quick Update update automatically?",
    "Updates are installed manually. Use the official release page when a new installer becomes available.",
  ],
] as const;

function Icon({ name }: { name: "windows" | "download" }) {
  const paths = {
    windows: (
      <path
        d="M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z"
        fill="currentColor"
        stroke="none"
      />
    ),
    download: <path d="M12 3v12m-4-4 4 4 4-4M4 16v4h16v-4" />,
  };

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

function Brand() {
  return (
    <a href="#top" className="brand inline-flex items-center gap-3">
      <Image src={brand} width={34} height={34} alt="" unoptimized />
      <span>Quick Update</span>
    </a>
  );
}

function DownloadSection() {
  return (
    <section
      id="download"
      className="section wrap"
      aria-labelledby="download-title"
    >
      <div className="download-panel">
        <Image src={brand} width={74} height={74} alt="" />
        <h2 id="download-title">Quick Update for Windows</h2>
        {approvedRelease ? (
          <>
            <a className="button" href={approvedRelease.installerUrl}>
              <Icon name="download" /> Download for {release.platform}
            </a>
            <a href={approvedRelease.releasePageUrl}>
              Version {approvedRelease.version} on GitHub ↗
            </a>
          </>
        ) : (
          <p>
            <Icon name="windows" /> Coming soon for {release.platform}
          </p>
        )}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Motion />
      <div id="top" />
      <header className="site-header">
        <div className="wrap header-inner flex items-center justify-between">
          <Brand />
          <Navigation />
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        <section aria-labelledby="hero-title">
          <Hero>
            <div className="intro">
              <h1 id="hero-title">Quick Update</h1>
              <p>
                Turn notes, screenshots, and links into
                <br className="wide" /> clear prompts for your AI assistant.
              </p>
              <div className="actions">
                <a
                  className="button"
                  href={approvedRelease?.installerUrl ?? "#download"}
                >
                  <Icon name="windows" />
                  {approvedRelease
                    ? "Download for Windows"
                    : "Coming to Windows"}
                </a>
                <a href="#workflow">
                  How it works <ChevronRight />
                </a>
              </div>
            </div>
          </Hero>
        </section>

        <section
          id="features"
          className="section wrap features"
          aria-labelledby="features-title"
        >
          <div className="section-heading">
            <p className="section-badge">Features</p>
            <h2 id="features-title">Keep the context together</h2>
          </div>
          <ul className="feature-grid">
            {features.map(([title, description], i) => {
              const SymbolIcon = icons[i];
              return (
                <li key={title}>
                  <SymbolIcon aria-hidden />
                  <h3>{title}</h3>
                  <p>{description}</p>
                </li>
              );
            })}
          </ul>
        </section>

        <section
          id="workflow"
          className="section section-band"
          aria-labelledby="workflow-title"
        >
          <div className="wrap">
            <div className="section-heading">
              <p className="section-badge">How it works</p>
              <h2 id="workflow-title">From feedback to a usable brief</h2>
            </div>
            <Gallery />
          </div>
        </section>

        <section
          className="section wrap audience"
          aria-labelledby="audience-title"
        >
          <div className="section-heading">
            <h2 id="audience-title">Built for the way you work</h2>
          </div>
          <Roles />
        </section>

        <section
          id="privacy"
          className="section section-band"
          aria-labelledby="privacy-title"
        >
          <div className="wrap">
            <div className="section-heading">
              <p className="section-badge">Privacy</p>
              <h2 id="privacy-title">Local by default, shared by choice</h2>
            </div>
            <div className="privacy-list">
              <div>
                <h3>Stored on your device</h3>
                <p>
                  Quick Update saves your session in <code>{storagePath}</code>{" "}
                  without uploading it. Files are unencrypted, so anyone with
                  access to your profile or backups may be able to read them.
                </p>
              </div>
              <div>
                <h3>You decide what to share</h3>
                <p>
                  Windows clipboard history or sync may retain copies. When you
                  paste into an assistant, its privacy terms apply. Reference
                  links open in your browser.
                </p>
              </div>
              <div>
                <h3>Clear your session</h3>
                <p>
                  Confirm Clear All to remove the active session and its
                  screenshots. Copies can remain in backups, clipboard history
                  or external services.
                </p>
              </div>
            </div>
          </div>
        </section>

        <DownloadSection />

        <section
          id="faq"
          className="section wrap faq"
          aria-labelledby="faq-title"
        >
          <div className="section-heading">
            <p className="section-badge">FAQ</p>
            <h2 id="faq-title">Frequently asked questions</h2>
          </div>
          <div>
            {faq.map(([question, answer]) => (
              <details name="questions" key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <Brand />
          <nav aria-label="Footer navigation">
            <a href="#privacy">Privacy</a>
            <a href={site.github}>GitHub ↗</a>
            <a href={site.portfolio}>Sithika Weerasinghe ↗</a>
          </nav>
          <a href="#top" aria-label="Back to top">
            <ArrowUp />
          </a>
        </div>
      </footer>
    </>
  );
}

import Image from "next/image";
import brand from "./icon.svg";
import { audiences, features, screenshots, workflow } from "../lib/content";
import { release } from "../lib/release";
import { site } from "../lib/site";

const navigation = [
  ["Features", "#features"],
  ["How It Works", "#workflow"],
  ["Privacy", "#privacy"],
  ["Download", "#download"],
] as const;

const approvedRelease = release.status === "approved" ? release : null;
const storagePath = "%APPDATA%\\quick-update-desktop";

const faq = [
  ["What is Quick Update?", "A lightweight desktop utility that turns meeting notes, screenshots and reference links into editable prompts for an external AI assistant."],
  ["Is it a browser extension?", "Quick Update is a standalone Windows desktop app."],
  ["Which operating systems are supported?", "Quick Update targets Windows x64. macOS, Linux and Windows on ARM are outside the supported platform."],
  ["Do I need an API key?", "Quick Update generates prompts locally without accounts, API credentials or a subscription. Your chosen AI assistant may have its own requirements."],
  ["How are screenshots transferred?", "Copy the labeled contact sheet to the Windows clipboard and paste it manually into an assistant that accepts images. Copy and paste each batch separately for larger collections."],
  ["Where is my captured information stored?", "The active session is saved locally in " + storagePath + " by default. Notes, links and prompt data are stored in current-session.json, with screenshots in the session-images folder."],
  ["How do I install Quick Update?", "Once the release is available, download the official Windows installer, verify its SHA-256 checksum, run it and open Quick Update from Start."],
  ["Does Quick Update update automatically?", "Updates are installed manually. Use the official release page when a new installer becomes available."],
] as const;

function Icon({ name }: { name: "windows" | "arrow" | "image" | "shield" | "download" }) {
  const paths = {
    windows: <path d="M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z" fill="currentColor" stroke="none" />,
    arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
    image: <><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="8.5" cy="9" r="1.5" /><path d="m21 15-5-5L6 20" /></>,
    shield: <><path d="M12 22s7-3 7-10V5l-7-3-7 3v7c0 7 7 10 7 10Z" /><path d="m9 12 2 2 4-4" /></>,
    download: <path d="M12 3v12m-4-4 4 4 4-4M4 16v4h16v-4" />,
  };

  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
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
    <section id="download" className="section wrap" aria-labelledby="download-title">
      <div className="download-panel">
        <div>
          <p className="eyebrow">Download</p>
          <h2 id="download-title">Quick Update for Windows</h2>
          <p className="muted">
            {approvedRelease ? "Download the installer directly from the official GitHub release." : "The Windows installer will be available here once it has been tested and approved for public release."}
          </p>
        </div>
        <div className="download-action">
          {approvedRelease
            ? <a className="button primary" href={approvedRelease.installerUrl}><Icon name="download" /> Download installer</a>
            : <p className="release-state"><span className="status-dot" aria-hidden="true" /> Coming soon</p>}
          <p className="meta">{release.platform}{approvedRelease && " / Version " + approvedRelease.version}</p>
        </div>
      </div>
      <div className="download-details">
        <div>
          <h3>Release notes</h3>
          {approvedRelease
            ? <a className="text-link" href={approvedRelease.releasePageUrl}>Read release notes on GitHub <span aria-hidden="true">↗</span></a>
            : <p>Release notes will be linked here when the public installer is approved.</p>}
        </div>
        <div>
          <h3>Installer details</h3>
          {approvedRelease ? (
            <dl className="installer-metadata">
              <div><dt>Filename</dt><dd>{approvedRelease.installerFilename}</dd></div>
              <div><dt>File size</dt><dd>{approvedRelease.fileSizeBytes.toLocaleString("en-US")} bytes</dd></div>
              <div><dt>SHA-256</dt><dd><code>{approvedRelease.sha256}</code></dd></div>
              <div><dt>Code signing</dt><dd>{approvedRelease.codeSigning === "signed" ? "Signed" : "Unsigned"}</dd></div>
            </dl>
          ) : <p>File size, SHA-256 checksum and code-signing status will be listed with the approved installer.</p>}
        </div>
        <div>
          <h3>Installation guidance</h3>
          <p>Compare the installer’s SHA-256 hash with the value listed here before running it. Then open Quick Update from the Windows Start menu.</p>
          <details className="verify-details">
            <summary>Check the installer in PowerShell</summary>
            <pre><code>{'Get-FileHash -Algorithm SHA256 -LiteralPath "' + (approvedRelease ? approvedRelease.installerFilename : "<installer filename>") + '"'}</code></pre>
            <p>Run this from the download folder. {approvedRelease && approvedRelease.codeSigning === "unsigned" ? "This installer is unsigned. Windows may display a SmartScreen warning. Follow your device’s security policy." : "Follow your device’s security policy if Windows displays a warning."}</p>
          </details>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header id="top" className="site-header">
        <div className="wrap header-inner flex items-center justify-between">
          <Brand />
          <nav aria-label="Main navigation">
            <ul className="nav-list flex items-center">
              {navigation.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}
            </ul>
          </nav>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="hero wrap" aria-labelledby="hero-title">
          <p className="platform"><Icon name="windows" /> Desktop app for {release.platform}</p>
          <h1 id="hero-title">Capture faster.<br /><span>Communicate smarter.</span></h1>
          <p className="hero-description">{site.description}</p>
          <div className="hero-actions flex flex-wrap justify-center gap-3">
            {approvedRelease ? (
              <>
                <a className="button primary" href={approvedRelease.installerUrl}><Icon name="download" /> Download for Windows</a>
                <a className="button secondary" href="#workflow">See how it works <Icon name="arrow" /></a>
              </>
            ) : (
              <>
                <a className="button primary" href="#workflow">See how it works <Icon name="arrow" /></a>
                <a className="button secondary" href="#download">Windows release details</a>
              </>
            )}
          </div>
        </section>

        <section className="showcase wrap" aria-labelledby="showcase-title">
          <div className="showcase-inner">
            <div className="section-heading">
              <p className="eyebrow">Product showcase</p>
              <h2 id="showcase-title">From capture to prompt.</h2>
              <p>Capture and prompt workspaces in both desktop appearances.</p>
            </div>
            <div className="showcase-grid">
              {screenshots.map(({ mode, theme, hint, views }) => (
                <article className={"mode " + theme} key={mode}>
                  <div className="mode-heading"><h3>{mode}</h3><span>{hint}</span></div>
                  <div className="mode-views">
                    {views.map(({ label, image }) => (
                      <figure key={label}>
                        <div className="shot">
                          {image
                            ? <Image src={image.src} alt={image.alt} fill />
                            : <div className="shot-placeholder"><Icon name="image" /><span>Screenshot coming soon</span></div>}
                        </div>
                        <figcaption>{label}</figcaption>
                      </figure>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="features" className="section wrap" aria-labelledby="features-title">
          <div className="section-heading">
            <p className="eyebrow">Features</p>
            <h2 id="features-title">Keep the context together.</h2>
          </div>
          <ul className="feature-grid">
            {features.map(([title, description]) => (
              <li key={title}><h3>{title}</h3><p>{description}</p></li>
            ))}
          </ul>
        </section>

        <section id="workflow" className="section section-band" aria-labelledby="workflow-title">
          <div className="wrap">
            <div className="section-heading">
              <p className="eyebrow">How it works</p>
              <h2 id="workflow-title">From feedback to a usable brief.</h2>
              <p>Quick Update prepares the material locally. You choose the assistant and transfer the text and images yourself.</p>
            </div>
            <ol className="workflow-grid">
              {workflow.map(([title, description], index) => (
                <li key={title}><span className="step-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{description}</p></li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section wrap split" aria-labelledby="audience-title">
          <div className="section-heading">
            <p className="eyebrow">Who it’s for</p>
            <h2 id="audience-title">For the people turning feedback into action.</h2>
          </div>
          <dl className="audience-list">
            {audiences.map(([title, description]) => <div key={title}><dt>{title}</dt><dd>{description}</dd></div>)}
          </dl>
        </section>

        <section id="privacy" className="section section-band" aria-labelledby="privacy-title">
          <div className="wrap split">
            <div className="section-heading">
              <p className="eyebrow"><Icon name="shield" /> Security &amp; privacy</p>
              <h2 id="privacy-title">Local by default. Shared by choice.</h2>
              <p>Capture and prompt generation run on your device, without an account, API key or backend.</p>
            </div>
            <div className="privacy-list">
              <div><h3>Session files stay on your device</h3><p>Quick Update saves your active session in <code>{storagePath}</code> by default and does not automatically upload captured content. Local session files are unencrypted at rest. Software with access to your Windows profile or backups may be able to read them.</p></div>
              <div><h3>You control what gets shared</h3><p>Windows clipboard history or sync can retain copied text and images, depending on your settings. Pasting into an external assistant shares that content under the service’s own privacy terms. Opening a reference link launches it in your browser.</p></div>
              <div><h3>Clear your active session</h3><p>Clear All removes the active session and its local screenshot files after confirmation. Copies in backups, clipboard history or external services may still exist.</p></div>
            </div>
          </div>
        </section>

        <DownloadSection />

        <section id="faq" className="section wrap split faq" aria-labelledby="faq-title">
          <div className="section-heading"><p className="eyebrow">FAQ</p><h2 id="faq-title">Common questions.</h2></div>
          <div>
            {faq.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <div><Brand /><p className="meta">{release.platform}{approvedRelease && " / Version " + approvedRelease.version}</p></div>
          <nav aria-label="Footer navigation">
            <ul className="footer-links flex flex-wrap">
              <li><a href={site.portfolio}>sithikaweerasinghe.com <span aria-hidden="true">↗</span></a></li>
              <li><a href={site.github}>GitHub <span aria-hidden="true">↗</span></a></li>
              <li><a href="#privacy">Privacy</a></li>
            </ul>
          </nav>
        </div>
      </footer>
    </>
  );
}

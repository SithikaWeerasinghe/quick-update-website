"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import Lenis from "lenis";
import {
  Menu,
  X,
  Maximize2,
  CodeXml,
  Bug,
  ListChecks,
  Users,
  BriefcaseBusiness,
} from "lucide-react";
import { audiences, screenshots, workflow } from "../lib/content";

export function Motion() {
  useEffect(() => {
    const pref = matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | undefined;
    let observer: IntersectionObserver | undefined;
    function cleanup() {
      lenis?.destroy();
      observer?.disconnect();
      document
        .querySelectorAll(".waiting")
        .forEach((el) => el.classList.remove("waiting"));
    }
    function setup() {
      cleanup();
      if (pref.matches) return;
      lenis = new Lenis({
        autoRaf: true,
        lerp: 0.105,
        anchors: true,
        allowNestedScroll: true,
      });
      observer = new IntersectionObserver(
        (entries) =>
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.remove("waiting");
              observer?.unobserve(entry.target);
            }
          }),
        { rootMargin: "0px 0px -5%" },
      );
      document
        .querySelectorAll(
          ".section-heading,.feature-grid li,.download-panel,.showcase,.roles,.privacy-list",
        )
        .forEach((el) => {
          if (el.getBoundingClientRect().top > innerHeight) {
            el.classList.add("waiting");
            observer?.observe(el);
          }
        });
    }
    setup();
    pref.addEventListener("change", setup);
    return () => {
      cleanup();
      pref.removeEventListener("change", setup);
    };
  }, []);
  return null;
}

export function Navigation() {
  const [open, toggle] = useState(false);
  return (
    <nav
      aria-label="Main navigation"
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          toggle(false);
          e.currentTarget.querySelector<HTMLButtonElement>(".menu")?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) toggle(false);
      }}
    >
      <button
        className="menu"
        aria-controls="links"
        aria-expanded={open}
        aria-label="Toggle navigation"
        onClick={() => toggle(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <div id="links" className={open ? "links open" : "links"}>
        {Object.entries({
          Overview: "top",
          Features: "features",
          "How it works": "workflow",
          Privacy: "privacy",
          FAQ: "faq",
        }).map(([title, id]) => (
          <a key={id} href={"#" + id} onClick={() => toggle(false)}>
            {title}
          </a>
        ))}
      </div>
      <a className="button" href="#download" onClick={() => toggle(false)}>
        Download
      </a>
    </nav>
  );
}

const views = [
  {
    file: "capture",
    title: "Quick capture",
    description: "notes and attachments",
  },
  {
    file: "prompt",
    title: "Your prompt",
    description: "generated text and screenshot evidence",
  },
] as const;

export function Gallery() {
  const [mode, setMode] = useState<(typeof screenshots)[number]>(
    screenshots[0],
  );
  const [view, setView] = useState<(typeof views)[number]>(views[0]);
  const dialog = useRef<HTMLDialogElement>(null);

  function shot(preview: (typeof views)[number]) {
    return (
      <Image
        loading="eager"
        width={530}
        height={775}
        src={`/screenshots/${mode.file}-${preview.file}.png`}
        alt={`${preview.title} in ${mode.mode} Mode showing ${preview.description}`}
      />
    );
  }

  return (
    <div className="showcase">
      <ol className="workflow-steps">
        {workflow.map(([title, description]) => (
          <li key={title}>
            <h3>{title}</h3>
            <p>{description}</p>
          </li>
        ))}
      </ol>
      <div className="stage" data-theme={mode.file}>
        <div className="switch" role="group" aria-label="App appearance">
          {screenshots.map((option) => (
            <button
              key={option.file}
              aria-pressed={option.file === mode.file}
              onClick={() => setMode(option)}
            >
              {option.mode}
            </button>
          ))}
        </div>
        <div className="gallery-previews">
          {views.map((preview) => (
            <button
              key={preview.file}
              className="gallery-preview"
              aria-label={`Enlarge ${preview.title} in ${mode.mode} Mode`}
              onClick={() => {
                setView(preview);
                dialog.current?.showModal();
              }}
            >
              <span className="gallery-model">
                <span className="gallery-image" key={mode.file}>
                  {shot(preview)}
                </span>
              </span>
              <span className="gallery-label">
                {preview.title}
                <Maximize2 aria-hidden="true" />
              </span>
            </button>
          ))}
        </div>
        <dialog
          className="gallery-dialog"
          data-lenis-prevent
          ref={dialog}
          aria-label={view.title + " in " + mode.mode + " Mode"}
          onClick={(event) => {
            if (event.currentTarget === event.target) dialog.current?.close();
          }}
        >
          <button
            aria-label="Close preview"
            onClick={() => dialog.current?.close()}
          >
            <X aria-hidden="true" />
          </button>
          {shot(view)}
        </dialog>
      </div>
    </div>
  );
}

const roles = [CodeXml, Bug, ListChecks, Users, BriefcaseBusiness];
const samples = [
  "Keep the navigation visible when the mobile keyboard opens",
  "Reproduce the checkout error using the steps in this recording",
  "Group the launch decisions by owner and due date",
  "Turn these review notes into a handoff for the next shift",
  "Draft a client follow-up using my notes and the reference links",
];

export function Roles() {
  const [active, choose] = useState(0);
  return (
    <div className="roles">
      <div>
        {audiences.map(([title], i) => {
          const Symbol = roles[i];
          return (
            <button
              key={title}
              aria-pressed={active === i}
              onClick={() => choose(i)}
            >
              <Symbol />
              {title}
            </button>
          );
        })}
      </div>
      <div key={active} aria-live="polite">
        <blockquote>“{samples[active]}”</blockquote>
        <p>{audiences[active][1]}</p>
      </div>
    </div>
  );
}

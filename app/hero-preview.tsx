"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ClipboardCheck,
  CodeXml,
  Copy,
  ImageIcon,
  Images,
  Link2,
  X,
} from "lucide-react";
import { BackgroundLines } from "@/components/ui/animated-svg-background";
import brand from "./icon.svg";

const attachments = [
  { name: "Evidence", icon: ImageIcon, sample: "menu.png" },
  { name: "Reference", icon: Images, sample: "layout.png" },
  { name: "URL", icon: Link2, sample: "https://example.com/menu" },
] as const;
const templates = {
  Developer: "Implement these changes and verify the mobile layout.",
  QA: "Write a test case and expected result for each update.",
  General: "Summarize the feedback and list the next steps.",
};
type Template = keyof typeof templates;
type Attachment = (typeof attachments)[number]["name"];
type Note = { text: string; files: Attachment[] };
type Workspace = {
  light: boolean;
  template: Template;
  prompt: boolean;
  draft: Note;
  notes: Note[];
};
const blank: Note = { text: "", files: [] };
const menu: Note = {
  text: "Fix the mobile menu overlap.",
  files: ["Evidence"],
};
const spacing: Note = {
  text: "Give the buttons more space.",
  files: ["Reference"],
};
const first: Note = {
  text: "Keep the header visible on scroll.",
  files: ["URL"],
};
const initial: Workspace = {
  light: false,
  template: "Developer",
  prompt: false,
  draft: { text: menu.text, files: [] },
  notes: [first],
};

// Only the visitor's copy button can write to the clipboard.
const tour: {
  wait: number;
  target?: string;
  change?: Partial<Workspace>;
  typing?: boolean;
  copied?: boolean;
}[] = [
  { wait: 1600, typing: true },
  { wait: 650, target: "Evidence" },
  { wait: 700, target: "add", change: { draft: menu } },
  { wait: 850, change: { notes: [menu, first], draft: blank } },
  {
    wait: 1500,
    typing: true,
    change: { draft: { text: spacing.text, files: [] } },
  },
  { wait: 620, target: "Reference" },
  { wait: 720, target: "add", change: { draft: spacing } },
  {
    wait: 1200,
    target: "generate",
    change: { notes: [spacing, menu, first], draft: blank },
  },
  { wait: 1900, change: { prompt: true } },
  { wait: 850, target: "mode" },
  { wait: 1800, change: { light: true, template: "QA" } },
  { wait: 770, target: "General" },
  { wait: 1500, change: { template: "General" } },
  { wait: 850, target: "copy" },
  { wait: 1500, copied: true },
  { wait: 650, target: "back" },
  { wait: 1100, target: "mode", change: { prompt: false } },
];

function promptText(notes: Note[], template: Template) {
  const tasks = notes.map(({ text, files }, i) => {
    const links = attachments
      .filter((a) => files.includes(a.name))
      .map((a) => `${a.name} — ${a.sample}`);
    return [`${i + 1}. ${text}`, ...links].join("\n   ");
  });
  return [templates[template], ...tasks].join("\n\n");
}

function WorkspacePreview() {
  const [workspace, setWorkspace] = useState(initial);
  const [step, setStep] = useState(0);
  const [manual, setManual] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [letters, setLetters] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const hand = useRef<HTMLSpanElement>(null);
  const idle = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const { light, notes, draft, template, prompt } = workspace;
  const playing = !manual && !reduced;
  const frame = tour[step];
  const target = playing ? frame.target : undefined;
  const canAdd = !!(draft.text.trim() || draft.files.length);
  const sample = promptText(notes, template);

  useEffect(() => {
    if (!playing || !frame.typing) return;
    let index = 0;
    const timer = setInterval(() => {
      setLetters(++index);
      if (index >= draft.text.length) clearInterval(timer);
    }, 42);
    return () => clearInterval(timer);
  }, [playing, frame, draft.text]);

  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => {
      query.removeEventListener("change", sync);
      clearTimeout(idle.current);
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      const next = (step + 1) % tour.length;
      setLetters(0);
      setWorkspace((previous) =>
        next === 0 ? initial : { ...previous, ...tour[next].change },
      );
      setStep(next);
    }, frame.wait);
    return () => clearTimeout(timer);
  }, [frame, playing, step]);

  useEffect(() => {
    const panel = root.current;
    const cursor = hand.current;
    const control = panel?.querySelector<HTMLElement>(
      `[data-action="${target}"]`,
    );
    if (!panel || !cursor || !control) return;
    const position = () => {
      const area = panel.getBoundingClientRect();
      const rect = control.getBoundingClientRect();
      const x = rect.left - area.left + rect.width * 0.65 - 13;
      const y = rect.top - area.top + rect.height * 0.55 - 2;
      const bottom = panel.clientHeight - cursor.offsetHeight - 1;
      cursor.style.transform = `translate3d(${x}px,${Math.min(y, bottom)}px,0)`;
    };
    const observer = new ResizeObserver(position);
    observer.observe(panel);
    position();
    return () => observer.disconnect();
  }, [target]);

  useEffect(() => {
    if (!feedback) return;
    const timer = setTimeout(() => setFeedback(""), 2000);
    return () => clearTimeout(timer);
  }, [feedback]);

  function interact() {
    clearTimeout(idle.current);
    setManual(true);
    idle.current = setTimeout(() => {
      const focused = document.activeElement;
      if (
        root.current?.contains(focused) &&
        (focused instanceof HTMLInputElement ||
          focused?.matches(":focus-visible"))
      )
        return;
      if (reduced) return;
      setLetters(0);
      setWorkspace(initial);
      setStep(0);
      setManual(false);
    }, 12000);
  }

  function update(change: Partial<Workspace>) {
    interact();
    setWorkspace((previous) => ({ ...previous, ...change }));
    setFeedback("");
  }

  function toggleFile(name: Attachment) {
    const files = draft.files.includes(name)
      ? draft.files.filter((f) => f !== name)
      : [...draft.files, name];
    update({ draft: { ...draft, files } });
  }

  function addNote(generate = false) {
    const next = canAdd
      ? [{ ...draft, text: draft.text.trim() }, ...notes]
      : notes;
    update({ draft: blank, notes: next, prompt: generate });
  }

  async function copy() {
    interact();
    try {
      await navigator.clipboard.writeText(sample);
      setFeedback("Prompt copied");
    } catch {
      setFeedback("Select text to copy");
    }
  }

  return (
    <div
      ref={root}
      role="group"
      aria-label="Interactive Quick Update demo"
      className={`app-preview${light ? " preview-light" : ""}`}
      onPointerEnter={interact}
      onPointerMove={interact}
      onPointerDown={interact}
      onKeyDown={interact}
      onFocus={interact}
      onBlur={interact}
    >
      <div className="preview-titlebar">
        <Image src={brand} width={20} height={20} alt="" />
        <strong>Quick Update</strong>
        <button
          type="button"
          className="preview-mode"
          data-action="mode"
          title={
            light ? "Switch to Developer Mode" : "Switch to QA / General Mode"
          }
          onClick={() =>
            update({ light: !light, template: light ? "Developer" : "QA" })
          }
        >
          {light ? <ClipboardCheck /> : <CodeXml />}
          {light ? "QA / General Mode" : "Developer Mode"}
          <span aria-hidden="true">⇄</span>
        </button>
      </div>
      {!prompt ? (
        <div className="preview-screen preview-capture" key="capture">
          <div className="preview-composer">
            <label className="preview-heading" htmlFor="preview-note">
              Quick capture
            </label>
            <input
              id="preview-note"
              className="preview-field"
              value={
                playing && frame.typing
                  ? draft.text.slice(0, letters)
                  : draft.text
              }
              maxLength={140}
              placeholder="Write a note or requirement…"
              onChange={(e) =>
                update({ draft: { ...draft, text: e.target.value } })
              }
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.nativeEvent.isComposing && canAdd)
                  addNote();
              }}
            />
            <div className="preview-attachments">
              {attachments.map(({ name, icon: Icon, sample }) => (
                <button
                  key={name}
                  data-action={name}
                  title={`Toggle sample ${sample}`}
                  aria-pressed={draft.files.includes(name)}
                  onClick={() => toggleFile(name)}
                >
                  {draft.files.includes(name) ? <Check /> : <Icon />}
                  {name}
                </button>
              ))}
              <button
                className="preview-add"
                data-action="add"
                disabled={!canAdd}
                onClick={() => addNote()}
              >
                Add Update
              </button>
            </div>
          </div>
          <div className="preview-updates">
            <strong>
              Updates <span>{notes.length}</span>
            </strong>
            {notes.map((note, i) => (
              <div className="preview-update" key={notes.length - i}>
                <span>{note.text || note.files.join(", ")}</span>
                <small>
                  {attachments
                    .filter((a) => note.files.includes(a.name))
                    .map(({ name, icon: Icon, sample }) => (
                      <span key={name} title={sample}>
                        <Icon />
                        {sample.replace("https://", "")}
                      </span>
                    ))}
                </small>
                <button
                  aria-label={`Remove update ${notes.length - i}`}
                  onClick={() =>
                    update({ notes: notes.filter((_, index) => index !== i) })
                  }
                >
                  <X />
                </button>
              </div>
            ))}
          </div>
          <div className="preview-footer">
            <button
              className="preview-primary"
              data-action="generate"
              disabled={!canAdd && !notes.length}
              onClick={() => addNote(true)}
            >
              Generate Prompt <ArrowRight />
            </button>
          </div>
        </div>
      ) : (
        <div className="preview-screen preview-prompt" key="prompt">
          <div className="preview-output">
            <strong className="preview-heading">Your prompt</strong>
            <div
              className="preview-templates"
              role="group"
              aria-label="Prompt template"
            >
              {(Object.keys(templates) as Template[]).map((name) => (
                <button
                  key={name}
                  data-action={name}
                  aria-pressed={template === name}
                  onClick={() => update({ template: name })}
                >
                  {name}
                </button>
              ))}
            </div>
            <div key={template} className="preview-text" tabIndex={0}>
              <strong># {template.toUpperCase()} PROMPT</strong>
              <p>{sample}</p>
            </div>
          </div>
          <div className="preview-footer preview-copy">
            <button
              data-action="back"
              className="preview-secondary"
              onClick={() => update({ prompt: false })}
            >
              <ArrowLeft /> Back to Updates
            </button>
            <button
              data-action="copy"
              className="preview-primary"
              onClick={copy}
            >
              {feedback === "Prompt copied" || (playing && frame.copied) ? (
                <>
                  <Check /> Prompt copied
                </>
              ) : (
                <>
                  <Copy /> {feedback || "Copy prompt"}
                </>
              )}
            </button>
          </div>
        </div>
      )}
      <span
        aria-hidden="true"
        ref={hand}
        className={target ? "tour-hand pointing" : "tour-hand"}
      >
        <span key={target} />
      </span>
    </div>
  );
}

export function Hero({ children }: { children: ReactNode }) {
  return (
    <BackgroundLines className="hero" svgOptions={{ duration: 8 }}>
      {children}
      <WorkspacePreview />
    </BackgroundLines>
  );
}

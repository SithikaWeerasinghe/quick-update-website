export const features = [
  [
    "Always on top",
    "Pin the floating window above your meeting, browser or editor.",
  ],
  ["Quick note capture", "Record feedback and requirements as they come up."],
  [
    "Visual evidence",
    "Label screenshots as evidence or reference and keep them with the relevant update.",
  ],
  [
    "Reference links",
    "Save links alongside the notes that explain why they matter.",
  ],
  [
    "Three prompt templates",
    "Generate and edit a Developer, QA or General prompt.",
  ],
  [
    "Screenshot export",
    "Copy a labeled contact sheet, or copy larger collections in batches.",
  ],
  [
    "Keyboard shortcuts",
    "Use shortcuts to add updates, paste screenshots, generate prompts and copy text.",
  ],
  [
    "Local session recovery",
    "Resume the active session when you reopen the app.",
  ],
  [
    "Light and dark modes",
    "Switch between dark Developer Mode and light QA / General Mode.",
  ],
] as const;

export const workflow = [
  [
    "Capture meeting feedback",
    "Collect notes, evidence, reference screenshots and URLs as the discussion happens.",
  ],
  [
    "Generate a structured prompt",
    "Choose a template, then review and edit the generated text.",
  ],
  [
    "Copy prompt and screenshots",
    "Copy the prompt text and the labeled screenshot collection separately.",
  ],
  [
    "Paste into your AI assistant",
    "Paste the prompt manually, then copy and paste each image batch the assistant accepts.",
  ],
] as const;

export const audiences = [
  [
    "Software developers",
    "Turn review notes and requirements into a clear implementation brief.",
  ],
  [
    "QA engineers",
    "Keep reproduction details and visual evidence together for bug triage.",
  ],
  [
    "Project managers",
    "Organize decisions and follow-ups from stakeholder meetings.",
  ],
  [
    "Supervisors",
    "Document review feedback with the context needed for a clear handoff.",
  ],
  [
    "Other professionals",
    "Collect notes and references before asking an assistant to help with the next step.",
  ],
] as const;

export const screenshots = [
  { mode: "Developer", file: "developer" },
  { mode: "QA / General", file: "qa-general" },
] as const;

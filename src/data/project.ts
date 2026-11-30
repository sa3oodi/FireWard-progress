/**
 * FireWard public progress data: the ONLY file you need to edit to update the website.
 *
 * Push a change to `main` and GitHub Actions rebuilds and redeploys the site in about a minute.
 *
 * Rules for this file (it is public):
 *  - Describe WHAT is being developed, never HOW the private implementation works.
 *  - No internal paths, commit hashes, private links, test reports or unapproved footage.
 *  - No invented dates, percentages or player numbers.
 */

/** ISO date (YYYY-MM-DD) of the last content update. Change it whenever you edit this file. */
export const LAST_UPDATED = "2026-11-30";

export const project = {
  name: "FireWard",
  subtitle: "Independent Multiplayer FPS",
  description: "Building a competitive FPS focused on responsive gunplay and tactical movement.",
  /** Short stage label shown in the hero badge. */
  stage: "In Development",
};

/* ------------------------------------------------------------------------------------------------
 * Development status list
 * ---------------------------------------------------------------------------------------------- */

export type Status = "complete" | "prototype-complete" | "in-progress" | "planned";

export const STATUS_LABEL: Record<Status, string> = {
  complete: "Complete",
  "prototype-complete": "Prototype Complete",
  "in-progress": "In Progress",
  planned: "Planned",
};

export interface StatusItem {
  area: string;
  status: Status;
}

export const statusList: StatusItem[] = [
  { area: "Core Movement", status: "prototype-complete" },
  { area: "Weapon & Combat", status: "prototype-complete" },
  { area: "Health & Damage", status: "prototype-complete" },
  { area: "First-Person Presentation", status: "in-progress" },
  { area: "Character Locomotion", status: "in-progress" },
  { area: "Multiplayer Validation", status: "in-progress" },
];

/**
 * Progress bar shown above the status list.
 *  - percent: null  -> calculated from statusList (share of areas that are complete or prototype-complete).
 *  - percent: 0-100 -> your own number; the "x of y areas" caption is then hidden.
 * Keep the label honest about what the number measures.
 */
export const progress: { label: string; percent: number | null } = {
  label: "Prototype progress",
  percent: null,
};

/* ------------------------------------------------------------------------------------------------
 * Focus and next step (one sentence each)
 * ---------------------------------------------------------------------------------------------- */

export const currentFocus = "Improving character movement, strafing, and animation quality.";

export const nextStep =
  "Continue refining the core gameplay experience and prepare the initial multiplayer game mode.";

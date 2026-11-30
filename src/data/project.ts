/**
 * FireWard public progress data: the ONLY file you need to edit to update the website.
 *
 * Push a change to `main` and GitHub Actions rebuilds and redeploys the site in about a minute.
 *
 * Rules for this file (it is public):
 *  - Describe WHAT is being developed, never HOW the private implementation works.
 *  - No internal paths, commit hashes, private links, test reports or unapproved footage.
 *  - No invented dates or player numbers.
 */

/** ISO date (YYYY-MM-DD) of the last content update. Change it whenever you edit this file. */
export const LAST_UPDATED = "2026-11-30";

export const project = {
  name: "FireWard",
  subtitle: "Independent Multiplayer FPS",
  description: "Building a competitive FPS focused on responsive gunplay and tactical movement.",
  /** Short stage label shown in the hero badge. */
  stage: "Early Development",
};

/* ------------------------------------------------------------------------------------------------
 * Overall development progress (owner-set estimate)
 *
 * This is the owner's estimate across the WHOLE game development lifecycle (design, systems,
 * content, testing, polish and release preparation). It is NOT a count of finished tasks and is
 * never calculated automatically. The owner has final authority over this number.
 *
 * When updating it:
 *  - Raise it only when a meaningful development milestone is reached, not for small changes.
 *  - Prototypes are not finished production systems.
 *  - Don't count the same work twice.
 *  - Keep the big unstarted areas (content, polish, release) in mind; avoid inflating the number.
 * ---------------------------------------------------------------------------------------------- */

export const overallProgress = {
  label: "Overall Development Progress",
  /** 0-100. Owner-approved value. */
  percent: 12,
  note: "Estimated progress across the full game development lifecycle.",
};

/* ------------------------------------------------------------------------------------------------
 * Statuses
 * ---------------------------------------------------------------------------------------------- */

export type Status = "completed" | "in-progress" | "planned";

export const STATUS_LABEL: Record<Status, string> = {
  completed: "Completed",
  "in-progress": "In Progress",
  planned: "Planned",
};

/* ------------------------------------------------------------------------------------------------
 * Current focus (one sentence)
 * ---------------------------------------------------------------------------------------------- */

export const currentFocus =
  "Refining character movement, aiming, and animation quality while strengthening the core multiplayer gameplay foundation.";

/* ------------------------------------------------------------------------------------------------
 * Development status: what exists now and what is actively being worked on.
 * `label` overrides the status text (e.g. "Prototype implemented"); `summary` is one short line.
 * ---------------------------------------------------------------------------------------------- */

export interface StatusItem {
  area: string;
  status: Status;
  label?: string;
  summary?: string;
}

export const statusList: StatusItem[] = [
  { area: "Core Character Movement", status: "completed", label: "Prototype implemented" },
  { area: "Weapon & Combat", status: "completed", label: "Prototype implemented" },
  { area: "Health & Damage", status: "completed", label: "Prototype implemented" },
  { area: "Ballistics", status: "completed", label: "Foundation established" },
  { area: "First-Person Animation", status: "completed", label: "Foundation established" },
  {
    area: "First-Person Presentation",
    status: "in-progress",
    summary: "Weapon handling, arm animation, and smoother weapon movement.",
  },
  {
    area: "Third-Person Locomotion",
    status: "in-progress",
    summary: "Movement animation, directional strafing, and aiming while moving.",
  },
  {
    area: "Multiplayer Validation",
    status: "in-progress",
    summary: "Ongoing multiplayer testing and gameplay synchronization.",
  },
  {
    area: "Animation Quality & Integration",
    status: "in-progress",
    summary: "Locomotion quality and consistent first- and third-person visuals.",
  },
];

/* ------------------------------------------------------------------------------------------------
 * Next milestones: development goals, not delivery promises.
 * ---------------------------------------------------------------------------------------------- */

export const nextMilestones: string[] = [
  "Improve first-person animation quality.",
  "Establish reliable third-person strafing and aiming behavior.",
  "Refine the core character and weapon presentation.",
  "Continue multiplayer gameplay validation.",
  "Progress toward the first complete Team Deathmatch experience.",
];

/* ------------------------------------------------------------------------------------------------
 * Roadmap: a few phases, no dates, no per-phase percentages.
 * ---------------------------------------------------------------------------------------------- */

export interface RoadmapItem {
  title: string;
  status: Status;
}

export interface RoadmapPhase {
  title: string;
  status: Status;
  /** Optional one-line note shown when the phase is expanded. */
  note?: string;
  items: RoadmapItem[];
}

export const roadmap: RoadmapPhase[] = [
  {
    title: "Core Foundations",
    status: "completed",
    note: "Initial prototypes and foundations, not final quality.",
    items: [
      { title: "Character movement prototype", status: "completed" },
      { title: "Weapon firing and combat foundation", status: "completed" },
      { title: "Health, damage, and player death", status: "completed" },
      { title: "Ballistics foundation", status: "completed" },
      { title: "First-person animation foundation", status: "completed" },
    ],
  },
  {
    title: "Character & Combat",
    status: "in-progress",
    items: [
      { title: "First-person locomotion and weapon presentation", status: "in-progress" },
      { title: "Third-person locomotion, aiming, and strafing", status: "in-progress" },
      { title: "Animation quality and transitions", status: "in-progress" },
      { title: "Expanded weapon roster", status: "planned" },
      { title: "Weapon balancing and combat feedback", status: "planned" },
      { title: "Weapon customization where appropriate", status: "planned" },
      { title: "Character customization, skins, and more characters", status: "planned" },
    ],
  },
  {
    title: "Multiplayer Gameplay",
    status: "in-progress",
    items: [
      { title: "Multiplayer gameplay validation", status: "in-progress" },
      { title: "Initial Team Deathmatch mode (5v5 or 6v6)", status: "planned" },
      { title: "Testing under real network conditions", status: "planned" },
      { title: "Dedicated server and packaged build validation", status: "planned" },
      { title: "Main menu, matchmaking, and session flow", status: "planned" },
      { title: "Stability and reliability", status: "planned" },
    ],
  },
  {
    title: "Maps & Content",
    status: "planned",
    items: [
      { title: "Competitive multiplayer maps and environments", status: "planned" },
      { title: "Gameplay objectives and map interactions", status: "planned" },
      { title: "Player progression and challenges", status: "planned" },
      { title: "Additional objective-based modes", status: "planned" },
      { title: "More content over time", status: "planned" },
      { title: "Possible later modes, such as battle royale (long-term idea, not a launch feature)", status: "planned" },
    ],
  },
  {
    title: "Polish & Optimization",
    status: "planned",
    items: [
      { title: "Audio, footsteps, and positional sound", status: "planned" },
      { title: "Visual effects and combat feedback", status: "planned" },
      { title: "User interface, settings, and accessibility", status: "planned" },
      { title: "Performance and network optimization", status: "planned" },
      { title: "Security, stability, and compatibility testing", status: "planned" },
      { title: "Bug fixing, balancing, and final polish", status: "planned" },
    ],
  },
  {
    title: "Release Preparation",
    status: "planned",
    note: "No release date has been set.",
    items: [
      { title: "Complete and test the initial playable experience", status: "planned" },
      { title: "Public builds and broader playtesting", status: "planned" },
      { title: "Fix critical issues", status: "planned" },
      { title: "Steam release process (Early Access is a possible direction)", status: "planned" },
    ],
  },
];

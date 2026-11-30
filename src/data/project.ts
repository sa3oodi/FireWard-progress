/**
 * FireWard public progress data — the ONLY file you need to edit to update the website.
 *
 * Everything shown on the site (project info, progress dashboard, roadmap, devlog, media, FAQ)
 * is read from here. Push a change to `main` and GitHub Actions rebuilds and redeploys the site.
 *
 * Rules for this file (it is public):
 *  - Describe WHAT is being developed, never HOW the private implementation works.
 *  - No internal paths, commit hashes, private links, test reports or unapproved footage.
 *  - No invented dates, percentages or player numbers.
 */

export type Status = "completed" | "in-progress" | "planned" | "research";

export const STATUS_LABEL: Record<Status, string> = {
  completed: "Completed",
  "in-progress": "In Progress",
  planned: "Planned",
  research: "Under Research",
};

export const STATUS_HINT: Record<Status, string> = {
  completed: "The foundation exists and has been tested. Prototype-level, not final quality.",
  "in-progress": "Actively being worked on right now.",
  planned: "Intended for future development. Not implemented yet.",
  research: "Approaches are being evaluated before work starts.",
};

/** ISO date (YYYY-MM-DD) of the last content update. Change it whenever you edit this file. */
export const LAST_UPDATED = "2026-11-30";

export const project = {
  name: "FireWard",
  tagline: "An independent multiplayer FPS in development.",
  description: "Built around responsive gunplay, tactical movement, and competitive multiplayer combat.",
  facts: [
    { label: "Genre", value: "Multiplayer First-Person Shooter" },
    { label: "Platform", value: "PC" },
    { label: "Development Status", value: "In Development" },
    { label: "Project Type", value: "Independent Game" },
    { label: "Focus", value: "Competitive Multiplayer" },
  ],
  overview: [
    "FireWard is an independently developed PC multiplayer FPS focused on responsive combat, grounded military-inspired gameplay, tactical movement, and competitive multiplayer encounters.",
    "Its intended gameplay identity combines fast-paced action with deliberate weapon handling and movement — every fight should reward awareness, positioning, and control as much as reaction speed.",
  ],
  pillars: [
    {
      title: "Responsive Gunplay",
      text: "Weapons that feel immediate and readable, with handling that rewards control over spray.",
    },
    {
      title: "Tactical Movement",
      text: "Grounded, deliberate movement where positioning and timing decide engagements.",
    },
    {
      title: "Competitive Multiplayer",
      text: "Fair, skill-driven team combat designed for players who want every round to matter.",
    },
  ],
  /** Public progress repository (this website's source). Never link the private game repository. */
  progressRepoUrl: "https://github.com/sa3oodi/FireWard-progress",
};

/* ------------------------------------------------------------------------------------------------
 * Development progress dashboard
 * ---------------------------------------------------------------------------------------------- */

export interface Milestone {
  id: string;
  title: string;
  category: string;
  status: Status;
  summary: string;
  /** Optional short qualifier shown as a tag, e.g. "Prototype". */
  stage?: string;
}

export const milestones: Milestone[] = [
  {
    id: "movement-prototype",
    title: "Core Character Movement Prototype",
    category: "Core Foundations",
    status: "completed",
    stage: "Prototype",
    summary: "Initial movement foundation implemented and tested.",
  },
  {
    id: "combat-prototype",
    title: "Weapon & Combat Prototype",
    category: "Core Foundations",
    status: "completed",
    stage: "Prototype",
    summary: "Initial weapon firing and combat foundation implemented.",
  },
  {
    id: "health-damage",
    title: "Health & Damage Foundation",
    category: "Core Foundations",
    status: "completed",
    stage: "Prototype",
    summary: "Initial player health, damage, and death functionality implemented.",
  },
  {
    id: "fp-weapon-presentation",
    title: "First-Person Weapon Presentation",
    category: "Character & Weapon Presentation",
    status: "in-progress",
    summary: "Improving weapon handling, animation quality, and first-person presentation.",
  },
  {
    id: "tp-locomotion",
    title: "Third-Person Character Locomotion",
    category: "Character & Weapon Presentation",
    status: "in-progress",
    summary: "Improving directional movement, strafing, and character animation quality.",
  },
  {
    id: "mp-validation",
    title: "Multiplayer Gameplay Validation",
    category: "Multiplayer Gameplay",
    status: "in-progress",
    summary: "Continuing multiplayer gameplay testing and refinement.",
  },
  {
    id: "tdm",
    title: "Initial Multiplayer Game Mode",
    category: "Multiplayer Gameplay",
    status: "planned",
    summary: "Team Deathmatch is the intended initial game mode.",
  },
  {
    id: "objective-modes",
    title: "Additional Objective-Based Modes",
    category: "Multiplayer Gameplay",
    status: "planned",
    summary: "Planned for future development.",
  },
  {
    id: "content-expansion",
    title: "Future Content Expansion",
    category: "Content & Expansion",
    status: "planned",
    summary: "Additional maps, weapons, characters, and customization are future possibilities.",
  },
];

/* ------------------------------------------------------------------------------------------------
 * Public roadmap (no dates are promised)
 * ---------------------------------------------------------------------------------------------- */

export interface RoadmapItem {
  title: string;
  status: Status;
  text: string;
}

export interface RoadmapPhase {
  id: string;
  title: string;
  intro: string;
  items: RoadmapItem[];
}

export const roadmap: RoadmapPhase[] = [
  {
    id: "core",
    title: "Core Foundations",
    intro: "The playable base everything else is built on.",
    items: [
      { title: "Character movement", status: "completed", text: "Initial movement foundation, implemented and tested." },
      { title: "Weapons & combat", status: "completed", text: "Initial weapon firing and combat foundation." },
      { title: "Health & damage", status: "completed", text: "Initial health, damage, and death handling." },
    ],
  },
  {
    id: "presentation",
    title: "Character & Weapon Presentation",
    intro: "Making movement and gunplay look and feel right.",
    items: [
      { title: "First-person weapon presentation", status: "in-progress", text: "Weapon handling, animation quality, and first-person feel." },
      { title: "Third-person locomotion", status: "in-progress", text: "Directional movement and character animation quality." },
      { title: "Aim-facing strafing animation", status: "research", text: "Evaluating animation approaches so characters strafe naturally while aiming." },
    ],
  },
  {
    id: "multiplayer",
    title: "Multiplayer Gameplay",
    intro: "Turning the foundations into competitive matches.",
    items: [
      { title: "Multiplayer gameplay validation", status: "in-progress", text: "Ongoing multiplayer testing and refinement." },
      { title: "Team Deathmatch", status: "planned", text: "The intended initial game mode." },
      { title: "Objective-based modes", status: "planned", text: "Additional modes planned for future development." },
    ],
  },
  {
    id: "content",
    title: "Content & Expansion",
    intro: "Growing the game once the core is solid.",
    items: [
      { title: "Additional maps", status: "planned", text: "A future possibility as development progresses." },
      { title: "Additional weapons", status: "planned", text: "A future possibility as development progresses." },
      { title: "Characters & customization", status: "planned", text: "A future possibility as development progresses." },
    ],
  },
  {
    id: "release",
    title: "Release Preparation",
    intro: "Getting FireWard into players' hands.",
    items: [
      { title: "Release planning", status: "planned", text: "Platform details, timing, and availability will be announced when ready." },
    ],
  },
];

/* ------------------------------------------------------------------------------------------------
 * Devlog (newest first). Use `date: null` when an exact public date is not confirmed.
 * ---------------------------------------------------------------------------------------------- */

export interface DevlogMedia {
  type: "image" | "video";
  /** File in public/media/, e.g. "media/2026-12-locomotion.mp4" (no leading slash). */
  src: string;
  alt: string;
  /** Optional poster image for videos, also relative to public/. */
  poster?: string;
}

export interface DevlogEntry {
  id: string;
  date: string | null;
  title: string;
  category: string;
  status: Status;
  milestone?: string;
  text: string;
  media?: DevlogMedia;
}

export const devlog: DevlogEntry[] = [
  {
    id: "progress-hub-launch",
    date: "2026-11-30",
    title: "Public development hub launched",
    category: "Community",
    status: "completed",
    milestone: "Milestone",
    text: "This site is now the home for FireWard development updates: current progress, the public roadmap, and future devlogs and media.",
  },
  {
    id: "locomotion-work",
    date: null,
    title: "Third-person locomotion improvements underway",
    category: "Character & Weapon Presentation",
    status: "in-progress",
    text: "Work is focused on directional movement, strafing, and overall character animation quality, including how characters move while aiming.",
  },
  {
    id: "fp-presentation-work",
    date: null,
    title: "First-person weapon presentation in development",
    category: "Character & Weapon Presentation",
    status: "in-progress",
    text: "Improving weapon handling, animation quality, and the overall first-person feel of every weapon.",
  },
  {
    id: "foundations",
    date: null,
    title: "Core gameplay foundations established",
    category: "Core Foundations",
    status: "completed",
    milestone: "Prototype milestone",
    text: "The first playable foundations are in place: character movement, weapon firing and combat, and player health, damage, and death — all implemented and tested at prototype level.",
  },
];

/* ------------------------------------------------------------------------------------------------
 * Media gallery. Only approved, real development media. Files go in public/media/.
 * ---------------------------------------------------------------------------------------------- */

export interface MediaItem {
  id: string;
  type: "image" | "video";
  /** Relative to public/, e.g. "media/locomotion-preview.mp4". */
  src: string;
  title: string;
  caption?: string;
  /** Optional poster for videos (relative to public/). */
  poster?: string;
  date?: string;
}

export const media: MediaItem[] = [];

/* ------------------------------------------------------------------------------------------------
 * FAQ
 * ---------------------------------------------------------------------------------------------- */

export const faq: { q: string; a: string }[] = [
  {
    q: "What is FireWard?",
    a: "FireWard is an independently developed multiplayer first-person shooter for PC, built around responsive gunplay, tactical movement, and competitive team combat.",
  },
  {
    q: "What platforms are planned?",
    a: "FireWard is being developed for PC. More information about platforms will be shared when available.",
  },
  {
    q: "Is the game multiplayer?",
    a: "Yes. FireWard is a multiplayer game focused on competitive play. Team Deathmatch is the intended initial game mode.",
  },
  {
    q: "Is the game currently available?",
    a: "Not yet. FireWard is in active development and is not available to play at this time.",
  },
  {
    q: "When will it be released?",
    a: "There is no release date yet. More information will be shared when available — this site will always show the latest progress.",
  },
  {
    q: "Where can people follow development?",
    a: "Right here. This site is updated as development progresses, and its public repository on GitHub shows every update to the progress data.",
  },
];

import { z } from 'zod';

/** Optional + nullable: JSON authors can omit a field or write null. */
const o = <T extends z.ZodTypeAny>(s: T) => s.nullish();
const str = z.string();
const strs = z.array(z.string());

export const MediaSchema = z.object({
  src: str,
  alt: o(str),
  caption: o(str),
});

export const VideoSchema = z.object({
  type: z.enum(['mp4', 'youtube']),
  /** mp4: path under /videos ; youtube: video id or full URL */
  src: str,
  title: o(str),
  poster: o(str),
});

/* ---------------- profile ---------------- */
export const ProfileSchema = z.object({
  name: str,
  headline: str,
  heroHeadline: str,
  heroText: str,
  roles: strs,
  photo: o(str),
  photoAlt: o(str),
  about: z.object({
    paragraphs: strs,
    focusAreas: z.array(z.object({ title: str, text: str, icon: o(str) })).default([]),
    interests: strs.default([]),
    careerObjectives: strs.default([]),
    currentWork: strs.default([]),
  }),
  contact: z.object({
    email: o(str),
    phone: o(str),
    location: o(str),
  }),
  social: z.object({
    github: o(str),
    linkedin: o(str),
  }),
});

/* ---------------- experience ---------------- */
export const ExperienceSchema = z.object({
  id: str,
  organization: str,
  role: str,
  start: str,
  end: o(str),
  current: o(z.boolean()),
  location: o(str),
  type: o(str),
  logo: o(str),
  summary: o(str),
  responsibilities: strs.default([]),
  technologies: strs.default([]),
  achievements: strs.default([]),
  details: o(str),
  certificate: o(z.object({ label: o(str), file: o(str), url: o(str) })),
  photos: z.array(MediaSchema).default([]),
  linkedin: o(str),
});

/* ---------------- projects ---------------- */
export const ProjectStatusSchema = z.enum(['completed', 'in-progress', 'prototype', 'research', 'planned']);

export const ProjectSchema = z.object({
  id: str,
  slug: str.regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'slug must be lowercase-with-hyphens'),
  /** Draft projects never appear on the public website. */
  state: z.enum(['published', 'draft']).default('draft'),
  title: str,
  shortDescription: str,
  categories: strs.default([]),
  tags: strs.default([]),
  status: o(ProjectStatusSchema),
  featured: o(z.boolean()),
  dateAdded: o(str),
  thumbnail: o(str),
  overview: o(str),
  problemStatement: o(str),
  objectives: strs.default([]),
  timeline: z.array(z.object({ label: str, description: o(str) })).default([]),
  role: o(str),
  technologies: strs.default([]),
  hardware: strs.default([]),
  software: strs.default([]),
  workingPrinciple: o(str),
  architecture: o(str),
  blockDiagram: o(MediaSchema),
  circuitDiagram: o(MediaSchema),
  flowchart: o(MediaSchema),
  algorithm: strs.default([]),
  cad: z.array(MediaSchema).default([]),
  pcb: z.array(MediaSchema).default([]),
  photos: z.array(MediaSchema).default([]),
  videos: z.array(VideoSchema).default([]),
  testing: o(str),
  results: strs.default([]),
  challenges: strs.default([]),
  solutions: strs.default([]),
  applications: strs.default([]),
  futureScope: strs.default([]),
  githubUrl: o(str),
  report: o(str),
  certificates: strs.default([]),
  model: o(z.object({ src: str, format: z.enum(['glb', 'stl']).default('glb'), alt: o(str) })),
});

/* ---------------- skills ---------------- */
export const SkillCategorySchema = z.object({
  id: str,
  name: str,
  icon: o(str),
  skills: z.array(
    z.object({
      name: str,
      /** Only shown when explicitly provided. */
      level: o(str),
      note: o(str),
    }),
  ),
});

/* ---------------- education ---------------- */
export const EducationSchema = z.object({
  id: str,
  institution: str,
  qualification: str,
  start: str,
  end: o(str),
  status: o(str),
  location: o(str),
  logo: o(str),
  gradeLabel: o(str),
  gradeValue: o(str),
  note: o(str),
  documentUrl: o(str),
});

/* ---------------- achievements ---------------- */
export const AchievementSchema = z.object({
  id: str,
  title: str,
  organization: o(str),
  date: o(str),
  description: o(str),
  certificateImage: o(str),
  photos: z.array(MediaSchema).default([]),
  verificationUrl: o(str),
  linkedin: o(str),
  icon: o(str),
});

/* ---------------- certificates ---------------- */
export const CertificateSchema = z.object({
  id: str,
  name: str,
  issuer: str,
  issueDate: o(str),
  credentialId: o(str),
  category: o(str),
  image: o(str),
  pdf: o(str),
  verificationUrl: o(str),
  /** true = no real file yet; card is labelled as a placeholder. */
  placeholder: o(z.boolean()),
});

/* ---------------- gallery ---------------- */
export const GalleryItemSchema = z.object({
  id: str,
  type: z.enum(['image', 'video']).default('image'),
  category: str,
  src: str,
  thumb: o(str),
  alt: o(str),
  caption: o(str),
  /** video: 'mp4' file under /videos, or a YouTube id */
  videoType: o(z.enum(['mp4', 'youtube'])),
});

/* ---------------- settings ---------------- */
export const SettingsSchema = z.object({
  site: z.object({
    title: str,
    url: str,
    description: str,
    language: str.default('en'),
    ogImage: str.default('images/og-image.png'),
    keywords: strs.default([]),
  }),
  github: z.object({ username: str, repository: str }),
  theme: z.object({ default: z.enum(['dark', 'light']).default('dark') }),
  sections: z.record(z.string(), z.boolean()).default({}),
  resume: z.object({
    enabled: z.boolean().default(true),
    path: str.default('documents/resume.pdf'),
    fileName: str.default('Smruti-Ranjan-Rout-Resume.pdf'),
    showPreview: z.boolean().default(true),
    /** true while the PDF is only a placeholder you have not replaced yet */
    isPlaceholder: z.boolean().default(false),
  }),
  contact: z.object({
    showEmail: z.boolean().default(true),
    showPhone: z.boolean().default(false),
    showLocation: z.boolean().default(true),
    form: z.object({
      mode: z.enum(['mailto', 'external']).default('mailto'),
      /** e.g. a Formspree / Web3Forms endpoint; only used when mode = "external" */
      externalAction: o(str),
    }),
  }),
  projectCategories: z.array(z.object({ id: str, label: str })),
  projectStatuses: z.record(z.string(), str).default({}),
  gallery: z.object({ categories: z.array(z.object({ id: str, label: str })).default([]) }).default({ categories: [] }),
  certificateCategories: z.array(z.object({ id: str, label: str })).default([]),
});

export type Media = z.infer<typeof MediaSchema>;
export type Video = z.infer<typeof VideoSchema>;
export type Profile = z.infer<typeof ProfileSchema>;
export type Experience = z.infer<typeof ExperienceSchema>;
export type Project = z.infer<typeof ProjectSchema>;
export type ProjectStatus = z.infer<typeof ProjectStatusSchema>;
export type SkillCategory = z.infer<typeof SkillCategorySchema>;
export type Education = z.infer<typeof EducationSchema>;
export type Achievement = z.infer<typeof AchievementSchema>;
export type Certificate = z.infer<typeof CertificateSchema>;
export type GalleryItem = z.infer<typeof GalleryItemSchema>;
export type Settings = z.infer<typeof SettingsSchema>;

export const schemas = {
  profile: ProfileSchema,
  experience: z.array(ExperienceSchema),
  projects: z.array(ProjectSchema),
  skills: z.array(SkillCategorySchema),
  education: z.array(EducationSchema),
  achievements: z.array(AchievementSchema),
  certificates: z.array(CertificateSchema),
  gallery: z.array(GalleryItemSchema),
  settings: SettingsSchema,
} as const;

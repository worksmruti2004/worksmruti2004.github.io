import { schemas } from '../types';
import type { z } from 'zod';
import profileRaw from './profile.json';
import experienceRaw from './experience.json';
import projectsRaw from './projects.json';
import skillsRaw from './skills.json';
import educationRaw from './education.json';
import achievementsRaw from './achievements.json';
import certificatesRaw from './certificates.json';
import galleryRaw from './gallery.json';
import settingsRaw from './settings.json';

/** Parse a content file. In production a bad file must not blank the site, so we log and fall back. */
function load<S extends z.ZodTypeAny>(name: string, schema: S, raw: unknown, fallback: z.infer<S>): z.infer<S> {
  const res = schema.safeParse(raw);
  if (res.success) return res.data;
  console.error(`[content] ${name}.json is invalid:`, res.error.issues);
  return fallback;
}

export const profile = load('profile', schemas.profile, profileRaw, profileRaw as never);
export const experience = load('experience', schemas.experience, experienceRaw, []);
export const allProjects = load('projects', schemas.projects, projectsRaw, []);
export const skills = load('skills', schemas.skills, skillsRaw, []);
export const education = load('education', schemas.education, educationRaw, []);
export const achievements = load('achievements', schemas.achievements, achievementsRaw, []);
export const certificates = load('certificates', schemas.certificates, certificatesRaw, []);
export const gallery = load('gallery', schemas.gallery, galleryRaw, []);
export const settings = load('settings', schemas.settings, settingsRaw, settingsRaw as never);

/** Drafts never reach the public site. */
export const projects = allProjects.filter((p) => p.state === 'published');

import { Hero } from '../sections/Hero';
import { About } from '../sections/About';
import { Experience } from '../sections/Experience';
import { ProjectsSection } from '../sections/Projects';
import { Skills } from '../sections/Skills';
import { Education } from '../sections/Education';
import { Achievements } from '../sections/Achievements';
import { Certifications } from '../sections/Certifications';
import { Gallery } from '../sections/Gallery';
import { Resume } from '../sections/Resume';
import { Contact } from '../sections/Contact';
import { profile, settings } from '../data';
import { useSeo } from '../hooks/useSeo';

export function personJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.roles[0],
    url: settings.site.url,
    description: settings.site.description,
    sameAs: [profile.social.github, profile.social.linkedin].filter(Boolean),
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Silicon University' },
    knowsAbout: ['Embedded systems', 'Internet of Things', 'Robotics', 'Drone technology', 'Automotive electronics'],
  };
}

const on = (id: string) => settings.sections[id] !== false;
const ld = personJsonLd();

export function Home() {
  useSeo({ path: '/', jsonLd: ld });
  return (
    <>
      <Hero />
      {on('about') && <About />}
      {on('experience') && <Experience />}
      {on('projects') && <ProjectsSection />}
      {on('skills') && <Skills />}
      {on('education') && <Education />}
      {on('achievements') && <Achievements />}
      {on('certifications') && <Certifications />}
      {on('gallery') && <Gallery />}
      {on('resume') && <Resume />}
      {on('contact') && <Contact />}
    </>
  );
}

import { useState, type FormEvent } from 'react';
import { Check, Copy, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { profile, settings } from '../data';
import { SectionHeading } from '../components/SectionHeading';
import { buildMailto } from '../utils';

export function Contact() {
  const c = profile.contact;
  const email = settings.contact.showEmail ? c.email : null;
  const phone = settings.contact.showPhone ? c.phone : null;
  const location = settings.contact.showLocation ? c.location : null;
  const mode = settings.contact.form.mode;
  const action = settings.contact.form.externalAction;
  const external = mode === 'external' && !!action;
  const [copied, setCopied] = useState(false);
  const [note, setNote] = useState('');

  const copy = async () => {
    if (!email) return;
    try { await navigator.clipboard.writeText(email); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { setNote('Copy failed. Please select the address and copy it manually.'); }
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    if (external) return; // native POST to the configured form service
    e.preventDefault();
    if (!email) return;
    const f = new FormData(e.currentTarget);
    window.location.href = buildMailto(email, String(f.get('name') ?? ''), String(f.get('email') ?? ''), String(f.get('message') ?? ''));
    setNote('Your email app should now open with the message filled in. Nothing is sent until you press Send there.');
  };

  const field = 'w-full rounded-md border border-line bg-card px-3 py-2.5 text-sm';
  return (
    <section id="contact" aria-labelledby="contact-title" className="section">
      <SectionHeading id="contact" title="Get in touch" intro="For roles, collaborations or project questions, send me a message." />
      <div className="grid gap-10 lg:grid-cols-2">
        <ul className="space-y-4">
          {email && <li className="panel flex flex-wrap items-center justify-between gap-3 p-4"><span className="flex items-center gap-3"><Mail className="h-5 w-5 text-accent" aria-hidden="true" /><a href={`mailto:${email}`} className="break-all hover:text-accent">{email}</a></span>
            <span className="flex gap-2"><button className="btn-ghost px-3 py-1.5" onClick={copy}>{copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}{copied ? 'Copied' : 'Copy email'}</button><a className="btn-primary px-3 py-1.5" href={`mailto:${email}`}>Send email</a></span></li>}
          {profile.social.linkedin && <li className="panel flex items-center gap-3 p-4"><Linkedin className="h-5 w-5 text-accent" aria-hidden="true" /><a className="hover:text-accent" href={profile.social.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>}
          {profile.social.github && <li className="panel flex items-center gap-3 p-4"><Github className="h-5 w-5 text-accent" aria-hidden="true" /><a className="hover:text-accent" href={profile.social.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>}
          {location && <li className="panel flex items-center gap-3 p-4"><MapPin className="h-5 w-5 text-accent" aria-hidden="true" />{location}</li>}
          {phone && <li className="panel flex items-center gap-3 p-4"><Phone className="h-5 w-5 text-accent" aria-hidden="true" /><a href={`tel:${phone}`} className="hover:text-accent">{phone}</a></li>}
        </ul>
        {(email || external) && (
          <form onSubmit={submit} action={external ? action! : undefined} method={external ? 'post' : undefined} className="panel space-y-4 p-6">
            <div><label htmlFor="cf-name" className="mb-1 block text-sm font-semibold">Name</label><input id="cf-name" name="name" required autoComplete="name" className={field} /></div>
            <div><label htmlFor="cf-email" className="mb-1 block text-sm font-semibold">Your email</label><input id="cf-email" name="email" type="email" required autoComplete="email" className={field} /></div>
            <div><label htmlFor="cf-message" className="mb-1 block text-sm font-semibold">Message</label><textarea id="cf-message" name="message" required rows={5} className={field} /></div>
            <button type="submit" className="btn-primary w-full">{external ? 'Send message' : 'Open in email app'}</button>
            <p className="text-xs text-muted">{external ? 'This form posts to an external form service.' : 'This opens your email app with the message ready to send. The site has no server, so nothing is sent from this page.'}</p>
            <p role="status" className="text-sm text-accent">{note}</p>
          </form>
        )}
      </div>
    </section>
  );
}

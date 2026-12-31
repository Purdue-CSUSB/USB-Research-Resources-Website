import { Pencil, Trash2, Mail, Users, Clock, Wallet } from 'lucide-react';
// Mail is still used by the "Contact" fact tile below.
import ModalShell from './ui/ModalShell.jsx';
import Button from './ui/Button.jsx';
import { buildMailto } from '../lib/projectFields.js';

// The full project, for when a card's clamped text isn't the whole story. Cards are a fixed
// height so the grid stays even; this is where the untruncated version lives.

// Each block gets a mono label and a hairline above it, so the description, the requirements
// and the stats read as separate parts rather than one run of text.
const Section = ({ title, children, first = false }) => (
  <section className={first ? '' : 'border-t border-usb-charcoal pt-5'}>
    <h3 className="eyebrow !text-usb-charcoal mb-3">{title}</h3>
    <div className="font-body text-usb-charcoal leading-relaxed whitespace-pre-wrap break-words">
      {children}
    </div>
  </section>
);

// The at-a-glance facts are short values, so they read better as labelled cells than as more
// paragraphs. `icon` is a rendered element rather than a component, matching how the CS
// Research page passes its icons.
const Fact = ({ icon, label, value }) => (
  <div className="bg-white border border-usb-rule rounded-sm p-3 min-w-0">
    <div className="flex items-center gap-1.5 mb-1.5">
      <span className="text-usb-muted shrink-0">{icon}</span>
      <span className="eyebrow">{label}</span>
    </div>
    <p className="font-body text-sm font-semibold text-usb-charcoal break-words">{value || '—'}</p>
  </div>
);

export default function ProjectDetailModal({ project, canManage = false, onClose, onEdit, onDelete }) {
  if (!project) return null;

  const mailtoLink = buildMailto(project);
  const techStack = project.techStack ?? [];

  return (
    <ModalShell
      open={Boolean(project)}
      onDismiss={onClose}
      panelClassName="max-w-2xl overflow-hidden flex flex-col max-h-[85vh]"
    >
      <div className="p-5 sm:p-6 border-b-2 border-usb-charcoal bg-usb-gold flex justify-between items-start gap-4 shrink-0">
        <div className="min-w-0">
          <h2 className="font-heading font-semibold text-3xl text-usb-ink break-words">{project.title}</h2>
          <p className="font-body text-sm text-usb-ink/80 mt-2">
            Led by <span className="font-semibold text-usb-ink">{project.manager}</span>
            {project.deadline && (
              <>
                {/* Sized up from the surrounding text - at the body size a middot reads as a
                    speck rather than a separator. */}
                <span aria-hidden="true" className="mx-2 text-xl leading-none align-middle">·</span>
                <span className="font-semibold text-usb-ink">Accepting until {project.deadline}</span>
              </>
            )}
          </p>
        </div>
        <button
          onClick={onClose}
          aria-label="Close"
          className="shrink-0 h-10 w-10 flex items-center justify-center rounded-sm border border-usb-ink text-usb-ink hover:bg-usb-ink hover:text-usb-gold transition-colors duration-150 cursor-pointer text-lg leading-none"
        >
          ✕
        </button>
      </div>

      <div className="p-5 sm:p-6 space-y-6 overflow-y-auto">
        <Section title="About This Project" first>
          {project.description}
        </Section>

        {project.requirements && (
          <Section title="Role Requirements">{project.requirements}</Section>
        )}

        {techStack.length > 0 && (
          <Section title="Tech Stack">
            <div className="flex flex-wrap gap-2">
              {techStack.map((tech) => (
                <span key={tech} className="px-2.5 py-1 bg-white border border-usb-border font-mono text-sm rounded-sm text-usb-charcoal break-words">
                  {tech}
                </span>
              ))}
            </div>
          </Section>
        )}

        <Section title="At A Glance">
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Fact icon={<Users className="w-3.5 h-3.5" />} label="Roles Needed" value={project.rolesNeeded} />
              <Fact icon={<Clock className="w-3.5 h-3.5" />} label="Time (Weekly)" value={project.timeCommitment} />
              <Fact icon={<Wallet className="w-3.5 h-3.5" />} label="Compensation" value={project.compensation} />
              <Fact icon={<Mail className="w-3.5 h-3.5" />} label="Contact" value={project.contactEmail} />
            </div>
          </div>
        </Section>
      </div>

      <div className="p-5 sm:p-6 flex flex-wrap justify-between items-center gap-3 border-t-2 border-usb-charcoal shrink-0 bg-usb-surface">
        <div className="flex gap-2">
          {canManage && (
            <>
              <Button variant="ghost" size="sm" onClick={() => onEdit(project)}>
                <Pencil className="w-4 h-4" />
                Edit
              </Button>
              <Button variant="ghost" size="sm" onClick={() => onDelete(project)}>
                <Trash2 className="w-4 h-4" />
                Delete
              </Button>
            </>
          )}
        </div>
        {mailtoLink && (
          <Button href={mailtoLink} size="sm" arrow>
            Apply via Email
          </Button>
        )}
      </div>
    </ModalShell>
  );
}

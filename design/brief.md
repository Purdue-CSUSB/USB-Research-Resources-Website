# Design brief: Purdue USB Research Resources

Paste this into Open Design as the project brief. Generate the screens listed at the bottom at 1440px and 390px wide.

## What it is
A resource site run by Purdue's Undergraduate Student Board (USB). It helps undergrads find and join research: an FAQ, a list of campus programs, CS-specific resources, a calendar of events, and a **project board** where students and faculty post open research projects. Visitors are mostly first-years and sophomores who have never done research and want a clear path, fast. It should feel like a credible university publication, not a startup landing page.

## Direction: editorial / magazine
Confident type, hairline rules, an asymmetric grid, and gold used as an accent rather than a background. It should look designed by a person with taste: restrained, specific and a little surprising.

### Do
- Large left-aligned display headings with tight tracking (hero 64-96px). Use a serif or a condensed display face for headings (try Fraunces or Instrument Serif), and a clean sans for body (Raleway or Inter).
- Small mono or small-caps eyebrow labels, e.g. "01 / FAQ", "Open projects, 12".
- A 12-column grid with asymmetric splits (title in 4 columns, content in 8).
- 1px charcoal hairline rules between sections and between list items. Numbered sections.
- Lists instead of boxed cards for "Where to start", Programs and FAQ. Hover is a colour change or underline, never a scale or lift.
- Gold as a highlighter: a marker-style underline on one key word, the active nav item, the primary button, and at most one full-bleed gold band per page.
- Generous whitespace, a ~65 character reading measure, strong contrast.

### Don't
- No diagonal gradients, no glassmorphism, no purple or blue gradients.
- No rounded-2xl cards with soft shadows, no icon in a coloured square above every card title.
- No centred-everything layouts, no emoji, no "hero with two buttons" cliché copy.
- No scale-on-hover, no bouncing, no animation on every element. At most one subtle fade, and respect reduced motion.
- No gold text on a light background (it fails contrast). Gold is for fills, rules and highlights.

## Brand tokens (keep these)
| Token | Value | Use |
|---|---|---|
| gold | `#FFCA44` | accent, primary button fill, highlights |
| charcoal | `#333333` | ink, text, dark sections |
| paper | `#F8F7F3` | page background |
| rule | `#E5E7EB` / charcoal at 100% for strong rules | dividers |
| muted | `#6B7280` | secondary text |
| white | `#FFFFFF` | modals, form fields |

Current fonts: Montserrat (headings), Raleway (body). Replacing the heading face is fine.
Logo files: `frontend/public/usb/usb-long-logo.svg`, `usb-icon.webp` (a charcoal rounded square with a gold mark).

## Navigation
Home, FAQ, Programs, CS Research, Presenting, Projects, Calendar, plus Log in / Sign up (or Account when signed in). On mobile this is a menu.
Footer: USB logo, Instagram, `usb@cs.purdue.edu`, and a Google Form link.

## Real content to use

**Home**
- Title: "Research Resources"
- Quote: "Anything you can imagine, any unanswered question you can fathom is likely being explored at some level through a research project here on Purdue's campus." - Amber Stanley, Undergraduate Programs Specialist
- Buttons: "Amber's Research Thoughts", "View Research Calendar"
- Where to start (four rows):
  1. Start with the FAQ: Why join a project, how to find one, whether you can get credit or paid for it.
  2. Browse Open Projects: Every active research project accepting students right now, with tech stack, time commitment and how to apply.
  3. Browse Programs: The offices and funded programs across Purdue that place undergraduates into research.
  4. Find CS Research: Openings with CS faculty, departmental research areas, seminars, and the project board.
- Connect band: "Connect with USB", with the USB Website and USB Instagram links.

**FAQ** ("Frequently Asked", an accordion of 7):
Why should I join a research project? / How do I find a research project? / What is CS research? / What are the different types of research I can be involved in? / Do I need a lot of experience to join a project? / How can I present my research? / Can I get credits/paid for my Research?

**Programs** (a numbered list of 8, each with a title, a description and external links):
Office of Undergraduate Research (OUR), CURE-Purdue, John Martinson Honors College (JMHC), Engineering Undergraduate Research Office (EURO), Discovery Undergraduate Interdisciplinary Research Internship (DUIRI), Summer Research Opportunities Program (SROP), Summer Stay Scholars, ML@Purdue Projects.

**Project board** (a grid of project cards plus filters and a "Post a project" button; a signed-in user can post at most 3 projects). Each card has:
- Title and a deadline ("Until Dec 15")
- A 3-line description and a "View details" link
- Tech stack tags (up to 4, then "+2")
- Roles needed, Time (weekly), Compensation
- "Led by: Dr. Jane Smith" and an "Apply via Email" primary button
- Edit and delete icon buttons, only for the owner or an admin
Also design: the detail modal, the empty state ("No projects yet"), and the loading state.

**Login** ("Log In", "Sign in with your Purdue account."): email and password fields, "Forgot password?" and "Sign up" links. Signup, Forgot password and Account follow the same template.

**Interior reference pages** (Presenting Your Research, CS-Specific Research, Calendar): a page title, a short lead, then sections of link rows with a title, a description and an external-link arrow.

## Screens to generate
1. Home (desktop and mobile)
2. Project board with 6 sample cards, plus the detail modal
3. FAQ with one item open
4. Programs (this sets the template for the interior pages)
5. Login
6. Nav (desktop and the open mobile menu) and footer

## Usability must-haves
- Visible keyboard focus on everything (a 2px charcoal ring with a gold offset works).
- Tap targets of at least 44px on mobile.
- Body text at least 16px with 4.5:1 contrast or better.
- The project board must stay scannable: equal-height cards, truncated long titles, clear "Apply" action.
- The nav must show which page you are on.

## Export
When the direction is approved, export the HTML/CSS (or screenshots if that is all it offers) into `design/open-design-export/` and tell me. I'll pull the tokens from it and port them into the React/Tailwind code.

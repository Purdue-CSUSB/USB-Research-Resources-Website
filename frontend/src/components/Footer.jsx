import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import UnderlineSwipe from './ui/UnderlineSwipe.jsx'

// A charcoal colophon: the mark and a line about who runs the site on the left, three columns of
// links on the right, and the copyright on a hairline underneath. Same three outbound
// destinations as purdueusb.com, so the two sites still read as one family.

const explore = [
    { to: '/faq', label: 'FAQ' },
    { to: '/organizations-and-programs', label: 'Programs' },
    { to: '/projects', label: 'Projects' },
    { to: '/calendar', label: 'Calendar' }
]

const connect = [
    { href: 'https://purdueusb.com/', label: 'USB Website' },
    { href: 'https://www.instagram.com/purdueusb/', label: 'Instagram' },
    { href: 'mailto:usb@cs.purdue.edu', label: 'Email', external: false },
    {
        href: 'https://docs.google.com/forms/d/e/1FAIpQLScv6lNPqYwarlTKhdp5O8htD0DzRKmNRZNln0LPwj8EslcjYA/viewform',
        label: 'Newsletter'
    }
]

const linkClass =
    'group inline-flex items-center gap-1.5 font-body text-base text-white no-underline outline-none focus-visible:outline-usb-gold'

function ColumnHeading({ children }) {
    return <h2 className="eyebrow !text-usb-gold mb-5">{children}</h2>
}

export default function Footer() {
    return (
        <footer className="bg-usb-charcoal text-white border-t-4 border-usb-gold px-6 sm:px-8 pt-16 pb-8">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-x-10 gap-y-12">
                <div className="md:col-span-6">
                    <a
                        href="https://purdueusb.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-4 no-underline outline-none focus-visible:outline-usb-gold"
                    >
                        <img
                            src="/usb/usb-icon.webp"
                            alt=""
                            aria-hidden="true"
                            className="h-14 w-14 object-contain rounded-sm border border-usb-gold"
                            draggable={false}
                        />
                        <span className="font-heading font-semibold text-2xl text-white">
                            Purdue <span className="italic font-medium text-usb-gold">USB</span>
                        </span>
                    </a>
                    <p className="mt-6 max-w-sm font-body text-base leading-relaxed text-white/75">
                        Research Resources is run by the Undergraduate Student Board, for students finding their first project.
                    </p>
                </div>

                <nav aria-label="Explore" className="md:col-span-3">
                    <ColumnHeading>Explore</ColumnHeading>
                    <ul className="list-none m-0 p-0 space-y-3">
                        {explore.map((item) => (
                            <li key={item.to}>
                                <Link to={item.to} className={linkClass}>
                                    <span className="relative">
                                        {item.label}
                                        <UnderlineSwipe color="gold" />
                                    </span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <nav aria-label="Connect" className="md:col-span-3">
                    <ColumnHeading>Connect</ColumnHeading>
                    <ul className="list-none m-0 p-0 space-y-3">
                        {connect.map((item) => (
                            <li key={item.label}>
                                <a
                                    href={item.href}
                                    {...(item.external === false ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                                    className={linkClass}
                                >
                                    <span className="relative">
                                        {item.label}
                                        <UnderlineSwipe color="gold" />
                                    </span>
                                    {item.external !== false && <ArrowUpRight className="w-4 h-4 text-usb-gold" aria-hidden="true" />}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>

            <div className="max-w-6xl mx-auto mt-14 pt-6 border-t border-white/20">
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-white/60">
                    © {new Date().getFullYear()} Undergraduate Student Board. All rights reserved.
                </p>
            </div>
        </footer>
    )
}

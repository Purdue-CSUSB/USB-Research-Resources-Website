import React, { useState, useRef, useEffect, useLayoutEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X, User, LogOut, LogIn, ChevronDown, Settings } from 'lucide-react'
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '../context/AuthContext.jsx'
import UnderlineSwipe from './ui/UnderlineSwipe.jsx'

// Minimum breathing room between the wordmark and the link row before we are
// willing to lay them out side by side.
const ROW_GAP = 24

// Text-only, like the main USB site's nav. Dropping the icons this row used to carry is also
// what makes seven links plus an account menu fit before the hamburger has to take over.
const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/faq', label: 'FAQ' },
    { path: '/organizations-and-programs', label: 'Programs' },
    { path: '/cs-specific-research', label: 'CS Research' },
    { path: '/presenting-your-research', label: 'Presenting' },
    { path: '/projects', label: 'Projects' },
    { path: '/calendar', label: 'Calendar' }
]

// One shared recipe so every item in the row - links, log in, the account menu - is the same
// height and sits on the same baseline. Nothing here scales or shifts on hover/active, so the
// row can never knock itself out of alignment; the hover feedback is the underline instead.
// Sized up to fill the row now that the square brand mark and the outbound link have freed
// space; the row is measured below, so this is the largest type that still keeps all seven
// links plus the account control on one line at a typical laptop width.
const linkClass =
    'group inline-flex items-center px-2 py-2 font-body text-[0.9375rem] text-usb-charcoal whitespace-nowrap rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-usb-charcoal'

// Controls (the account button, the hamburger) get a subtle wash on hover since they have no
// text to underline.
const controlClass =
    'inline-flex items-center gap-1.5 px-4 py-2 min-h-10 rounded-sm border border-usb-charcoal font-body font-semibold text-[0.9375rem] text-usb-charcoal whitespace-nowrap transition-colors duration-150 hover:bg-usb-charcoal hover:text-white outline-none focus-visible:ring-2 focus-visible:ring-usb-charcoal focus-visible:ring-offset-2 focus-visible:ring-offset-usb-surface cursor-pointer'

export default function NavBar() {
    const location = useLocation()
    const navigate = useNavigate()
    const { isAuthenticated, user, logout } = useAuth()
    const currentPath = location.pathname
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
    const [isCompact, setIsCompact] = useState(false)
    const userMenuRef = useRef(null)
    const rowRef = useRef(null)
    const brandRef = useRef(null)
    const brandTextRef = useRef(null)
    const linksRef = useRef(null)

    const username = user?.username

    // Collapse to the hamburger the moment the full row stops fitting rather
    // than at a fixed breakpoint. The row's real width depends on the username,
    // the font once it loads, and the zoom level, so any hard-coded breakpoint
    // ends up either wrapping or overlapping at some window size.
    useLayoutEffect(() => {
        const measure = () => {
            const row = rowRef.current
            const brand = brandRef.current
            const brandText = brandTextRef.current
            const links = linksRef.current
            if (!row || !brand || !brandText || !links) return

            // Lay the link row out at its natural width even while it is
            // collapsed. Taking it out of flow for the read keeps this
            // invisible to everything else, and we restore before the browser
            // gets a chance to paint.
            const { display, position, visibility } = links.style
            links.style.display = 'flex'
            links.style.position = 'absolute'
            links.style.visibility = 'hidden'
            // scrollWidth - clientWidth is whatever the wordmark had to clip,
            // so this stays the untruncated width at every window size.
            const clipped = brandText.scrollWidth - brandText.clientWidth
            const needed = brand.scrollWidth + clipped + links.scrollWidth + ROW_GAP
            links.style.display = display
            links.style.position = position
            links.style.visibility = visibility

            setIsCompact(needed > row.clientWidth)
        }

        measure()

        const observer = new ResizeObserver(measure)
        if (rowRef.current) observer.observe(rowRef.current)
        // Widths shift once the webfont swaps in, so measure again then.
        document.fonts?.ready.then(measure)
        return () => observer.disconnect()
    }, [isAuthenticated, username])

    // Close the desktop user dropdown on an outside click.
    useEffect(() => {
        if (!isUserMenuOpen) return
        const handleClickOutside = (e) => {
            if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
                setIsUserMenuOpen(false)
            }
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [isUserMenuOpen])

    // Widening the window past the collapse point hides the hamburger, so the
    // panel it opened has to go with it.
    useEffect(() => {
        if (!isCompact) setIsMenuOpen(false)
    }, [isCompact])

    const handleLogout = () => {
        logout()
        navigate('/')
        closeMenu()
        setIsUserMenuOpen(false)
    }

    const isActive = (path) => {
        if (path === '/') {
            return currentPath === '/' || currentPath === ''
        }
        return currentPath === path
    }

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen)
    }

    const closeMenu = () => {
        setIsMenuOpen(false)
    }

    // The active page keeps a gold bar permanently drawn under its label; hovering any other
    // link draws the same bar. aria-current is added on the <Link> itself.
    const navLabel = (label, active) => (
        <span className={`relative ${active ? 'font-semibold' : 'font-medium'}`}>
            {label}
            <UnderlineSwipe color="gold" active={active} />
        </span>
    )

    return (
        <motion.nav
            className="fixed top-0 left-0 right-0 bg-usb-surface border-b-2 border-usb-charcoal z-50"
            aria-label="Main"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div ref={rowRef} className={`relative flex items-center justify-between h-[4.5rem] ${isCompact ? 'gap-4' : 'gap-6'}`}>
                    <Link
                        ref={brandRef}
                        to="/"
                        className="flex items-center gap-3 min-w-0 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-usb-charcoal"
                        onClick={closeMenu}
                    >
                        {/* The square icon mark rather than the long logo: it's the same art
                            purdueusb.com uses as its favicon, and it costs a third of the
                            width, which is what lets the link row run at full size. */}
                        <img
                            src="/usb/usb-icon.webp"
                            alt="Purdue USB"
                            className="h-10 w-10 shrink-0 object-contain rounded-sm"
                            draggable={false}
                        />
                        {/* The truncate is a last resort - the step down under
                            360px is what keeps the wordmark whole on the
                            narrowest phones. */}
                        <span
                            ref={brandTextRef}
                            className="font-heading font-semibold text-usb-charcoal select-none text-lg sm:text-xl max-[359px]:text-base truncate"
                        >
                            Research Resources
                        </span>
                    </Link>

                    <div ref={linksRef} className={`${isCompact ? 'hidden' : 'flex'} items-center gap-2`}>
                        {navLinks.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={linkClass}
                                aria-current={isActive(item.path) ? 'page' : undefined}
                            >
                                {navLabel(item.label, isActive(item.path))}
                            </Link>
                        ))}

                        {isAuthenticated ? (
                            <div className="relative" ref={userMenuRef}>
                                <button
                                    onClick={() => setIsUserMenuOpen((open) => !open)}
                                    className={controlClass}
                                    title={username}
                                    aria-expanded={isUserMenuOpen}
                                >
                                    <User className="w-4 h-4 shrink-0" />
                                    {/* Usernames run to 80 characters. Capping the
                                        pill keeps a long one from pushing the whole
                                        row past the point where it fits - the full
                                        name is in the dropdown below. */}
                                    <span className="max-w-20 truncate">{username}</span>
                                    <ChevronDown className={`w-4 h-4 shrink-0 transition-transform duration-200 ${isUserMenuOpen ? 'rotate-180' : ''}`} />
                                </button>
                                <AnimatePresence>
                                    {isUserMenuOpen && (
                                        <motion.div
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                            transition={{ duration: 0.15 }}
                                            className="absolute right-0 top-full mt-2 w-56 bg-usb-surface border-2 border-usb-charcoal rounded-sm overflow-hidden"
                                        >
                                            <div className="px-4 py-3 border-b border-usb-rule font-body text-sm font-semibold text-usb-muted break-words">
                                                {username}
                                            </div>
                                            <Link
                                                to="/account"
                                                onClick={() => setIsUserMenuOpen(false)}
                                                className="flex items-center gap-2 px-4 py-3 font-body text-sm font-semibold text-usb-charcoal hover:bg-usb-gold transition-colors duration-150"
                                            >
                                                <Settings className="w-4 h-4 shrink-0" />
                                                <span>Account</span>
                                            </Link>
                                            <button
                                                onClick={handleLogout}
                                                className="flex items-center gap-2 w-full px-4 py-3 font-body text-sm font-semibold text-usb-charcoal hover:bg-usb-charcoal hover:text-white transition-colors duration-150 cursor-pointer"
                                            >
                                                <LogOut className="w-4 h-4 shrink-0" />
                                                <span>Log Out</span>
                                            </button>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ) : (
                            <Link to="/login" className={controlClass}>
                                <LogIn className="w-4 h-4 shrink-0" />
                                <span>Log In</span>
                            </Link>
                        )}
                    </div>

                    <motion.button
                        onClick={toggleMenu}
                        aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                        aria-expanded={isMenuOpen}
                        className={`${isCompact ? 'flex' : 'hidden'} items-center justify-center shrink-0 h-11 w-11 rounded-sm border border-usb-charcoal text-usb-charcoal hover:bg-usb-charcoal hover:text-white transition-colors duration-150 outline-none focus-visible:ring-2 focus-visible:ring-usb-charcoal focus-visible:ring-offset-2 focus-visible:ring-offset-usb-surface cursor-pointer`}
                    >
                        <AnimatePresence mode="wait" initial={false}>
                            {isMenuOpen ? (
                                <motion.div
                                    key="close"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.15 }}
                                >
                                    <X className="w-6 h-6" />
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="menu"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.15 }}
                                >
                                    <Menu className="w-6 h-6" />
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.button>
                </div>

                <AnimatePresence>
                    {isMenuOpen && isCompact && (
                        <motion.div
                            className="overflow-hidden border-t border-usb-charcoal -mx-4 sm:-mx-6 bg-usb-surface"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            {/* Capped so a short landscape window can still scroll the panel. */}
                            <div className="flex flex-col max-h-[calc(100vh-4.5rem)] overflow-y-auto">
                                {navLinks.map((item, index) => (
                                    <motion.div
                                        key={item.path}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: index * 0.03, duration: 0.2 }}
                                    >
                                        <Link
                                            to={item.path}
                                            className="group block px-6 py-4 font-heading text-2xl text-usb-charcoal border-b border-usb-rule outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-usb-charcoal"
                                            onClick={closeMenu}
                                        >
                                            {navLabel(item.label, isActive(item.path))}
                                        </Link>
                                    </motion.div>
                                ))}

                                {isAuthenticated ? (
                                    <>
                                        {/* No username row here - the panel is a list of
                                            destinations, and "Account" already says where it
                                            goes. The desktop dropdown still shows it. */}
                                        <Link
                                            to="/account"
                                            onClick={closeMenu}
                                            className="group block px-6 py-4 font-heading text-2xl text-usb-charcoal border-b border-usb-rule outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-usb-charcoal"
                                        >
                                            {navLabel('Account', isActive('/account'))}
                                        </Link>
                                        <button
                                            onClick={handleLogout}
                                            className="flex items-center gap-2 w-full px-6 py-4 font-body text-lg font-semibold text-usb-charcoal text-left hover:bg-usb-charcoal hover:text-white transition-colors duration-150 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-usb-charcoal cursor-pointer"
                                        >
                                            <LogOut className="w-5 h-5 shrink-0" />
                                            <span>Log Out</span>
                                        </button>
                                    </>
                                ) : (
                                    <Link
                                        to="/login"
                                        onClick={closeMenu}
                                        className="group block px-6 py-4 font-heading text-2xl text-usb-charcoal outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-usb-charcoal"
                                    >
                                        {navLabel('Log In', isActive('/login'))}
                                    </Link>
                                )}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.nav>
    )
}

import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
// eslint-disable-next-line no-unused-vars
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { useEffect } from 'react'
import NavBar from "./components/NavBar.jsx"
import Footer from "./components/Footer.jsx"
import HomePage from "./pages/HomePage.jsx"
import FAQPage from "./pages/FAQPage.jsx"
import OrganizationsProgramsPage from "./pages/OrganizationsProgramsPage.jsx"
import CalendarPage from "./pages/CalendarPage.jsx"
import PresentingYourResearchPage from "./pages/PresentingYourResearchPage.jsx";
import CSSpecificResearchPage from "./pages/CSSpecificResearchPage.jsx"
import NotFoundPage from "./pages/NotFoundPage.jsx"
import LoginPage from "./pages/LoginPage.jsx"
import SignupPage from "./pages/SignupPage.jsx"
import ForgotPasswordPage from "./pages/ForgotPasswordPage.jsx"
import AccountPage from "./pages/AccountPage.jsx"
import { AuthProvider } from "./context/AuthContext.jsx"


import ResearchProjects from "./pages/ResearchProjects.jsx"

function ScrollToTop() {
    const { pathname } = useLocation()

    useEffect(() => {
        window.scrollTo(0, 0)
    }, [pathname])

    return null
}

// A short cross-fade between routes and nothing else - no travel, so a page never appears to
// slide in from somewhere.
function PageWrapper({ children }) {
    return (
        <motion.div
            className="flex-1 flex flex-col"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
        >
            {children}
        </motion.div>
    )
}

function AppRoutes() {
    const location = useLocation()

    // The column layout is what keeps the footer at the bottom of the viewport on the short
    // pages (login, 404) instead of floating halfway up.
    return (
        <div className="min-h-screen flex flex-col">
            <ScrollToTop />
            {/* First tab stop on every page: lets keyboard users jump past the nav. */}
            <a
                href="#main"
                className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:bg-usb-gold focus:text-usb-ink focus:px-4 focus:py-2 focus:font-semibold"
            >
                Skip to content
            </a>
            <NavBar />
            {/* The flex chain from here down to PageWrapper lets a page opt into filling the
                whole area between nav and footer, which the split auth pages need. Pages that
                don't opt in just stack from the top. The top padding clears the fixed nav. */}
            <main id="main" className="flex-1 pt-[4.5rem] flex flex-col">
                <div className="flex-1 flex flex-col">
                    <AnimatePresence mode="wait">
                        <Routes location={location} key={location.pathname}>
                            <Route path="/" element={<PageWrapper><HomePage /></PageWrapper>} />
                            <Route path="/faq" element={<PageWrapper><FAQPage /></PageWrapper>} />
                            <Route path="/organizations-and-programs" element={<PageWrapper><OrganizationsProgramsPage /></PageWrapper>} />
                            <Route path="/calendar" element={<PageWrapper><CalendarPage /></PageWrapper>} />
                            <Route path="/presenting-your-research" element={<PageWrapper><PresentingYourResearchPage /></PageWrapper>} />
                            <Route path="/cs-specific-research" element={<PageWrapper><CSSpecificResearchPage /></PageWrapper>} />

                            <Route path="/projects" element={<PageWrapper><ResearchProjects /></PageWrapper>} />
                            <Route path="/login" element={<PageWrapper><LoginPage /></PageWrapper>} />
                            <Route path="/signup" element={<PageWrapper><SignupPage /></PageWrapper>} />
                            <Route path="/forgot-password" element={<PageWrapper><ForgotPasswordPage /></PageWrapper>} />
                            <Route path="/account" element={<PageWrapper><AccountPage /></PageWrapper>} />

                            <Route path="*" element={<PageWrapper><NotFoundPage /></PageWrapper>} />
                        </Routes>
                    </AnimatePresence>
                </div>
            </main>
            <Footer />
        </div>
    )
}

export default function App() {
    return (
        // reducedMotion="user" makes every framer-motion animation honour the OS setting.
        <MotionConfig reducedMotion="user">
            <BrowserRouter>
                <AuthProvider>
                    <AppRoutes />
                </AuthProvider>
            </BrowserRouter>
        </MotionConfig>
    )
}